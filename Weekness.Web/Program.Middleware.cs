using System.Net;

namespace Weekness.Web;

public static class ProgramMiddleware
{
    public static void ConfigureMiddleware(this WebApplication app)
    {
        if (!app.Environment.IsDevelopment())
        {
            app.UseExceptionHandler("/Error"); // TODO VB: implement actual exception handler
            app.UseHsts();
        }

        app.UseHttpsRedirection();
        app.UseStaticFiles();

        app.UseRouting();
        app.UseAuthorization();

        app.Use(async (context, next) =>
        {
            if (context.Request.Path.StartsWithSegments("/api") && !context.Request.Path.ToString().Contains("auth"))
            {
                var cryptor = context.RequestServices.GetRequiredService<Cryptor>();
                var options = context.RequestServices.GetRequiredService<IOptions<WeeknessOptions>>().Value;
                var token = context.Request.Headers.Authorization.ToString();
                if (!cryptor.TryDecrypt(token, out var password) || password != options.Password)
                {
                    context.Response.StatusCode = (int)HttpStatusCode.Unauthorized;
                    return;
                }
            }
            await next();
        });

        app.UseEndpoints(_ => { });
        app.UseSpa(spa =>
        {
            if (app.Environment.IsDevelopment())
                spa.UseProxyToSpaDevelopmentServer("http://localhost:4200/");
        });
    }
}