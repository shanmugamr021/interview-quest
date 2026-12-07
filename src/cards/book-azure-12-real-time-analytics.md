# Book · Real-time analytics
track: azure
order: 51
tags: book
source: Shan's Azure Book (Books section)

What is click stream analysis? :: Collecting and studying what users do: pages viewed, buttons clicked, paths and drop off points.
  > Simple: A shop learns that many people abandon the cart at the address form, and improves it. Respect privacy: collect only what is needed, with consent where required.
  > 🎤 **Say it in the interview:** Click stream analysis examines user interaction events to understand behaviour and improve the product.
  > ❓ **Likely follow-up:** What is a funnel? The sequence of steps and how many continue at each.
What are Event Hubs? :: A service that ingests very large streams of events.
  > `producers   partitions  consumer`
  > `groups`
  > Simple: Events are appended to partitions and kept for a retention period, so several consumer groups can each read at their own pace and replay. It is Kafka compatible. Order is guaranteed only within a partition.
  > 🎤 **Say it in the interview:** Event Hubs is a big data streaming ingestion service with partitions and consumer groups.
  > ❓ **Likely follow-up:** What does a checkpoint record? How far a consumer has read.
What is Stream Analytics? :: A managed engine that queries streaming data with a SQL like language.
  > `SELECT page, COUNT(*) AS views`
  > `INTO powerbi`
  > `FROM clicks TIMESTAMP BY eventTime`
  > `GROUP BY page, TumblingWindow(minute, 1)`
  > Simple: Streams never end, so you aggregate over windows: tumbling (fixed, no overlap), hopping (overlapping), sliding and session.
  > 🎤 **Say it in the interview:** Stream Analytics processes events in near real time and sends results to outputs.
  > ❓ **Likely follow-up:** Give a use. Alert when failed payments exceed a threshold in five minutes.
What is Data Lake Storage? :: Blob storage with a hierarchical namespace, built for analytics on huge data.
  > `lake`
  > _**bronze**: silver · gold_
  > Simple: It keeps files of any format cheaply. Real folders make renaming and permissions efficient. Without organisation a lake becomes a swamp, hence the layered approach.
  > 🎤 **Say it in the interview:** Data Lake Storage Gen2 is scalable analytical storage for raw and processed data.
  > ❓ **Likely follow-up:** Which file format is common for analytics? Parquet.
What is big data analytics? Where do Synapse and Fabric fit? :: Processing data too large or fast for one ordinary database.
  > Simple: Azure Synapse Analytics combines data warehousing and big data processing. Microsoft's newer investment is Microsoft Fabric, a SaaS analytics platform, so mention both and say which you used. Azure Databricks is another common choice.
  > 🎤 **Say it in the interview:** Synapse provides warehousing and large scale queries; Fabric is the newer unified platform.
  > ❓ **Likely follow-up:** Warehouse or lake? Warehouse holds modelled tables; a lake holds files of any shape.
Summarise a click stream pipeline :: Compare them side by side:
  > _**Step**: Tool_
  > **capture**: web or app code
  > **ingest**: Event Hubs
  > **process**: Stream Analytics or Functions
  > **store**: Data Lake, database
  > **analyse**: Synapse, Fabric, Databricks
  > **show**: Power BI
  > Simple: In a design answer, also mention failures: bad events, duplicates, late arrivals and schema changes.
  > 🎤 **Say it in the interview:** Capture, ingest, process, store, analyse and visualise.
  > ❓ **Likely follow-up:** Which part absorbs a traffic spike? The ingestion layer. CHAPTER 13
