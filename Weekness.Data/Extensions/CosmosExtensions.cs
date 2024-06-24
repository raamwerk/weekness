namespace Weekness.Data.Extensions;

public static class CosmosExtensions
{
    public static async Task<List<T>> QueryAsync<T>(this Container container, string sql, object? @params = null)
    {
        var query = new QueryDefinition(sql);

        if (@params != null)
        {
            var properties = @params.GetType().GetProperties();
            foreach (var property in properties)
            {
                var name = $"@{property.Name}";
                var value = property.GetValue(@params);
                query = query.WithParameter(name, value);
            }
        }

        var feed = container.GetItemQueryIterator<T>(query);
        var items = new List<T>();

        while (feed.HasMoreResults)
        {
            var response = await feed.ReadNextAsync();
            items.AddRange(response);
        }

        return items;
    }

}