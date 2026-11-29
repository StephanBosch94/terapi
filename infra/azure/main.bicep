// Production infrastructure for the Yaspeak backend on Azure.
// See infra/azure/README.md for the one-time setup and .github/workflows/azure-backend.yml for deploys.
//
// Deploy order (the workflow does this):
//   1. deployMigrationJob=false, deployApps=false  -> registry, database, SignalR, storage, logs, environment
//   2. build images into the registry
//   3. deployMigrationJob=true                      -> run the job; it migrates/seeds the database and exits
//   4. deployApps=true                              -> API (autoscaling) and Scheduler (single instance)

targetScope = 'resourceGroup'

@description('Azure region. Defaults to the resource group location.')
param location string = resourceGroup().location

@description('Short lowercase prefix for resource names (letters and digits).')
@minLength(3)
@maxLength(12)
param namePrefix string = 'yaspeak'

@description('Deploy the migration job (needs apiImage).')
param deployMigrationJob bool = false

@description('Deploy the API and Scheduler container apps (needs apiImage and schedulerImage).')
param deployApps bool = false

@description('API image, e.g. <registry>.azurecr.io/yaspeak-api:<sha>. Also used by the migration job.')
param apiImage string = ''

@description('Scheduler image, e.g. <registry>.azurecr.io/yaspeak-scheduler:<sha>.')
param schedulerImage string = ''

@description('PostgreSQL administrator login.')
param postgresAdminLogin string = 'yaspeakadmin'

@description('PostgreSQL administrator password. Must not contain ";" (it is used in a connection string).')
@secure()
@minLength(16)
param postgresAdminPassword string

@description('Encrypts secrets stored in the env_configuration table. Never change it after the first deploy.')
@secure()
@minLength(16)
param masterPassword string

@description('Plain-text secret used to sign auth tokens (32+ characters).')
@secure()
@minLength(32)
param jwtSecret string

@description('PostgreSQL compute size. Standard_D2ds_v5 = 2 vCPU / 8 GB.')
param postgresSkuName string = 'Standard_D2ds_v5'

@allowed(['Burstable', 'GeneralPurpose', 'MemoryOptimized'])
param postgresSkuTier string = 'GeneralPurpose'

@description('PostgreSQL storage in GB.')
param postgresStorageGb int = 128

@description('ZoneRedundant keeps a hot standby in another zone (recommended for production, not available in every region).')
@allowed(['Disabled', 'SameZone', 'ZoneRedundant'])
param postgresHighAvailability string = 'Disabled'

@description('Minimum API replicas. Keep at least 2 in production.')
param apiMinReplicas int = 2

@description('Maximum API replicas.')
param apiMaxReplicas int = 10

@description('Concurrent HTTP requests per replica before scaling out.')
param apiConcurrentRequestsPerReplica int = 50

@description('Azure SignalR Service units (1 unit = 1,000 concurrent connections).')
param signalRUnits int = 1

@description('Parent domain shared by the frontend and API, e.g. "example.com" for app.example.com + api.example.com. Needed for login to work.')
param authCookieDomain string = ''

@description('Load the sample tutors and students on a fresh database. Leave false for real users.')
param seedTestData bool = false

var suffix = uniqueString(resourceGroup().id)
var names = {
  logs: 'log-${namePrefix}-${suffix}'
  registry: toLower('acr${namePrefix}${suffix}')
  identity: 'id-${namePrefix}'
  storage: toLower(take('st${namePrefix}${suffix}', 24))
  signalR: 'sigr-${namePrefix}-${suffix}'
  postgres: 'psql-${namePrefix}-${suffix}'
  environment: 'cae-${namePrefix}'
  api: 'ca-${namePrefix}-api'
  scheduler: 'ca-${namePrefix}-scheduler'
  migrationJob: 'caj-${namePrefix}-migrate'
}
var databaseName = 'yaspeak'
var acrPullRoleId = '7f951dda-4ed3-4680-a7ca-43fe172d538d'

// --- Shared --------------------------------------------------------------------

resource logs 'Microsoft.OperationalInsights/workspaces@2023-09-01' = {
  name: names.logs
  location: location
  properties: {
    sku: { name: 'PerGB2018' }
    retentionInDays: 30
  }
}

resource registry 'Microsoft.ContainerRegistry/registries@2023-07-01' = {
  name: names.registry
  location: location
  sku: { name: 'Basic' }
  properties: {
    adminUserEnabled: false
  }
}

resource identity 'Microsoft.ManagedIdentity/userAssignedIdentities@2023-01-31' = {
  name: names.identity
  location: location
}

