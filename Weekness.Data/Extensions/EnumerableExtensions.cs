namespace Weekness.Data.Extensions;

public static class EnumerableExtensions
{
    public static List<T> AsList<T>(this IEnumerable<T> enumerable) => enumerable as List<T> ?? enumerable.ToList();
}