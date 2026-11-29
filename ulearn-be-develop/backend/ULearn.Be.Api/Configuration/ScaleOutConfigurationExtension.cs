using Azure.Storage.Blobs;
using Microsoft.AspNetCore.DataProtection;
using Microsoft.AspNetCore.SignalR;

namespace ULearn.Be.Api.Configuration;

/// <summary>
/// Settings needed to run more than one API instance behind a load balancer.
/// Without them every instance keeps its own cookie-encryption keys and its own
/// SignalR connections, so users get logged out and real-time messages get lost
/// as soon as requests land on different instances.
/// </summary>
public static class ScaleOutConfigurationExtension
{
    private const string ApplicationName = "yaspeak-api";

    /// <summary>
    /// Shares the ASP.NET Core data-protection key ring (used to encrypt auth cookies) between instances.
    /// Configure <c>DataProtection:BlobConnectionString</c> (and optionally <c>DataProtection:BlobContainer</c>)
    /// to store keys in Azure Blob Storage; otherwise keys stay on local disk, which is fine for a single instance.
    /// </summary>
    public static void AddSharedDataProtection(this IServiceCollection services, IConfiguration configuration)
    {
        var dataProtection = services.AddDataProtection().SetApplicationName(ApplicationName);

        var connectionString = configuration["DataProtection:BlobConnectionString"];
        if (string.IsNullOrEmpty(connectionString))
        {
            return;
        }

        var containerName = configuration["DataProtection:BlobContainer"] ?? "dataprotection";
        var container = new BlobContainerClient(connectionString, containerName);
        container.CreateIfNotExists();
        dataProtection.PersistKeysToAzureBlobStorage(container.GetBlobClient("keys.xml"));
    }

    /// <summary>
    /// Routes SignalR traffic through Azure SignalR Service when <c>Azure:SignalR:ConnectionString</c> is set,
    /// so hub messages reach clients connected to any instance. Without it SignalR runs in-process.
    /// </summary>
    public static ISignalRServerBuilder AddScaleOutSignalR(this ISignalRServerBuilder signalR, IConfiguration configuration)
    {
        if (!string.IsNullOrEmpty(configuration["Azure:SignalR:ConnectionString"]))
        {
            signalR.AddAzureSignalR();
        }

        return signalR;
    }
}
