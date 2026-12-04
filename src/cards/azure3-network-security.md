# Azure networking, identity and security
track: azure
order: 12
source: Azure Top 200 Interview Questions (reworded)

What is a VNet? :: A private network in Azure where resources communicate securely and can be connected to others.
  > Simple: Your own private network inside Azure where your resources can talk to each other safely.
  > Example: A gated colony. Houses inside talk freely, outsiders need the gate to be opened.
  > Remember: VNet = your private network in the cloud.
How do VM apps in a VNet reach the outside? :: Through a public IP, load balancer or application gateway, with NSG rules allowing it.
Private versus public IP? :: Private IPs work inside the VNet. Public IPs are reachable from the internet.
What does Azure Load Balancer do? :: Spreads layer-4 (TCP/UDP) traffic across healthy instances.
What does Application Gateway do? :: A layer-7 web load balancer with URL routing, SSL termination and an optional WAF.
Load Balancer versus Application Gateway? :: Load Balancer for any TCP/UDP traffic. Application Gateway for HTTP(S) with path and host-based routing.
  > Simple: Load Balancer spreads raw network traffic (layer 4). Application Gateway reads the web request (layer 7) and can route by URL, handle HTTPS and add a firewall.
  > Example: A traffic constable sending cars to any open lane, versus a receptionist who reads your visit card and sends you to the right floor.
  > Remember: LB = lanes, App Gateway = smart receptionist.
Use both together? :: Application Gateway for web routing in front, and an internal Load Balancer for non-HTTP tiers behind it.
Can VMs in different VNets talk? :: Yes with VNet peering or a VPN gateway.
Internet-facing web app on a VM? :: Give it a public IP (or put it behind a load balancer) and open the port in the NSG.
Default rule inside a VNet? :: Resources can communicate with each other.
Distribute traffic across 3 VMs? :: A Load Balancer.
Route by URL path like /images? :: Application Gateway.
Private-only VNet needing internet? :: A NAT gateway or a public IP, and outbound rules.
Role of a subnet? :: Divides a VNet into segments for organisation, security and routing.
Can a VM have both a public and private IP? :: Yes.
What is Traffic Manager? :: A DNS-based global traffic router using priority, performance, weighted or geographic rules.
What are NSGs? :: Rules that allow or deny network traffic to subnets and network cards.
Application Gateway versus NSG? :: Application Gateway routes and inspects web traffic. An NSG filters traffic by IP, port and protocol.
What is Azure CDN? :: A network of edge servers that cache content close to users for faster delivery.
What is Front Door? :: A global entry point for web apps with routing, CDN, SSL and WAF.
Front Door versus Traffic Manager? :: Front Door works at layer 7 with caching and instant failover. Traffic Manager only answers DNS queries.
Route users to the nearest region? :: Front Door or Traffic Manager with performance routing.
Block SSH on port 22? :: An NSG deny rule.
Cache static images worldwide? :: Azure CDN.
Global web app with quick failover? :: Front Door.
Can CDN use custom domains and SSL? :: Yes.
Smart HTTPS routing across regions? :: Front Door.
Front Door over Traffic Manager? :: When you need HTTP features like SSL offload, caching, WAF and fast failover.
What is Azure Active Directory (Entra ID)? :: Microsoft's cloud identity service for sign-in and access to apps.
Azure AD versus on-prem AD? :: Azure AD is cloud-based and uses HTTP-based protocols (OAuth, SAML). On-prem AD uses Kerberos and LDAP with domain controllers.
Authentication versus authorization? :: Authentication proves who you are. Authorization decides what you may do.
What is MFA? :: Requiring two or more proofs, such as a password plus a code.
Password and OTP at login? :: Multi-factor authentication.
What is Key Vault? :: A secure store for secrets, keys and certificates.
What is a service principal? :: An identity for an application or automation to sign in to Azure.
What is a managed identity? :: A service principal Azure manages for you, with no passwords to store or rotate.
Connect services without credentials? :: Use managed identities with RBAC.
App reading a secret without storing credentials? :: A managed identity with Key Vault access.
Managed identity versus service principal? :: Managed identities are automatic and tied to a resource. Service principals are created and managed manually.
What is API Management? :: A gateway to publish, secure, throttle and monitor APIs.
Expose APIs to partners securely? :: API Management with keys or OAuth.
Can Key Vault alert on secret access? :: Yes, through diagnostic logs sent to Azure Monitor.
Give access to only one secret? :: Use RBAC or an access policy at the secret scope.
