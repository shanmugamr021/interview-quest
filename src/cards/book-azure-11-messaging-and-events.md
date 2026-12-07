# Book · Messaging and events
track: azure
order: 50
tags: book
source: Shan's Azure Book (Books section)

What is Azure Service Bus? :: An enterprise message broker with queues and topics.
  > `order API           queue          payment`
  > `worker`
  > Simple: The broker holds messages safely until a consumer is ready, with locks, retries, dead letter queues, duplicate detection, sessions for ordering and transactions. A shop accepts orders even while the invoice system is down.
  > 🎤 **Say it in the interview:** Service Bus provides reliable, decoupled messaging with advanced features.
  > ❓ **Likely follow-up:** Peek lock and receive and delete? Peek lock removes only after you confirm success.
What does a Service Bus message look like? :: A body (bytes, often JSON) plus system and custom properties.
  > `var msg = new ServiceBusMessage(JsonSerializer.Serialize(order)) {`
  > `MessageId = order.Id.ToString(), ContentType = "application/json", Subject = "OrderCreated"`
  > `};`
  > `msg.ApplicationProperties["region"] = "south";`
  > `await sender.SendMessageAsync(msg);`
  > Simple: Properties let subscriptions filter without opening the body. Maximum size depends on the tier: 256 KB on Standard and much larger on Premium.
  > 🎤 **Say it in the interview:** A message has a body and metadata such as id, content type and custom properties.
  > ❓ **Likely follow-up:** What uses MessageId? Duplicate detection.
What is publish and subscribe? Topics and queues :: A publisher sends to a topic; each subscription gets its own copy.
  > `publisher       topic       email subscription`
  > `publisher       topic  inventory subscription`
  > _**Queue**: Topic_
  > **one consumer handles each message**: every subscription gets a copy
  > Simple: A queue is a task list shared by workers. A topic is a newsletter. You can add a new subscriber without changing the publisher.
  > 🎤 **Say it in the interview:** Queues are point to point; topics are one to many with filtered subscriptions.
  > ❓ **Likely follow-up:** Can several workers share one subscription? Yes, they compete for its messages.
What is Event Grid and when do you use it? :: A service that routes events to handlers and pushes them as they happen.
  > `blob created    Event Grid      Function`
  > `resizes image`
  > Simple: Use it to react: a file arrived, a resource changed, your app published a business event. Subscriptions can filter, failed deliveries are retried and can be dead lettered.
  > 🎤 **Say it in the interview:** Event Grid is lightweight, push based event routing for reactive systems.
  > ❓ **Likely follow-up:** What delivery guarantee? At least once, so handlers must be idempotent.
Functions, Event Grid, Event Hubs and Service Bus: difference :: Compare them side by side:
  > _**Service**: Role_
  > **Functions**: runs code
  > **Event Grid**: tells that something happened
  > **Event Hubs**: ingests high volume streams
  > **Service Bus**: delivers work reliably
  > Simple: Doorbell (Event Grid), conveyor belt of millions of items (Event Hubs), registered post that must be handled (Service Bus), and the worker who acts (Functions).
  > 🎤 **Say it in the interview:** Choose by whether it is a notification, a stream or a command, with Functions as a consumer.
  > ❓ **Likely follow-up:** Which for IoT telemetry? Event Hubs or IoT Hub. CHAPTER 12
