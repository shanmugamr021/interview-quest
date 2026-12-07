# Book · Quick scenarios: resources and compute
track: azure
order: 60
tags: book
source: Shan's Azure Book (Books section)

What happens to the resources if a resource group is deleted? :: They are all deleted with it.
  > Simple: There is no simple undo for a whole group, though some services such as Key Vault or storage have their own recovery features. Protect important groups with a delete lock.
  > 🎤 **Say it in the interview:** Deleting a group deletes everything inside, so I protect production with locks and limited rights.
  > ❓ **Likely follow-up:** How do you recover? Redeploy from infrastructure code and restore data from backups.
Can one resource belong to two resource groups? :: No, only one.
  > Simple: You can move many resources between groups, and you can use tags when something needs a second way of grouping.
  > 🎤 **Say it in the interview:** A resource lives in exactly one group; tags give other views.
  > ❓ **Likely follow-up:** Can resources in different groups talk to each other? Yes, grouping does not isolate the network.
Can VMs in different regions share one resource group? :: Yes.
  > Simple: The group's location only says where its metadata is stored. Still, keeping resources and group in one region is tidy when they share a lifecycle.
  > 🎤 **Say it in the interview:** A resource group can contain resources from several regions.
  > ❓ **Likely follow-up:** What does the group location control? Where the group's metadata is kept.
Traffic spikes are unpredictable. Which compute do you pick? :: Functions for event work; Container Apps or App Service with autoscale for web apps.
  > Simple: Serverless options add instances in response to load and release them later. Check cold start and the limits of the database behind it.
  > 🎤 **Say it in the interview:** I choose a platform with automatic scaling and protect the downstream services.
  > ❓ **Likely follow-up:** What if the database cannot keep up? Cache reads, queue writes or cap scale.
Can VMs shut down automatically at night? :: Yes, with auto-shutdown or an automation schedule.
  > Simple: Make sure the VM is deallocated, otherwise compute may still be billed. Disks are still charged.
  > 🎤 **Say it in the interview:** I schedule shutdown for non production VMs to save cost.
  > ❓ **Likely follow-up:** How do you start them again? With a scheduled automation, function or pipeline.
App Service or Azure Container Instances? :: App Service hosts long running web apps; Container Instances runs a single container quickly.
  > Simple: Container Instances suits short jobs and simple tasks without orchestration. App Service gives slots, autoscale, domains and authentication.
  > 🎤 **Say it in the interview:** App Service for web hosting, Container Instances for simple or short lived containers.
  > ❓ **Likely follow-up:** And for many microservices? Container Apps or AKS.
Which option gives automatic scaling across several regions? :: No single plan does it alone: deploy autoscaling compute in each region behind Front Door.
  > Simple: Scaling happens within a region; global routing spreads users among regions.
  > 🎤 **Say it in the interview:** I combine per region autoscale with global load balancing.
  > ❓ **Likely follow-up:** What else must be replicated? Data, secrets and configuration.
How do you deploy a new version with zero downtime? :: Deployment slots, rolling updates or revisions with health checks.
  > Simple: Warm the new version before sending traffic and keep database changes compatible with both versions.
  > 🎤 **Say it in the interview:** I release to a staging copy, verify it and shift traffic, ready to switch back.
  > ❓ **Likely follow-up:** What commonly breaks this? A schema change the old version cannot handle. CHAPTER 22 Quick scenarios: serverless and storage Events, schedules and picking the right store.
