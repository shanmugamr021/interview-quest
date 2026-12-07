# Book · Resources and management
track: azure
order: 41
tags: book
source: Shan's Azure Book (Books section)

What is a resource? How is it different from a service? :: A service is the offering (Azure SQL). A resource is your instance of it (the database shop-db).
  > Simple: Like a class and an object: the service is the design, the resource is the thing you created, with its own name, region, settings and bill.
  > 🎤 **Say it in the interview:** A service is what Azure offers; a resource is a provisioned instance that I manage.
  > ❓ **Likely follow-up:** Does every resource live in a region? Most do; some are global.
What are resource groups and why use them? :: A container for related resources.
  > Simple: It is a folder with powers: you can give access to the whole group, tag and track its cost and delete everything in it at once. A resource belongs to exactly one group. The group's region only stores its metadata; resources inside can be elsewhere.
  > 🎤 **Say it in the interview:** A resource group is a logical container for managing resources with a shared lifecycle, access and cost view.
  > ❓ **Likely follow-up:** Can resource groups be nested? No.
How do you decide what goes in the same resource group? :: Group by lifecycle: things created, updated and deleted together.
  > `Subscription`
  > _**rg-shop-dev**: db · rg-shop-prod · db_
  > `app                     app`
  > `rg-shared`
  > `monitoring`
  > Simple: A common layout is one group per application per environment, with shared services separate. Then deleting a test environment cannot touch production.
  > 🎤 **Say it in the interview:** I group by application, environment and lifecycle, with consistent naming and tags.
  > ❓ **Likely follow-up:** What are tags? Name and value labels used for cost and ownership reporting.
What is a subscription? :: A boundary for billing, quotas and access.
  > Simple: Companies often separate production and non production subscriptions so that limits, permissions and invoices do not mix. Each subscription trusts one Entra tenant.
  > 🎤 **Say it in the interview:** A subscription is the unit of billing and a limit boundary that contains resource groups.
  > ❓ **Likely follow-up:** What is a quota? A limit on how much of something you can create.
How does access differ at subscription and resource group level? :: Role based access control (RBAC) is inherited downwards.
  > `role at   applies to all    and all`
  > `subscription  resource groups  resources`
  > Simple: Give the narrowest scope that lets people work. A developer may be Contributor on the dev group and Reader on production. Common roles: Owner, Contributor, Reader and many service specific ones. Contributor cannot grant access to others.
  > 🎤 **Say it in the interview:** An RBAC assignment at a higher scope is inherited by everything below, so I follow least privilege.
  > ❓ **Likely follow-up:** What three parts make a role assignment? Who, which role and at what scope.
What are management groups and Azure Policy? :: Management groups organise many subscriptions. Policy enforces rules on resources.
  > Simple: RBAC says who may act; Policy says what is allowed, for example only certain regions, or required tags. Apply it at a management group and every subscription below follows.
  > 🎤 **Say it in the interview:** Management groups apply governance across subscriptions; Azure Policy enforces standards.
  > ❓ **Likely follow-up:** Give a policy example. Deny public access on storage accounts.
What is Azure Resource Manager? :: The management layer that every request to create or change resources passes through.
  > `portal, CLI,   Azure Resource           resource`
  > `SDK, templates        Manager            providers`
  > Simple: It is the single front desk: it checks identity and permissions, applies policy and passes the request to the right provider. ARM templates (JSON) and Bicep describe resources for it declaratively.
  > 🎤 **Say it in the interview:** ARM is Azure's deployment and management layer, giving consistent access control, tagging and templates.
  > ❓ **Likely follow-up:** What are resource locks? Settings that prevent deletion or changes by accident.
Regions and availability zones: what is the difference? :: A region is a geographic area with data centers. Zones are physically separate locations inside a region, with independent power, cooling and network.
  > `Region`
  > _**Zone 1**: Zone 2 · Zone 3_
  > Simple: Zones protect against a building level failure; a second region protects against a disaster covering a whole area. Not all regions or services support zones.
  > 🎤 **Say it in the interview:** Zones give high availability within a region; multiple regions give disaster recovery.
  > ❓ **Likely follow-up:** Name an Indian Azure region. Central India or South India. CHAPTER 3
