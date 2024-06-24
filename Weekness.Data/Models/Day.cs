using System.Globalization;

namespace Weekness.Data.Models;

public class Day
{
    public required string Id { get; set; } = null!;
    public int TenantId { get; set; } = 1;
    public int Year { get; set; }
    public int Week { get; set; }
    public int WeekDay { get; set; }

    public string Content { get; set; } = "";

    public DateTime ToDateTime()
    {
        return DateTime.ParseExact(Id, "yyyy-MM-dd", null);
    }

    public static Day FromDateTime(DateTime dateTime)
    {
        var year = ISOWeek.GetYear(dateTime);
        var week = ISOWeek.GetWeekOfYear(dateTime);
        var weekDay = dateTime.DayOfWeek == 0 ? 7 : (int)dateTime.DayOfWeek;
        return Create(dateTime, year, week, weekDay);
    }

    public static Day FromWeekDay(int year, int week, int weekDay)
    {
        var dateTime = ISOWeek.ToDateTime(year, week, (DayOfWeek)(weekDay == 7 ? 0 : weekDay));
        return Create(dateTime, year, week, weekDay);
    }

    private static Day Create(DateTime dateTime, int year, int week, int weekDay)
    {
        return new Day
        {
            Id = dateTime.ToString("yyyy-MM-dd"),
            Year = year,
            Week = week,
            WeekDay = weekDay
        };
    }

}