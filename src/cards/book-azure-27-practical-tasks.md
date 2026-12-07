# Book · Practical tasks
track: azure
order: 66
tags: book
source: Shan's Azure Book (Books section)

Create a web app with CLI :: Compare them side by side:
  > `az group create -n rg-demo -l centralindia`
  > `az appservice plan create -g rg-demo -n plan-demo --sku B1 --is-linux`
  > `az webapp create -g rg-demo -p plan-demo -n <unique-name> --runtime "DOTNETCORE:10.0"`
  > `az webapp up --name <unique-name>`
  > `az group delete -n rg-demo --yes`
  > Simple: The name must be globally unique because it becomes part of the address.
  > 🎤 **Say it in the interview:** Group, plan, app, deploy, clean up.
  > ❓ **Likely follow-up:** What is billed here? The plan.
Create storage and upload a blob :: Compare them side by side:
  > `az storage account create -g rg-demo -n <name> --sku Standard_LRS`
  > `az storage container create --account-name <name> -n files --auth-mode login`
  > `az storage blob upload --account-name <name> -c files -n a.txt -f a.txt --auth-mode login`
  > Simple: --auth-mode login uses your identity, so you need a blob data role.
  > 🎤 **Say it in the interview:** I create the account and container and upload using Entra authentication.
  > ❓ **Likely follow-up:** Naming rule for accounts? 3 to 24 lowercase letters and numbers.
Give an app access to Key Vault without secrets :: Compare them side by side:
  > `az webapp identity assign -g rg-demo -n <app>`
  > `az keyvault create -g rg-demo -n <vault> --enable-rbac-authorization true`
  > `az role assignment create --assignee <principalId> --role "Key Vault Secrets User" --scope <vaultId>`
  > `az webapp config appsettings set -g rg-demo -n <app> --settings "Api__Key=@Microsoft.KeyVault(SecretUri=https://<vault>.vault.azure.net/secrets/ApiKey/)"`
  > Simple: The app reads an ordinary setting; Azure resolves it from the vault.
  > 🎤 **Say it in the interview:** Managed identity, role assignment and a Key Vault reference.
  > ❓ **Likely follow-up:** Which role is least privilege for reading? Key Vault Secrets User.
Write an HTTP function that queues work :: Compare them side by side:
  > `public class Submit {`
  > `public record Out([property: QueueOutput("jobs")] string Message,`
  > `[property: HttpResult] IActionResult Response);`
  > `[Function("Submit")]`
  > `public Out Run([HttpTrigger(AuthorizationLevel.Function, "post")] HttpRequest req) {`
  > `var id = Guid.NewGuid();`
  > Simple: The caller gets 202 immediately; the work happens after.
  > 🎤 **Say it in the interview:** HTTP trigger with a queue output binding and a queue triggered worker.
  > ❓ **Likely follow-up:** Where do failed messages end up? In the poison queue.
Send and receive with Service Bus :: Compare them side by side:
  > `await using var client = new ServiceBusClient("<ns>.servicebus.windows.net", new DefaultAzureCredential());`
  > `await client.CreateSender("orders").SendMessageAsync(new ServiceBusMessage("order 42"));`
  > `var processor = client.CreateProcessor("orders", new ServiceBusProcessorOptions { AutoCompleteMessages = false });`
  > `processor.ProcessMessageAsync += async a => { Console.WriteLine(a.Message.Body); await a.CompleteMessageAsync(a.Message); };`
  > `processor.ProcessErrorAsync += a => { Console.WriteLine(a.Exception.Message); return Task.CompletedTask; };`
  > `await processor.StartProcessingAsync();`
  > Simple: Complete only after the work succeeds, so a crash leads to redelivery rather than loss.
  > 🎤 **Say it in the interview:** A sender and a processor with explicit completion and an error handler.
  > ❓ **Likely follow-up:** What does Abandon do? Releases the message for another attempt.
Deploy a container to Container Apps :: Compare them side by side:
  > `az acr create -g rg-demo -n <registry> --sku Basic`
  > `az acr build -r <registry> -t api:1.0 .`
  > `az containerapp up -g rg-demo -n api --image <registry>.azurecr.io/api:1.0 --ingress external --target-port 8080`
  > `az containerapp logs show -g rg-demo -n api --follow`
  > Simple: Check registry access: the app needs permission to pull.
  > 🎤 **Say it in the interview:** Build in the registry, deploy with ingress and check logs.
  > ❓ **Likely follow-up:** Why target port 8080? Current .NET container images listen on it by default.
Write Bicep for a storage account :: Compare them side by side:
  > `param name string`
  > `param location string = resourceGroup().location`
  > `resource sa 'Microsoft.Storage/storageAccounts@2023-05-01' = {`
  > `name: name`
  > `location: location`
  > `sku: { name: 'Standard_LRS' }`
  > Simple: Note the secure settings written into the template, so every environment gets them.
  > 🎤 **Say it in the interview:** Parameters, a resource with secure defaults and an output.
  > ❓ **Likely follow-up:** How do you preview changes? what-if.
Query Cosmos DB from .NET :: Compare them side by side:
  > `var client = new CosmosClient(endpoint, new DefaultAzureCredential());`
  > `var container = client.GetContainer("shop", "orders");`
  > `var q = new QueryDefinition("SELECT * FROM c WHERE c.customerId = @c").WithParameter("@c", id);`
  > `using var it = container.GetItemQueryIterator<Order>(q,`
  > `requestOptions: new QueryRequestOptions { PartitionKey = new PartitionKey(id) });`
  > `while (it.HasMoreResults) foreach (var o in await it.ReadNextAsync()) Console.WriteLine(o.Id);`
  > Simple: Reuse one client for the app's life. Parameters prevent injection and the partition key keeps cost low.
  > 🎤 **Say it in the interview:** A parameterised, partition scoped query with a singleton client.
  > ❓ **Likely follow-up:** Why loop with HasMoreResults? Results come in pages. CHAPTER 28
