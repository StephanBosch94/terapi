# Background jobs (coupons, transactions, currency rates, notifications).
# Run exactly ONE instance: the jobs are not safe to run in parallel.
# Build context: ulearn-be-develop/
#   docker build -f backend/Yaspeak.Be.Scheduler/Dockerfile .
# Runtime environment:
#   ConnectionStrings__RepositoryDb                Npgsql connection string
#   MasterPasswordSettings__MasterPassword         same value as the API's MASTER_PASSWORD

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
ENV DOTNET_CLI_TELEMETRY_OPTOUT=1 DOTNET_NOLOGO=1
COPY backend ./backend
RUN dotnet publish backend/Yaspeak.Be.Scheduler/Yaspeak.Be.Scheduler.csproj -c Release -o /out/app

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
COPY --from=build /out/app .
# Serilog reads its sinks from configuration; containers have no appsettings file, so default to
# console logging (collected by Azure Container Apps / Log Analytics). Override per environment.
ENV Serilog__MinimumLevel__Default=Information \
    Serilog__MinimumLevel__Override__Microsoft=Warning \
    Serilog__MinimumLevel__Override__System=Warning \
    Serilog__WriteTo__0__Name=Console
ENTRYPOINT ["dotnet", "Yaspeak.Be.Scheduler.dll"]