resource acrPull 'Microsoft.Authorization/roleAssignments@2022-04-01' = {
  name: guid(registry.id, identity.id, acrPullRoleId)
  scope: registry
  properties: {
    roleDefinitionId: subscriptionResourceId('Microsoft.Authorization/roleDefinitions', acrPullRoleId)
    principalId: identity.properties.principalId
    principalType: 'ServicePrincipal'
  }
}

// Shared cookie-encryption keys (ASP.NET Core data protection).
resource storage 'Microsoft.Storage/storageAccounts@2023-05-01' = {
  name: names.storage
  location: location
  sku: { name: 'Standard_ZRS' }
  kind: 'StorageV2'
  properties: {
    minimumTlsVersion: 'TLS1_2'
    allowBlobPublicAccess: false
    supportsHttpsTrafficOnly: true
  }
}

resource blobService 'Microsoft.Storage/storageAccounts/blobServices@2023-05-01' = {
  parent: storage
  name: 'default'
}

resource dataProtectionContainer 'Microsoft.Storage/storageAccounts/blobServices/containers@2023-05-01' = {
  parent: blobService
  name: 'dataprotection'
  properties: { publicAccess: 'None' }
}

// Real-time chat and lesson rooms across all API replicas.
resource signalR 'Microsoft.SignalRService/signalR@2024-03-01' = {
  name: names.signalR
  location: location
  sku: {
    name: 'Standard_S1'
    tier: 'Standard'
    capacity: signalRUnits
  }
  kind: 'SignalR'
  properties: {
    features: [
      { flag: 'ServiceMode', value: 'Default' }
    ]
    cors: { allowedOrigins: ['*'] }
  }
}

resource postgres 'Microsoft.DBforPostgreSQL/flexibleServers@2023-12-01-preview' = {
  name: names.postgres
  location: location
  sku: {
    name: postgresSkuName
    tier: postgresSkuTier
  }
  properties: {
    version: '16'
    administratorLogin: postgresAdminLogin
    administratorLoginPassword: postgresAdminPassword
    storage: {
      storageSizeGB: postgresStorageGb
      autoGrow: 'Enabled'
    }
    backup: {
      backupRetentionDays: 14
      geoRedundantBackup: 'Disabled'
    }
    highAvailability: {
      mode: postgresHighAvailability
    }
    network: {
      publicNetworkAccess: 'Enabled'
    }
    authConfig: {
      passwordAuth: 'Enabled'
      activeDirectoryAuth: 'Disabled'
    }
  }
}

// 0.0.0.0 - 0.0.0.0 allows connections from Azure services (Container Apps); TLS is enforced by the server.
resource postgresAllowAzure 'Microsoft.DBforPostgreSQL/flexibleServers/firewallRules@2023-12-01-preview' = {
  parent: postgres
  name: 'AllowAzureServices'
  properties: {
    startIpAddress: '0.0.0.0'
    endIpAddress: '0.0.0.0'
  }
}

resource postgresDatabase 'Microsoft.DBforPostgreSQL/flexibleServers/databases@2023-12-01-preview' = {
  parent: postgres
  name: databaseName
  properties: {
    charset: 'UTF8'
    collation: 'en_US.utf8'
  }
}

resource environment 'Microsoft.App/managedEnvironments@2024-03-01' = {
  name: names.environment
  location: location
  properties: {
    appLogsConfiguration: {
      destination: 'log-analytics'
      logAnalyticsConfiguration: {
        customerId: logs.properties.customerId
        sharedKey: logs.listKeys().primarySharedKey
      }
    }
    workloadProfiles: [
      { name: 'Consumption', workloadProfileType: 'Consumption' }
    ]
  }
}

// --- Apps ----------------------------------------------------------------------

// Pool size x max API replicas (+ scheduler) must stay below the server's max_connections.
var dbConnectionString = 'Host=${postgres.properties.fullyQualifiedDomainName};Database=${databaseName};Username=${postgresAdminLogin};Password=${postgresAdminPassword};SSL Mode=Require;Maximum Pool Size=50'
var storageConnectionString = 'DefaultEndpointsProtocol=https;AccountName=${storage.name};AccountKey=${storage.listKeys().keys[0].value};EndpointSuffix=${az.environment().suffixes.storage}'

var registryConfig = [
  {
    server: registry.properties.loginServer
    identity: identity.id
  }
]

var commonSecrets = [
  { name: 'db-connection', value: dbConnectionString }
  { name: 'master-password', value: masterPassword }
]

