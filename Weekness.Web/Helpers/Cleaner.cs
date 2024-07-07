using Timer = System.Timers.Timer;

namespace Weekness.Web.Helpers;

public class Cleaner(IServiceProvider provider) : IHostedService
{
    private readonly Timer _timer = new(TimeSpan.FromSeconds(23));

    public Task StartAsync(CancellationToken ct)
    {
        _timer.Elapsed += async (_, _) => await Run();
        _timer.AutoReset = false;
        _timer.Enabled = true;
        return Task.CompletedTask;
    }

    public Task StopAsync(CancellationToken ct)
    {
        _timer.Dispose();
        return Task.CompletedTask;
    }

    private async Task Run()
    {
        using var scope = provider.CreateScope();
        var dayService = scope.ServiceProvider.GetRequiredService<DayService>();
        var deleteBefore = DateTime.Today.AddMonths(-3);
        await dayService.DeleteDaysBefore(deleteBefore);
    }

    
}