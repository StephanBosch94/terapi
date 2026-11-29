# Backend on Azure

Production setup for the .NET API and Scheduler. The frontend stays on Netlify.

| Piece | Azure service | Notes |
| --- | --- | --- |
| API | Container Apps | 2–10 replicas, scales on concurrent requests (50 per replica by default) |
| Scheduler | Container Apps | Exactly 1 replica; its jobs must not run in parallel |
| Migrations | Container Apps Job | Runs once per deploy, before the new API revision |
| Database | PostgreSQL Flexible Server 16 | `Standard_D2ds_v5`, 128 GB, 14-day backups; turn on `ZoneRedundant` HA if your region supports it |
| Real-time (chat, lesson rooms) | Azure SignalR Service | Standard S1; 1 unit = 1,000 concurrent connections |
| Login cookie keys | Storage account (blob) | Shared by all API replicas |
| Images | Container Registry | Built by `az acr build`, pulled with a managed identity |
| Logs | Log Analytics | Container console output |

Everything is defined in `main.bicep` and deployed by `.github/workflows/azure-backend.yml` on every push to `main` that touches the backend.

## One-time setup

You need the Azure CLI (`az`), an Azure subscription, and admin access to this GitHub repository.

### 1. Resource group and providers

```bash
az login
az account set --subscription "<subscription name or id>"
az group create --name rg-yaspeak-prod --location westeurope
for p in Microsoft.App Microsoft.DBforPostgreSQL Microsoft.SignalRService Microsoft.ContainerRegistry Microsoft.OperationalInsights Microsoft.Storage; do az provider register --namespace $p; done
```

### 2. Let GitHub Actions deploy (OIDC, no stored Azure password)

```bash
SUB=$(az account show --query id -o tsv)
TENANT=$(az account show --query tenantId -o tsv)
APP=$(az ad app create --display-name yaspeak-github-deploy --query appId -o tsv)
az ad sp create --id "$APP"
SCOPE="/subscriptions/$SUB/resourceGroups/rg-yaspeak-prod"
az role assignment create --assignee "$APP" --role Contributor --scope "$SCOPE"
# Needed so the template can let the apps pull images from the registry:
az role assignment create --assignee "$APP" --role "User Access Administrator" --scope "$SCOPE"
az ad app federated-credential create --id "$APP" --parameters '{
  "name": "github-production",
  "issuer": "https://token.actions.githubusercontent.com",
  "subject": "repo:StephanBosch94/terapi:environment:production",
  "audiences": ["api://AzureADTokenExchange"]
}'
echo "AZURE_CLIENT_ID=$APP  AZURE_TENANT_ID=$TENANT  AZURE_SUBSCRIPTION_ID=$SUB"
```

### 3. GitHub configuration

In the repository: **Settings → Environments → New environment → `production`**, then add:

**Secrets**

| Name | Value |
| --- | --- |
| `AZURE_CLIENT_ID`, `AZURE_TENANT_ID`, `AZURE_SUBSCRIPTION_ID` | From step 2 |
| `POSTGRES_ADMIN_PASSWORD` | `openssl rand -hex 24` |
| `MASTER_PASSWORD` | `openssl rand -hex 24`. **Never change it later**: it encrypts secrets stored in the database. |
| `JWT_SECRET` | `openssl rand -hex 32` |

Keep a copy of these in a password manager. Hex values avoid `;`, which would break the connection string.

**Variables**

| Name | Value |
| --- | --- |
| `AZURE_RESOURCE_GROUP` | `rg-yaspeak-prod` |
| `AUTH_COOKIE_DOMAIN` | Your parent domain, e.g. `example.com` (see "Custom domains") |
| `SEED_TEST_DATA` | `false` for real users; `true` only for a demo with the sample tutors |

### 4. Deploy

Push to `main`, or run **Actions → Deploy backend to Azure → Run workflow**. The first run takes about 15–20 minutes (mostly creating the database). The run summary shows the API URL.

### 5. Point the frontend at it

In Netlify, set `NEXT_PUBLIC_BE_API_URL` and `NEXT_PUBLIC_WEBSOCKET_API_ENDPOINT` to the API URL (with a trailing `/`), then redeploy. Next.js bakes these in at build time.

## Custom domains (needed for login)

The frontend reads the login cookie that the API sets, so both must share a parent domain, e.g. `app.example.com` (Netlify) and `api.example.com` (Azure), with `AUTH_COOKIE_DOMAIN=example.com`. On the default `*.netlify.app` + `*.azurecontainerapps.io` hosts, public pages work but signing in does not.

```bash
az containerapp hostname add -g rg-yaspeak-prod -n ca-yaspeak-api --hostname api.example.com
# add the CNAME / TXT records it prints at your DNS provider, then:
az containerapp hostname bind -g rg-yaspeak-prod -n ca-yaspeak-api --hostname api.example.com \
  --environment cae-yaspeak --validation-method CNAME
```

## Capacity and tuning

- **API replicas:** `apiMinReplicas` / `apiMaxReplicas` / `apiConcurrentRequestsPerReplica` in `main.bicep`. Load-test before launch and adjust.
- **Database connections:** each replica opens up to 50 (`Maximum Pool Size`). Keep `50 x apiMaxReplicas` below the server's `max_connections`; raise the database size before raising `apiMaxReplicas` a lot.
- **SignalR:** add units (`signalRUnits`) when concurrent chat/lesson connections approach 1,000 per unit.
- **Translations:** the migration job fills in missing translations from the repo; run `update_translations.sh` against the API for the latest strings from the Google Sheet.

## Known limitations

- The Scheduler sends real-time notifications through its own in-process SignalR, which no browser is connected to. Notifications are still saved and shown on the next page load; making them instant requires the Azure SignalR Management SDK in the Scheduler.
- The database accepts connections from any Azure service (TLS required, password protected). For stricter isolation, move the database and Container Apps environment into a virtual network with private access.
- Cookie keys are stored unencrypted inside the private blob container. To encrypt them at rest with your own key, add Azure Key Vault and `ProtectKeysWithAzureKeyVault`.
