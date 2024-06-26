# Weekness

## Database

- Azure Cosmos DB.
- App needs read+write permissions
	- Using Azure CLI
		1. `resource="cosmos-baakman-weu"` (Cosmos DB account name)
		2. `resourceGroup="baakman.dev"`
		3. `principalId="fd848796-f829-49f2-aa9a-74f4ef7cd80c"` (ObjectId of Managed Identity)
		4. `roleId="00000000-0000-0000-0000-000000000002"` (Cosmos DB Built-in Data Contributor)
		5. `az cosmosdb sql role assignment create --account-name $resource --resource-group $resourceGroup --scope "/" --principal-id $principalId --role-definition-id $roleId`
	
	