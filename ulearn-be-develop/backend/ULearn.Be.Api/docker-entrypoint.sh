#!/usr/bin/env bash
# Container entrypoint for the API (used by the Railway deploy, works on any Docker host).
#
# Required environment:
#   DATABASE_URL     postgres://user:password@host:port/db  (Railway's Postgres provides this)
#                    - or ConnectionStrings__RepositoryDb as an Npgsql connection string
#   MASTER_PASSWORD  encrypts secrets stored in env_configuration (keep it stable once set)
#   JWT_SECRET       plain-text secret for signing auth tokens (at least 32 characters)
# Optional:
#   PORT             port to listen on (Railway sets it; default 8080)
#   SEED_TEST_DATA   "true" to load the sample tutors/students on a fresh database
#   RUN_MIGRATIONS   "false" to skip migrations/seeding (when they run as a separate job, e.g. on Azure
#                    with several replicas: EF migrations must not run concurrently)
#   MIGRATE_ONLY     "true" to run migrations/seeding and exit (the separate migration job)
#   Any other ASP.NET setting, e.g. AuthSettings__Domain=example.com
set -euo pipefail

log() { echo "[entrypoint] $*"; }

# --- Connection string -------------------------------------------------------
if [ -z "${ConnectionStrings__RepositoryDb:-}" ]; then
    if [ -z "${DATABASE_URL:-}" ]; then
        log "Set DATABASE_URL or ConnectionStrings__RepositoryDb"; exit 1
    fi
    # postgres://user:password@host:port/database[?params]
    url="${DATABASE_URL#*://}"
    creds="${url%%@*}"; rest="${url#*@}"
    db_user="${creds%%:*}"; db_pass="${creds#*:}"
    hostport="${rest%%/*}"; db_name="${rest#*/}"; db_name="${db_name%%\?*}"
    db_host="${hostport%%:*}"; db_port="${hostport#*:}"
    [ "$db_port" = "$hostport" ] && db_port=5432
    export ConnectionStrings__RepositoryDb="Host=${db_host};Port=${db_port};Database=${db_name};Username=${db_user};Password=${db_pass}"
fi
# Expose the same database to psql (used for seeding). Keys are matched case-insensitively,
# with the common Npgsql aliases (Server, User Id, ...).
cs_value() {
    local key
    for key in "$@"; do
        local value
        value="$(tr ';' '\n' <<<"$ConnectionStrings__RepositoryDb" \
            | awk -F= -v k="$key" 'tolower($1)==tolower(k) { sub(/^[^=]*=/, ""); print; exit }')"
        if [ -n "$value" ]; then printf '%s' "$value"; return; fi
    done
}
PGHOST="$(cs_value Host Server)"; export PGHOST
PGPORT="$(cs_value Port)"; export PGPORT="${PGPORT:-5432}"
PGDATABASE="$(cs_value Database)"; export PGDATABASE
PGUSER="$(cs_value Username "User Id" "User ID" UserId User)"; export PGUSER
PGPASSWORD="$(cs_value Password)"; export PGPASSWORD
case "$(cs_value "SSL Mode" SslMode | tr '[:upper:]' '[:lower:]')" in
    require|verifyca|verify-ca|verifyfull|verify-full) export PGSSLMODE=require ;;
esac

# --- Secrets (only needed to run the API, not for a migration-only run) ---------
if [ "${MIGRATE_ONLY:-false}" != "true" ]; then
: "${MASTER_PASSWORD:?Set MASTER_PASSWORD}"
export MasterPasswordSettings__MasterPassword="$MASTER_PASSWORD"

if [ -z "${AuthSettings__Secret:-}" ]; then
    : "${JWT_SECRET:?Set JWT_SECRET (plain text, 32+ characters)}"
    # Same scheme as ULearn.Be.Providers/Configuration/CryptographyService.cs:
    # PBKDF2-HMAC-SHA1 (fixed salt, 100 iterations) -> AES-256-CBC with a fixed IV, base64.
    key="$(openssl kdf -keylen 32 -kdfopt digest:SHA1 -kdfopt "pass:${MASTER_PASSWORD}" \
        -kdfopt salt:31qk260ys571b31s -kdfopt iter:100 PBKDF2 | tr -d ':')"
    iv="$(printf 'mwr523n228nqjys6' | od -An -tx1 | tr -d ' \n')"
    export AuthSettings__Secret="$(printf '%s' "$JWT_SECRET" | openssl enc -aes-256-cbc -K "$key" -iv "$iv" -base64 -A)"
fi

export DiskSettings__FileStoragePath="${DiskSettings__FileStoragePath:-/app/data/}"
mkdir -p "$DiskSettings__FileStoragePath"
export ASPNETCORE_URLS="http://0.0.0.0:${PORT:-8080}"
fi

# --- Database ----------------------------------------------------------------
migrate_and_seed() {
log "Waiting for database ${PGHOST}:${PGPORT}/${PGDATABASE}"
for _ in $(seq 1 30); do
    pg_isready -q && break
    sleep 2
done

log "Applying migrations"
(cd /app/migrations && ./efbundle-data && ./efbundle-file)

user_count="$(psql -tAq -c 'select count(*) from app_user')"
if [ "$user_count" = "0" ]; then
    log "Fresh database: running seed scripts"
    psql -q -v ON_ERROR_STOP=1 -f /app/database/scripts/common/01-init.sql
    if [ "${SEED_TEST_DATA:-false}" = "true" ]; then
        log "Loading sample tutors and students (SEED_TEST_DATA=true)"
        psql -q -v ON_ERROR_STOP=1 -f /app/database/scripts/test_content/01-test-users.sql
    fi
fi

# Fills only missing translations, so it is safe to run on every start.
log "Seeding missing translations"
psql -q -v ON_ERROR_STOP=1 -f /app/database/scripts/translations/seed_translations.sql
}

if [ "${MIGRATE_ONLY:-false}" = "true" ]; then
    migrate_and_seed
    log "Migrations finished (MIGRATE_ONLY=true), exiting"
    exit 0
fi

if [ "${RUN_MIGRATIONS:-true}" = "true" ]; then
    migrate_and_seed
else
    log "Skipping migrations (RUN_MIGRATIONS=false)"
fi

log "Starting API on ${ASPNETCORE_URLS}"
exec dotnet ULearn.Be.Api.dll
