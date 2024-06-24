namespace Weekness.Web.Api;

[ApiController]
public class DayController(DayService dayService) : ControllerBase
{
    [HttpGet("api/years/{year:int}/weeks/{week:int}")]
    public async Task<List<Day>> GetWeek(int year, int week)
    {
        var days = await dayService.GetWeek(year, week);
        return Enumerable.Range(1, 7)
            .Select(weekDay => days.SingleOrDefault(d => d.WeekDay == weekDay) 
                               ?? Day.FromWeekDay(year, week, weekDay))
            .ToList();
    }

    [HttpPut("api/years/{year:int}/weeks/{week:int}/days/{weekDay:int}")]
    public async Task<Day> SaveDay(int year, int week, int weekDay, Day day)
    {
        day.Year = year;
        day.Week = week;
        day.WeekDay = weekDay;
        await dayService.SaveDay(day);
        return day;
    }
}