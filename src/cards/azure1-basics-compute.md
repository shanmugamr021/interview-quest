# Azure basics, resources and compute
track: azure
order: 10
source: Azure Top 200 Interview Questions (reworded)

~~ duplicate, kept as: What is cloud computing? What is Azure? (book-azure-01-cloud-and-azure-basics.md)
~~ duplicate, kept as: What are the advantages of Azure over on-premises servers? (book-azure-01-cloud-and-azure-basics.md)
~~ duplicate, kept as: What are IaaS, PaaS and SaaS? (book-azure-01-cloud-and-azure-basics.md)
What is the Azure Portal? :: The web console for creating and managing Azure resources.
What is a hybrid cloud? :: A mix of on-premises systems and public cloud that work together.
  > Simple: Some of your systems stay in your own data centre and some run in the cloud, connected together.
  > Example: Living in your own house but renting a warehouse for extra storage.
  > Remember: On-premises + cloud, working as one.
New app, no servers to buy? :: Use PaaS or IaaS in Azure instead of buying hardware.
Client wants to keep on-prem servers and use Azure? :: A hybrid cloud, connected through VPN, ExpressRoute or Azure Arc.
Who patches the OS in IaaS, PaaS, SaaS? :: You in IaaS. Microsoft in PaaS and SaaS.
Deploy a web app without managing the OS? :: Azure App Service.
Need full OS control and custom software? :: Azure Virtual Machines.
Public cloud versus hybrid cloud? :: Public cloud runs entirely in the provider's data centres. Hybrid links it with your own on-prem environment.
Try Azure without paying? :: Use the free account with starter credit and always-free services.
Can you manage Azure from mobile? :: Yes, with the Azure mobile app and Cloud Shell.
What is a resource? :: One manageable item in Azure, such as a VM or storage account. A service is the offering a resource is created from.
What are resource groups? :: Containers that hold related resources so they can be managed, secured and deleted together.
How do you decide what goes in one resource group? :: Group resources that share a lifecycle, owner and environment, such as one app's dev stack.
What are subscriptions? :: A billing and access boundary under which resources are created.
~~ duplicate, kept as: How does access differ at subscription and resource group le (book-azure-02-resources-and-management.md)
What are management groups? :: Containers above subscriptions to apply policy and access across many of them.
~~ duplicate, kept as: What is Azure Resource Manager? (book-azure-02-resources-and-management.md)
~~ duplicate, kept as: Regions and availability zones: what is the difference? (book-azure-02-resources-and-management.md)
Apply one policy across subscriptions? :: Azure Policy assigned at a management group.
What happens when a resource group is deleted? :: Every resource in it is deleted too.
Let a user manage one project but not another? :: Assign an RBAC role at the resource group of that project.
Benefit of grouping VMs, databases and storage in one group? :: Easy lifecycle control, access management, cost tracking and clean-up.
Can a resource be in several resource groups? :: No. It lives in exactly one, though it can be linked to others.
Deploy 10 VMs in different regions with one resource group? :: Yes, a group is not tied to a region for its contents.
How does ARM help deployments? :: Gives consistent, repeatable, declarative deployment with templates, dependencies and role checks.
High availability within a region? :: Availability zones.
What are Azure compute services? :: Virtual Machines, App Service, Functions, Container Instances, AKS and Batch.
What are Azure VMs and when to use them? :: IaaS machines for full OS control, legacy software or lift-and-shift.
~~ duplicate, kept as: Horizontal and vertical scaling: difference (book-azure-03-compute-services.md)
What are VM Scale Sets? :: A group of identical VMs that scale in and out automatically.
What is App Service? :: A managed platform for hosting web apps and APIs without managing servers.
~~ duplicate, kept as: What is Azure App Service and what are its main features? (book-azure-03-compute-services.md)
VMs versus App Service? :: VMs give full control but need management. App Service is managed and quicker for web apps.
More traffic on weekends? :: Use autoscale rules or a schedule to scale out and in.
Ways to deploy apps in Azure? :: Azure DevOps or GitHub Actions, ZIP deploy, FTP, containers and Visual Studio publish.
~~ duplicate, kept as: What are deployment slots? (book-azure-03-compute-services.md)
Unpredictable spikes? :: Functions (consumption) or App Service autoscale, or scale sets.
~~ duplicate, kept as: Can VMs shut down automatically at night? (book-azure-21-quick-scenarios-resources-and-compute.md)
Benefit of scale sets over manual VMs? :: Automatic scaling, self-healing and consistent configuration.
Host a web app fast with little infrastructure work? :: App Service.
~~ duplicate, kept as: App Service or Azure Container Instances? (book-azure-21-quick-scenarios-resources-and-compute.md)
Automatic scaling across regions? :: App Service or AKS in several regions behind Front Door or Traffic Manager.
Zero-downtime deploys? :: Deployment slots with a swap, or blue-green and rolling deployments.