resource migrationJob 'Microsoft.App/jobs@2024-03-01' = if (deployMigrationJob) {
  name: names.migrationJob
  location: location
  identity: {
    type: 'UserAssigned'
    userAssignedIdentities: { '${identity.id}': {} }
  }
  dependsOn: [acrPull, postgresDatabase, postgresAllowAzure]
  properties: {
    environmentId: environment.id
    workloadProfileName: 'Consumption'
    configuration: {
      triggerType: 'Manual'
      replicaTimeout: 1800
      replicaRetryLimit: 0
      manualTriggerConfig: {
        parallelism: 1
        replicaCompletionCount: 1
      }
      registries: registryConfig
      secrets: commonSecrets
    }
    template: {
      containers: [
        {
          name: 'migrate'
          image: apiImage
          resources: { cpu: json('0.5'), memory: '1Gi' }
          env: [
            { name: 'MIGRATE_ONLY', value: 'true' }
            { name: 'SEED_TEST_DATA', value: seedTestData ? 'true' : 'false' }
            { name: 'ConnectionStrings__RepositoryDb', secretRef: 'db-connection' }
          ]
        }
      ]
    }
  }
}

resource api 'Microsoft.App/containerApps@2024-03-01' = if (deployApps) {
  name: names.api
  location: location
  identity: {
    type: 'UserAssigned'
    userAssignedIdentities: { '${identity.id}': {} }
  }
  dependsOn: [acrPull, postgresDatabase, postgresAllowAzure, dataProtectionContainer]
  properties: {
    environmentId: environment.id
    workloadProfileName: 'Consumption'
    configuration: {
      activeRevisionsMode: 'Single'
      ingress: {
        external: true
        targetPort: 8080
        transport: 'auto'
        allowInsecure: false
      }
      registries: registryConfig
      secrets: concat(commonSecrets, [
        { name: 'jwt-secret', value: jwtSecret }
        { name: 'storage-connection', value: storageConnectionString }
        { name: 'signalr-connection', value: signalR.listKeys().primaryConnectionString }
      ])
    }
    template: {
      containers: [
        {
          name: 'api'
          image: apiImage
          resources: { cpu: json('1.0'), memory: '2Gi' }
          env: concat([
            { name: 'RUN_MIGRATIONS', value: 'false' }
            { name: 'ConnectionStrings__RepositoryDb', secretRef: 'db-connection' }
            { name: 'MASTER_PASSWORD', secretRef: 'master-password' }
            { name: 'JWT_SECRET', secretRef: 'jwt-secret' }
            { name: 'DataProtection__BlobConnectionString', secretRef: 'storage-connection' }
            { name: 'Azure__SignalR__ConnectionString', secretRef: 'signalr-connection' }
          ], empty(authCookieDomain) ? [] : [
            { name: 'AuthSettings__Domain', value: authCookieDomain }
          ])
          probes: [
            {
              type: 'Startup'
              httpGet: { path: '/api/health/check', port: 8080 }
              periodSeconds: 5
              failureThreshold: 30
            }
            {
              type: 'Readiness'
              httpGet: { path: '/api/health/check', port: 8080 }
              periodSeconds: 10
            }
            {
              type: 'Liveness'
              httpGet: { path: '/api/health/check', port: 8080 }
              periodSeconds: 30
            }
          ]
        }
      ]
      scale: {
        minReplicas: apiMinReplicas
        maxReplicas: apiMaxReplicas
        rules: [
          {
            name: 'http-concurrency'
            http: {
              metadata: {
                concurrentRequests: string(apiConcurrentRequestsPerReplica)
              }
            }
          }
        ]
      }
    }
  }
}

resource scheduler 'Microsoft.App/containerApps@2024-03-01' = if (deployApps) {
  name: names.scheduler
  location: location
  identity: {
    type: 'UserAssigned'
    userAssignedIdentities: { '${identity.id}': {} }
  }
  dependsOn: [acrPull, postgresDatabase, postgresAllowAzure]
  properties: {
    environmentId: environment.id
    workloadProfileName: 'Consumption'
    configuration: {
      activeRevisionsMode: 'Single'
      registries: registryConfig
      secrets: commonSecrets
    }
    template: {
      containers: [
        {
          name: 'scheduler'
          image: schedulerImage
          resources: { cpu: json('0.5'), memory: '1Gi' }
          env: [
            { name: 'ConnectionStrings__RepositoryDb', secretRef: 'db-connection' }
            { name: 'MasterPasswordSettings__MasterPassword', secretRef: 'master-password' }
          ]
        }
      ]
      // The jobs are not safe to run in parallel: exactly one instance, always on.
      scale: {
        minReplicas: 1
        maxReplicas: 1
      }
    }
  }
}

// --- Outputs -------------------------------------------------------------------

output registryName string = registry.name
output registryLoginServer string = registry.properties.loginServer
output migrationJobName string = names.migrationJob
output apiAppName string = names.api
output schedulerAppName string = names.scheduler
output apiUrl string = deployApps ? 'https://${api!.properties.configuration.ingress.fqdn}/' : ''
output postgresServer string = postgres.properties.fullyQualifiedDomainName
