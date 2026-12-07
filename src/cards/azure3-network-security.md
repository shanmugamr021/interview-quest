# Azure networking, identity and security
track: azure
order: 12
source: Azure Top 200 Interview Questions (reworded)

What is a VNet? :: A private network in Azure where resources communicate securely and can be connected to others.
  > Simple: Your own private network inside Azure where your resources can talk to each other safely.
  > Example: A gated colony. Houses inside talk freely, outsiders need the gate to be opened.
  > Remember: VNet = your private network in the cloud.
How do VM apps in a VNet reach the outside? :: Through a public IP, load balancer or application gateway, with NSG rules allowing it.
~~ duplicate, kept as: Private and public IP: difference (book-azure-07-networking.md)
~~ duplicate, kept as: What is Azure Load Balancer? (book-azure-07-networking.md)
~~ duplicate, kept as: What is Application Gateway? (book-azure-07-networking.md)
Load Balancer versus Application Gateway? :: Load Balancer for any TCP/UDP traffic. Application Gateway for HTTP(S) with path and host-based routing.
  > Simple: Load Balancer spreads raw network traffic (layer 4). Application Gateway reads the web request (layer 7) and can route by URL, handle HTTPS and add a firewall.
  > Example: A traffic constable sending cars to any open lane, versus a receptionist who reads your visit card and sends you to the right floor.
  > Remember: LB = lanes, App Gateway = smart receptionist.
~~ duplicate, kept as: Can you use both together? (book-azure-07-networking.md)
Can VMs in different VNets talk? :: Yes with VNet peering or a VPN gateway.
Internet-facing web app on a VM? :: Give it a public IP (or put it behind a load balancer) and open the port in the NSG.
Default rule inside a VNet? :: Resources can communicate with each other.
Distribute traffic across 3 VMs? :: A Load Balancer.
Route by URL path like /images? :: Application Gateway.
Private-only VNet needing internet? :: A NAT gateway or a public IP, and outbound rules.
Role of a subnet? :: Divides a VNet into segments for organisation, security and routing.
~~ duplicate, kept as: Can a VM have both private and public IP addresses? (book-azure-23-quick-scenarios-data-and-networking.md)
~~ duplicate, kept as: What is Traffic Manager? (book-azure-07-networking.md)
What are NSGs? :: Rules that allow or deny network traffic to subnets and network cards.
~~ duplicate, kept as: Application Gateway or NSG? (book-azure-07-networking.md)
What is Azure CDN? :: A network of edge servers that cache content close to users for faster delivery.
What is Front Door? :: A global entry point for web apps with routing, CDN, SSL and WAF.
~~ duplicate, kept as: Front Door or Traffic Manager? (book-azure-07-networking.md)
~~ duplicate, kept as: Route global users to the nearest region. How? (book-azure-23-quick-scenarios-data-and-networking.md)
~~ duplicate, kept as: Block SSH port 22 to VMs. How? (book-azure-23-quick-scenarios-data-and-networking.md)
Cache static images worldwide? :: Azure CDN.
Global web app with quick failover? :: Front Door.
Can CDN use custom domains and SSL? :: Yes.
Smart HTTPS routing across regions? :: Front Door.
~~ duplicate, kept as: Front Door or Traffic Manager? (book-azure-07-networking.md)
What is Azure Active Directory (Entra ID)? :: Microsoft's cloud identity service for sign-in and access to apps.
Azure AD versus on-prem AD? :: Azure AD is cloud-based and uses HTTP-based protocols (OAuth, SAML). On-prem AD uses Kerberos and LDAP with domain controllers.
~~ duplicate, kept as: Authentication and authorization: difference (book-azure-08-identity-security-and-access.md)
What is MFA? :: Requiring two or more proofs, such as a password plus a code.
Password and OTP at login? :: Multi-factor authentication.
What is Key Vault? :: A secure store for secrets, keys and certificates.
~~ duplicate, kept as: What is a service principal? (book-azure-08-identity-security-and-access.md)
~~ duplicate, kept as: What is a managed identity? (book-azure-08-identity-security-and-access.md)
~~ duplicate, kept as: How do you connect services without credentials? (book-azure-08-identity-security-and-access.md)
App reading a secret without storing credentials? :: A managed identity with Key Vault access.
~~ duplicate, kept as: Managed identity or service principal? (book-azure-24-quick-scenarios-security-data-flow-and-d.md)
~~ duplicate, kept as: What is API Management and when do you use it? (book-azure-08-identity-security-and-access.md)
Expose APIs to partners securely? :: API Management with keys or OAuth.
Can Key Vault alert on secret access? :: Yes, through diagnostic logs sent to Azure Monitor.
Give access to only one secret? :: Use RBAC or an access policy at the secret scope.
