# Book · Networking
track: azure
order: 46
tags: book
source: Shan's Azure Book (Books section)

What is a Virtual Network and why is it needed? :: A private, isolated network in Azure where resources communicate securely.
  > Simple: Without it, services talk over public addresses. A VNet lets you control addresses, split tiers, filter traffic and connect to your office. Peering links two VNets privately.
  > 🎤 **Say it in the interview:** A VNet provides isolation, segmentation and controlled connectivity for Azure resources.
  > ❓ **Likely follow-up:** Is peering transitive? No: A to B and B to C does not give A to C by itself.
What are subnets? :: Smaller ranges inside a VNet.
  > `VNet 10.0.0.0/16`
  > _**web 10.0.1.0/24**: api 10.0.2.0/24 · data 10.0.3.0/24_
  > Simple: Separating tiers lets you apply different rules: only the API subnet may reach the database subnet. Some services need a dedicated subnet. Azure reserves five addresses in each.
  > 🎤 **Say it in the interview:** Subnets segment a VNet for organisation and security.
  > ❓ **Likely follow-up:** What does /24 mean? 256 addresses.
Private and public IP: difference :: A private IP works inside the network; a public IP is reachable from the internet.
  > Simple: Give public addresses only to entry points. Databases and internal services stay private. Since March 2026, new virtual networks create private subnets by default, so outbound internet access must be set up explicitly, for example with a NAT Gateway.
  > 🎤 **Say it in the interview:** Private addresses are for internal communication; public ones expose services and should be limited.
  > ❓ **Likely follow-up:** How can a private VM reach the internet? Through NAT Gateway or another explicit outbound method.
How do outside users reach apps on VMs inside a VNet? :: Through a public entry point that forwards to private machines.
  > `internet     public IP on   private VMs`
  > `Load Balancer or`
  > `Gateway`
  > Simple: The machines themselves need no public address. For administrator access use Azure Bastion instead of opening RDP or SSH to the world.
  > 🎤 **Say it in the interview:** Expose a load balancer or gateway publicly and keep the VMs private.
  > ❓ **Likely follow-up:** What does Bastion do? Browser or native remote access to VMs without public IPs.
What is Azure Load Balancer? :: Distributes TCP and UDP traffic across instances (layer 4).
  > Simple: It looks at addresses and ports, not web page paths. Health probes stop traffic going to a broken instance. It can be public or internal. Use the Standard SKU; the Basic one was retired in 2025.
  > 🎤 **Say it in the interview:** Load Balancer is a fast layer 4 distributor with health probes.
  > ❓ **Likely follow-up:** Can it route by URL path? No.
What is Application Gateway? :: A layer 7 web load balancer that understands HTTP. • Path and host based routing • TLS termination • Web Application Firewall • Session affinity
  > `/images           image pool`
  > `/api  API pool`
  > Simple: It reads the request like a receptionist who reads your letter and sends it to the right department. The firewall blocks common web attacks. Use v2; v1 was retired in April 2026.
  > 🎤 **Say it in the interview:** Application Gateway is a regional HTTP load balancer with routing, TLS and WAF.
  > ❓ **Likely follow-up:** What is TLS termination? Decrypting HTTPS at the gateway.
Load Balancer or Application Gateway? :: web routing, WAF, TLS Application Gateway
  > _**Need**: Use_
  > **any TCP or UDP**: Load Balancer
  > Simple: If your decision needs to look inside the HTTP request, you need layer 7.
  > 🎤 **Say it in the interview:** Layer 4 for general traffic, layer 7 for web applications.
  > ❓ **Likely follow-up:** Which protects against SQL injection attempts? The WAF on Application Gateway or Front Door.
Can you use both together? :: Yes: the gateway handles web traffic at the front, and an internal load balancer spreads traffic in a back tier.
  > `internet`
  > `Application`
  > `Gateway`
  > `web VMs`
  > `internal Load`
  > `Balancer`
  > Simple: Each does the job it is good at. Avoid adding layers with no purpose, since each adds cost and something to troubleshoot.
  > 🎤 **Say it in the interview:** Gateway for the web edge, internal load balancer for backend tiers.
  > ❓ **Likely follow-up:** Why internal? The backend should not be public.
