# Book · Storage services
track: azure
order: 44
tags: book
source: Shan's Azure Book (Books section)

What is Azure Storage and its types? :: Blob, File, Queue and Table storage, plus managed Disks for VMs.
  > Simple: It is durable and inexpensive. Redundancy options decide how many copies exist and where: LRS (three copies in one location), ZRS (across zones), GRS and GZRS (also in a second region).
  > 🎤 **Say it in the interview:** Azure Storage offers object, file, queue and table storage with selectable redundancy.
  > ❓ **Likely follow-up:** Which option survives a region outage? A geo redundant one.
What is Blob Storage and when do you use it? :: Object storage for unstructured data: images, video, documents, backups and logs.
  > `storage        container  blob`
  > `account`
  > `var client = new BlobServiceClient(new Uri(url), new DefaultAzureCredential());`
  > `var blob = client.GetBlobContainerClient("invoices").GetBlobClient("2026/inv-1.pdf");`
  > `await blob.UploadAsync(stream, overwrite: true);`
  > Simple: Access tiers trade storage price against read price: Hot, Cool, Cold and Archive. Archive must be rehydrated before reading. Lifecycle rules move or delete blobs automatically.
  > 🎤 **Say it in the interview:** Blob storage holds large unstructured objects, with tiers and lifecycle management to control cost.
  > ❓ **Likely follow-up:** How do you give temporary access to one file? A shared access signature.
What is Azure Files and when do you use it? :: A managed file share over SMB or NFS that several machines can mount.
  > Simple: Use it when software expects a normal drive or folder path, for example moving an old application to Azure, or sharing configuration among servers. Azure File Sync caches shares on local servers.
  > 🎤 **Say it in the interview:** Azure Files provides cloud file shares usable like network drives.
  > ❓ **Likely follow-up:** Blob or Files for a web app's uploaded photos? Blob.
What is Table Storage and when do you use it? :: A simple, cheap NoSQL key value store using a partition key and row key.
  > Simple: Good for large volumes of simple records looked up by key, such as device or audit entries. It has no joins or rich queries. For global scale and low latency, Cosmos DB for Table is the larger relative.
  > 🎤 **Say it in the interview:** Table storage is inexpensive structured NoSQL storage accessed mainly by keys.
  > ❓ **Likely follow-up:** What makes a query slow there? Not specifying the partition key.
What is Queue Storage and when do you use it? :: Simple messaging between components.
  > `web app        queue           worker          deletes`
  > _**adds message**: reads, processes · message_
  > Simple: The website can accept an order instantly and let a worker do slow work. A read message becomes invisible for a while; if the worker does not delete it, it returns. So processing may happen more than once and must be idempotent.
  > 🎤 **Say it in the interview:** Queue storage decouples producers and consumers with simple, large capacity queues.
  > ❓ **Likely follow-up:** Queue Storage or Service Bus? Service Bus when you need topics, sessions, transactions or dead lettering features.
What format are queue messages? :: Text or binary content, often JSON, up to 64 KB per message.
  > `await queue.SendMessageAsync(JsonSerializer.Serialize(new { orderId = 42 }));`
  > Simple: For something large, store the file in Blob Storage and put only its address in the message (the claim check pattern). SDK settings control Base64 encoding, which the consumer must match.
  > 🎤 **Say it in the interview:** Messages are small text or binary payloads; I send references for large data.
  > ❓ **Likely follow-up:** What is the dead letter equivalent in Queue Storage? None built in; Functions moves repeatedly failing messages to a poison queue.
What are managed disks and their types? :: Block storage for VMs. Premium SSD, SSD v2 production
  > _**Disk**: Use_
  > **OS disk**: operating system
  > **Data disk**: application data
  > **Temporary disk**: scratch only, can be lost
  > **Type**: For
  > **Standard HDD**: backup, rarely used
  > **Standard SSD**: light workloads
  > **Ultra**: very high performance
  > Simple: Never keep important data on the temporary disk; it disappears when the VM moves.
  > 🎤 **Say it in the interview:** Managed disks are durable block devices chosen by performance need.
  > ❓ **Likely follow-up:** What are IOPS? Input and output operations per second. CHAPTER 6
