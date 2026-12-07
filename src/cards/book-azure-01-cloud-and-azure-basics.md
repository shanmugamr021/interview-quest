# Book · Cloud and Azure basics
track: azure
order: 40
tags: book
source: Shan's Azure Book (Books section)

What is cloud computing? What is Azure? :: Cloud computing delivers servers, storage, databases, networking and software over the internet on demand. Azure is Microsoft's cloud platform.
  > Simple: Before the cloud, launching an app meant buying hardware, waiting weeks and guessing capacity. In the cloud you create a server or database in minutes and delete it when finished. You pay for use, though an idle resource you forgot still costs money.
  > 🎤 **Say it in the interview:** Cloud computing is on demand IT resources over the internet with usage based pricing. Azure is Microsoft's platform offering compute, data, networking, identity and AI services.
  > ❓ **Likely follow-up:** Name other cloud providers. AWS and Google Cloud.
What are the advantages of Azure over on-premises servers? :: • Pay for use instead of large upfront purchase • Scale up and down quickly • High availability options across zones and regions • Backup and disaster recovery services • Built in security tools
  > Simple: On-premises means servers you own in your own building. The cloud moves hardware work to Microsoft, but you still own your data, identities and configuration. Availability is not automatic: one virtual machine in one place can still go down. You get the high figures only by designing for them, and each service publishes its own SLA.
  > 🎤 **Say it in the interview:** Cost flexibility, fast scaling, global reach, resilience options and managed security, with shared responsibility.
  > ❓ **Likely follow-up:** When might on-premises still be chosen? Strict data residency, very steady workloads or hardware that cannot move.
What are IaaS, PaaS and SaaS? :: Compare them side by side:
  > _**Model**: You manage · Azure example_
  > **IaaS**: OS, runtime, app, data · Virtual Machines
  > `App Service, Azure SQL`
  > **PaaS**: app and data · Microsoft 365
  > **SaaS**: your data and users
  > **SaaS**: just use the software
  > **PaaS**: bring your code
  > **IaaS**: bring your operating system
  > **On-premises**: manage everything
  > Simple: The pizza comparison helps: on-premises is making it at home from scratch, IaaS is renting a kitchen, PaaS is having the base and oven ready so you add toppings, SaaS is ordering a delivered pizza. Moving up the list means less control and less work.
  > 🎤 **Say it in the interview:** IaaS gives infrastructure, PaaS gives a managed platform for my code and SaaS gives finished software.
  > ❓ **Likely follow-up:** Who patches the operating system? You in IaaS; the provider in PaaS and SaaS.
What is shared responsibility? :: Microsoft secures the physical cloud; you secure what you put in it. How much is yours depends on the service model.
  > Simple: A flat in a gated community: the guards protect the gate, but you lock your own door. A public storage container or a weak password is your mistake, not the provider's. Data, accounts and access are always your responsibility.
  > 🎤 **Say it in the interview:** Security duties are split: the provider handles the physical infrastructure, and the customer always owns data, identities and access.
  > ❓ **Likely follow-up:** Who is responsible for a leaked database password? The customer.
What are public, private and hybrid cloud? :: Public: shared provider infrastructure. Private: dedicated to one organisation. Hybrid: both connected.
  > `office        VPN or   Azure`
  > `data center  ExpressRoute`
  > Simple: A bank may keep a core database in its own data center and run the website in Azure. VPN Gateway connects over the internet with encryption; ExpressRoute is a private connection with steadier performance. Azure Arc lets you manage servers outside Azure from Azure.
  > 🎤 **Say it in the interview:** Hybrid cloud combines on-premises systems with public cloud so they work together.
  > ❓ **Likely follow-up:** Which connection avoids the public internet? ExpressRoute.
What is the Azure Portal and other ways to manage Azure? :: Bicep, ARM, Terraform repeatable infrastructure az login az group create -n rg-shop -l centralindia
  > _**Tool**: Use_
  > **Portal**: web screens, learning and checks
  > **Azure CLI**: commands and scripts
  > **Azure PowerShell**: PowerShell scripts
  > **SDKs**: from application code
  > Simple: All of them talk to the same management layer. The portal is good for exploring; anything you must repeat belongs in code.
  > 🎤 **Say it in the interview:** The portal is the web interface; for repeatable work I use CLI and infrastructure as code.
  > ❓ **Likely follow-up:** What is Cloud Shell? A browser based shell with the tools already installed.
Which Azure services should every developer know? :: Compare them side by side:
  > _**Area**: Services_
  > **Compute**: App Service, Functions, Container Apps, AKS, VMs
  > **Data**: Blob Storage, Azure SQL, Cosmos DB, PostgreSQL, Managed Redis
  > **Messaging**: Service Bus, Event Grid, Event Hubs
  > **Security**: Entra ID, Key Vault, managed identity
  > **Network**: VNet, Front Door, Application Gateway, API Management
  > **Operations**: Azure Monitor, Application Insights, Azure DevOps
  > Simple: In an interview, do not recite the list. Pick a system you know and walk through which service did which job and why.
  > 🎤 **Say it in the interview:** For a typical web app I would use App Service or Container Apps, Azure SQL, Blob Storage, Key Vault, Entra ID and Application Insights.
  > ❓ **Likely follow-up:** Why that database? Relational data with transactions. CHAPTER 2
