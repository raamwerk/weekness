namespace Weekness.Data.Services;

public class DayService(Container container)
{
    public async Task<List<Day>> GetWeek(int year, int week)
    {
        var days = await container.QueryAsync<Day>(
            "select * from c where c.year = @year and c.week = @week",
            new { year, week });
        return days.OrderBy(d => d.Id).AsList();
    }

    public async Task SaveDay(Day day)
    {
        await container.UpsertItemAsync(day);
    }
}