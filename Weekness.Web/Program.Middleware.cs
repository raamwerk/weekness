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

        app.UseEndpoints(_ => { });
        app.UseSpa(spa =>
        {
            if (app.Environment.IsDevelopment())
                spa.UseProxyToSpaDevelopmentServer("http://localhost:4200/");
        });
    }
}