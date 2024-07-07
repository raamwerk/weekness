using System.Globalization;

namespace Weekness.Data.Services;

public class DayService(Container container)
{
    public async Task<List<Day>> GetWeek(int year, int week)
    {
        const string sql = "select * from c where c.year = @year and c.week = @week";
        var days = await container.QueryAsync<Day>(sql, new { year, week });
        return days.OrderBy(d => d.Id).AsList();
    }

    public async Task SaveDay(Day day)
    {
        await container.UpsertItemAsync(day);
    }

    public async Task DeleteDaysBefore(DateTime date)
    {
        const string sql = "select * from c where c.year <= @year and c.week < @week";
        
        var year = ISOWeek.GetYear(date);
        var week = ISOWeek.GetWeekOfYear(date);
        
        var daysToDelete = await container.QueryAsync<Day>(sql, new { year, week });

        foreach (var chunk in daysToDelete.Chunk(5))
        {
            await Task.WhenAll(chunk.Select(d =>
                container.DeleteItemAsync<Day>(d.Id, new PartitionKey(d.TenantId))));
        }
    }
}