using Azure.Identity;
using Microsoft.Azure.Cosmos;

namespace Weekness.Web;

public static class ProgramServices
{
    public static void ConfigureServices(this WebApplicationBuilder builder)
    {
        var configuration = builder.Configuration;
        var services = builder.Services;

        services.Configure<WeeknessOptions>(configuration.GetSection("Weekness"));

        services.AddAuthorization();
        services.AddControllers();

        services.AddSingleton(new CosmosClient(
            configuration.GetSection("AzureCosmos").GetValue<string>("NoSqlEndpoint"),
            new DefaultAzureCredential(),
            new CosmosClientOptions
            {
                ConnectionMode = ConnectionMode.Gateway, 
                SerializerOptions = new CosmosSerializationOptions { PropertyNamingPolicy = CosmosPropertyNamingPolicy.CamelCase }
            }
        ));

        services.AddScoped(p => p.GetRequiredService<CosmosClient>().GetDatabase("baakman").GetContainer("weekness"));
        services.AddScoped<Cryptor>();
        services.AddScoped<DayService>();

        services.AddHostedService<Cleaner>();
    }

}