What is Traffic Manager? :: DNS based global routing between endpoints in different regions.
  > `client asks  Traffic Manager  client connects`
  > `DNS   picks endpoint         directly`
  > Simple: It only answers "which address should you use?"; traffic does not pass through it. Methods include priority (failover), weighted, performance and geographic. DNS caching means failover is not instant.
  > 🎤 **Say it in the interview:** Traffic Manager is a DNS level global traffic director.
  > ❓ **Likely follow-up:** Which method for active and standby? Priority.
What is a Network Security Group? :: A list of allow and deny rules for traffic to and from subnets or network cards.
  > _**Priority**: Rule_
  > **100**: allow 443 from internet
  > **200**: allow 1433 from API subnet
  > **last**: deny other inbound
  > Simple: Rules are checked in priority order, lowest number first, and the first match wins. NSGs are stateful: replies to allowed traffic are permitted.
  > 🎤 **Say it in the interview:** An NSG filters traffic by source, destination, port and protocol.
  > ❓ **Likely follow-up:** Can a subnet and a NIC both have one? Yes, and traffic must pass both.
Application Gateway or NSG? :: They work at different levels: the NSG is a port and address filter; the gateway routes and inspects web requests.
  > Simple: The guard at the building gate checks who may enter at all; the receptionist reads what you came for. You normally use both.
  > 🎤 **Say it in the interview:** NSG is network level filtering; Application Gateway is application level routing and protection.
  > ❓ **Likely follow-up:** And Azure Firewall? A managed central firewall for a whole network, with more advanced filtering.
What is a CDN and when do you use it? :: A network of edge locations that keeps copies of content near users.
  > _**user in Chennai**: nearby edge · cached? · else fetch_
  > `return   from origin`
  > Simple: Use it for images, scripts, video and downloads: pages load faster and your server does less. Control freshness with cache headers and purge when needed. In Azure, new work uses Front Door; the older classic CDN offerings are being retired.
  > 🎤 **Say it in the interview:** A CDN reduces latency and origin load by caching content at the edge.
  > ❓ **Likely follow-up:** How do you force users to get a new script? Put a hash in the file name.
What is Azure Front Door? :: A global layer 7 entry point with CDN, routing, TLS and WAF at Microsoft's edge.
  > `users                nearest edge                Front Door   healthy`
  > _**worldwide**: routes and caches · region_
  > Simple: It combines speed and resilience: the user connects to a nearby location, and requests travel over Microsoft's network to the best healthy backend.
  > 🎤 **Say it in the interview:** Front Door is global HTTP load balancing with acceleration, caching and firewall.
  > ❓ **Likely follow-up:** Is it regional or global? Global.
Front Door or Traffic Manager? :: Compare them side by side:
  > _**Point**: Front Door · Traffic Manager_
  > **Works at**: HTTP · DNS
  > **Traffic passes through**: yes · no
  > **Caching, WAF**: yes · no
  > **Protocols**: web · any
  > Simple: For global web apps choose Front Door. For non web protocols across regions, Traffic Manager still helps.
  > 🎤 **Say it in the interview:** Front Door proxies and optimises web traffic; Traffic Manager only directs clients by DNS.
  > ❓ **Likely follow-up:** Which fails over faster for web? Front Door.
What are private endpoints and service endpoints? :: A private endpoint gives a service a private IP inside your VNet. A service endpoint keeps the public address but restricts it to your subnet.
  > _**app in VNet**: private DNS · private IP · storage or SQL_
  > `resolves name`
  > Simple: With a private endpoint you can turn off public access entirely. Private DNS must resolve the service name to the private address, the most common thing to get wrong.
  > 🎤 **Say it in the interview:** Private endpoints bring PaaS services into the VNet for private access.
  > ❓ **Likely follow-up:** What breaks if DNS is wrong? Clients try the public address and are refused. CHAPTER 8
