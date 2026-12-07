# Book · Quick scenarios: data and networking
track: azure
order: 62
tags: book
source: Shan's Azure Book (Books section)

Can Cosmos DB be queried with SQL like syntax? :: Yes, the NoSQL API supports it.
  > Simple: It queries JSON items. It looks familiar but is not full SQL: joins work within an item, not across containers.
  > 🎤 **Say it in the interview:** Yes, with a SQL like query language over documents.
  > ❓ **Likely follow-up:** What is the cheapest read? A point read by id and partition key.
How do you move on-premises SQL Server with minimal changes? :: Azure SQL Managed Instance, or SQL Server on a VM.
  > Simple: Assess compatibility first, then use the migration tooling and Database Migration Service.
  > 🎤 **Say it in the interview:** Managed Instance gives high compatibility with less administration.
  > ❓ **Likely follow-up:** How do you limit downtime? An online migration that keeps syncing until cutover.
Can VMs in two different VNets communicate? :: Yes, with peering or a VPN gateway.
  > Simple: Address ranges must not overlap. Rules still apply.
  > 🎤 **Say it in the interview:** Peer the VNets for private communication.
  > ❓ **Likely follow-up:** Does peering work across regions? Yes, global peering.
What is the default communication rule inside one VNet? :: Resources can talk to each other.
  > Simple: Default NSG rules allow traffic within the virtual network and deny other inbound. Add rules to restrict tiers.
  > 🎤 **Say it in the interview:** Traffic within a VNet is allowed by default.
  > ❓ **Likely follow-up:** How do you isolate the database? Allow only the API subnet and deny the rest.
A web app on a VM must face the internet. What do you assign? :: A public entry point: a public IP, preferably on a load balancer or gateway.
  > Simple: Keeping the VM private behind a gateway is safer. Open only the needed ports.
  > 🎤 **Say it in the interview:** A public IP at the front, with NSG rules and ideally a WAF.
  > ❓ **Likely follow-up:** Which ports? 443, and 80 only to redirect.
Spread traffic evenly over three VMs: what do you use? :: Load Balancer, or Application Gateway for HTTP features.
  > Simple: Health probes remove failed VMs.
  > 🎤 **Say it in the interview:** A load balancer with health probes.
  > ❓ **Likely follow-up:** What if one VM dies? Traffic goes to the other two.
Route /images and /videos to different servers: which service? :: Application Gateway, or Front Door globally.
  > Simple: This needs layer 7 routing.
  > 🎤 **Say it in the interview:** Path based routing on a layer 7 service.
  > ❓ **Likely follow-up:** Can Load Balancer do it? No.
Can a VM have both private and public IP addresses? :: Yes.
  > Simple: Every VM network card has a private address; a public one is optional.
  > 🎤 **Say it in the interview:** Yes, though public addresses should be avoided where possible.
  > ❓ **Likely follow-up:** How do you administer without one? Azure Bastion or a VPN.
Block SSH port 22 to VMs. How? :: An NSG deny rule.
  > Simple: Give it a priority number lower than any rule that would allow it. Azure Bastion lets you keep administration without exposing the port.
  > 🎤 **Say it in the interview:** Deny inbound 22 with an NSG.
  > ❓ **Likely follow-up:** Which wins, priority 100 or 200? 100.
Route global users to the nearest region. How? :: Front Door for web; Traffic Manager for DNS based routing.
  > Simple: Both use health checks so users avoid a failed region.
  > 🎤 **Say it in the interview:** Global routing based on performance and health.
  > ❓ **Likely follow-up:** Which also caches? Front Door.
Can the CDN use a custom domain and HTTPS? :: Yes.
  > Simple: Add the domain, prove ownership through DNS and use a managed or your own certificate.
  > 🎤 **Say it in the interview:** Yes, Front Door supports custom domains with TLS.
  > ❓ **Likely follow-up:** Who renews a managed certificate? Azure. CHAPTER 24 Quick scenarios: security, data flow and DevOps Identity, analytics, pipelines, monitoring and messaging in one line each.
