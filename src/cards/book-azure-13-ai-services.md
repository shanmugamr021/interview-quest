# Book · AI services
track: azure
order: 52
tags: book
source: Shan's Azure Book (Books section)

What are Azure AI services (formerly Cognitive Services)? :: Prebuilt AI capabilities available through APIs. They now sit under Microsoft Foundry.
  > Simple: You send a photo and receive a description, or audio and receive text, without training a model. The older name "Cognitive Services" still appears in interviews and documents.
  > 🎤 **Say it in the interview:** They are ready made AI APIs for vision, speech, language and decisions.
  > ❓ **Likely follow-up:** Do you need data science skills? Not to consume them, but you must test quality and handle errors.
Name some of these services :: Compare them side by side:
  > _**Area**: Examples_
  > **Vision**: image analysis, OCR
  > **Speech**: speech to text, text to speech, translation
  > **Language**: sentiment, entities, summarisation
  > **Documents**: Document Intelligence
  > **Safety**: Content Safety
  > **Search**: Azure AI Search
  > Simple: Pick one you can describe end to end, for example extracting fields from invoices with Document Intelligence.
  > 🎤 **Say it in the interview:** Vision, Speech, Language, Translator, Document Intelligence and Content Safety.
  > ❓ **Likely follow-up:** Which for reading a scanned form? Document Intelligence.
What is Azure Machine Learning and how does it work? :: A platform to train, deploy and manage your own models.
  > _**data**: train · evaluate · register · deploy · monitor_
  > `model   endpoint`
  > Simple: It provides compute, experiment tracking, pipelines and model versions. Monitoring matters because data changes over time and accuracy drops (drift).
  > 🎤 **Say it in the interview:** Azure ML supports the machine learning lifecycle from data to monitored endpoints.
  > ❓ **Likely follow-up:** Prebuilt service or custom model? Prebuilt when it meets the need. CHAPTER 14 Availability, performance and best practices Good design assumes things will fail and plans for it.
