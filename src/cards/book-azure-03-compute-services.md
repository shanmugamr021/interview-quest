# Book · Compute services
track: azure
order: 42
tags: book
source: Shan's Azure Book (Books section)

What are the Azure compute options? :: Virtual Machines, Scale Sets, App Service, Functions, Container Apps, Container Instances, AKS and Batch.
  > Simple: Choose by the control you need, how the work arrives (steady web traffic or events) and your team's skills. Less management is usually better unless you have a clear reason.
  > 🎤 **Say it in the interview:** I pick the most managed option that meets the requirements.
  > ❓ **Likely follow-up:** Which for a quick single container job? Container Instances or a Container Apps job.
What are virtual machines and when do you use them? :: A software computer in Azure where you control the operating system.
  > Simple: Use it for legacy software, custom installations or lift and shift migration. You must patch, secure and monitor it. A stopped VM may still bill unless it is deallocated, and its disks bill regardless.
  > 🎤 **Say it in the interview:** VMs are IaaS compute for workloads needing OS level control.
  > ❓ **Likely follow-up:** How do you protect a VM from a data center failure? Run several across availability zones.
Horizontal and vertical scaling: difference :: Compare them side by side:
  > _**Vertical (up)**: Horizontal (out)_
  > **bigger machine**: more machines
  > **simple, has a ceiling**: near unlimited
  > **may need restart**: add or remove live
  > Simple: Vertical is hiring a stronger worker; horizontal is hiring more workers. Horizontal needs the app to be stateless, so any copy can serve any request.
  > 🎤 **Say it in the interview:** Scale up adds power to one instance; scale out adds instances, which also improves availability.
  > ❓ **Likely follow-up:** What blocks scale out? State kept in one server's memory.
What are Virtual Machine Scale Sets? :: A group of similar VMs that can grow and shrink automatically.
  > _**load rises**: autoscale · add VMs · load_
  > `rule                                 balancer shares`
  > Simple: Rules use metrics such as CPU or a schedule. VMs are built from one image, so each new one is ready to work.
  > 🎤 **Say it in the interview:** Scale sets manage many VMs with autoscaling and zone distribution.
  > ❓ **Likely follow-up:** What should a new instance need by hand? Nothing; configuration must be automated.
What is Azure App Service and what are its main features? :: A managed platform for web apps and APIs. • Many languages and containers • Autoscale • Deployment slots • Built in authentication • Custom domains, TLS and diagnostics
  > Simple: You give it code or a container; it provides the servers, patching and load balancing. An App Service plan is the set of machines you pay for, and several apps can share one plan.
  > 🎤 **Say it in the interview:** App Service hosts web apps and APIs as PaaS with scaling, slots and security features.
  > ❓ **Likely follow-up:** What happens if one app in a shared plan uses all CPU? Others on the plan slow down.
Virtual Machines or App Service? :: Compare them side by side:
  > _**Point**: VM · App Service_
  > **OS control**: full · none
  > **Maintenance**: yours · Microsoft
  > **Best for**: custom or legacy · web apps and APIs
  > Simple: Start with App Service. Move to VMs or containers only when something genuinely cannot run there, such as special drivers or installed software.
  > 🎤 **Say it in the interview:** App Service for standard web workloads, VMs when I need the operating system.
  > ❓ **Likely follow-up:** What is the middle ground? Containers.
Traffic rises at weekends. How do you handle it? :: Autoscale out on a schedule and on metrics, then scale back in.
  > Simple: Schedule extra instances before the known peak, since starting takes time, and keep metric rules for surprises. Set minimum and maximum counts to control cost and availability, and use different thresholds for out and in to avoid flapping.
  > 🎤 **Say it in the interview:** Combine scheduled and metric based autoscale with sensible limits.
  > ❓ **Likely follow-up:** What is flapping? Repeatedly scaling out and in.
What are the ways to deploy applications to Azure? :: CI/CD pipelines (Azure Pipelines, GitHub Actions), CLI, IDE publish, zip deploy, containers and infrastructure templates.
  > _**commit**: pipeline · artifact or · deploy_
  > `builds and tests       image`
  > Simple: Publishing from your laptop is fine for learning. Teams use pipelines so that every release is repeatable, reviewed and traceable.
  > 🎤 **Say it in the interview:** I deploy through a pipeline from source control, with infrastructure as code.
  > ❓ **Likely follow-up:** Which authentication should pipelines use? Workload identity federation, avoiding stored secrets.
What are deployment slots? :: Separate live copies of an App Service app, such as staging and production, that can be swapped.
  > `deploy to`
  > `staging`
  > `test and`
  > `warm up`
  > `swap`
  > `production runs`
  > Simple: Like rehearsing on a second stage and then rotating it to face the audience. The swap warms the new version first, so users see no cold start. Mark settings that must stay with a slot (such as database strings) as slot settings. Slots need a tier that supports them.
  > 🎤 **Say it in the interview:** Slots allow zero downtime releases and quick rollback through swapping.
  > ❓ **Likely follow-up:** What does a swap not undo? Database changes.
Beginner scenarios: which service would you suggest? :: keep some systems on-premises hybrid with VPN or ExpressRoute
  > _**Need**: Suggestion_
  > **no servers to manage**: App Service (PaaS)
  > **full OS control**: Virtual Machines
  > **run code on an event**: Azure Functions
  > **try Azure at low cost**: free account with limits
  > Simple: For free offers, say "within limits" and set a budget alert, because exceeding the limits is charged.
  > 🎤 **Say it in the interview:** I match the need to the least managed effort and explain the trade off.
  > ❓ **Likely follow-up:** Can you manage Azure from a phone? Yes, with the Azure mobile app. CHAPTER 4
