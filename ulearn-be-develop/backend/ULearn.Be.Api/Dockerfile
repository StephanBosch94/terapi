# API image. Build context: ulearn-be-develop/
#   docker build -f backend/ULearn.Be.Api/Dockerfile .
# Runtime configuration is described in docker-entrypoint.sh.

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
ENV DOTNET_CLI_TELEMETRY_OPTOUT=1 DOTNET_NOLOGO=1
RUN dotnet tool install --global dotnet-ef --version 8.0.11
ENV PATH="${PATH}:/root/.dotnet/tools"

COPY backend ./backend
RUN dotnet publish backend/ULearn.Be.Api/ULearn.Be.Api.csproj -c Release -o /out/app

# Migration bundles for both database contexts; the entrypoint runs them on every start.
# Building a bundle instantiates the DbContext, which needs a connection string; it never connects,
# so a placeholder is enough. The real one is passed at runtime.
RUN export ConnectionStrings__RepositoryDb="Host=build-placeholder;Database=placeholder" \
 && mkdir -p /out/migrations \
 && dotnet ef migrations bundle --project backend/ULearn.Be.Data --configuration Release \
        -o /out/migrations/efbundle-data \
 && dotnet ef migrations bundle --project backend/ULearn.Be.File.Data --configuration Release \
        -o /out/migrations/efbundle-file

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
RUN apt-get update \
 && apt-get install -y --no-install-recommends postgresql-client openssl \
 && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY --from=build /out/app .
COPY --from=build /out/migrations ./migrations
COPY database/scripts ./database/scripts
COPY backend/ULearn.Be.Api/docker-entrypoint.sh ./docker-entrypoint.sh
RUN chmod +x ./docker-entrypoint.sh ./migrations/*

# Serilog reads its sinks from configuration; containers have no appsettings file, so default to
# console logging (collected by Azure Container Apps / Log Analytics). Override per environment.
ENV Serilog__MinimumLevel__Default=Information \
    Serilog__MinimumLevel__Override__Microsoft=Warning \
    Serilog__MinimumLevel__Override__System=Warning \
    Serilog__WriteTo__0__Name=Console
ENV PORT=8080
EXPOSE 8080
ENTRYPOINT ["./docker-entrypoint.sh"]
