# Book · Advanced: security, identity and network
track: azure
order: 58
tags: book
source: Shan's Azure Book (Books section)

How does an OAuth flow with Entra ID work for a SPA and API? :: Compare them side by side:
  > `SPA redirects`
  > `to Entra`
  > `user signs in`
  > `with MFA`
  > `code with PKCE`
  > `access token`
  > Simple: There are two app registrations: the API exposes scopes, the client requests them. The API checks issuer, audience, signature, expiry and scope or role.
  > 🎤 **Say it in the interview:** Authorization code with PKCE through MSAL, with the API validating tokens and scopes.
  > ❓ **Likely follow-up:** Scopes and app roles? Scopes are delegated permissions for a user's app; roles can be assigned to users or apps.
What is DefaultAzureCredential and what should you watch? :: It tries several credential sources in order: environment, managed identity, developer tools and others.
  > `var cred = new DefaultAzureCredential();`
  > Simple: Convenient across laptop and cloud, but when it fails the message lists many attempts. In production, many teams use ManagedIdentityCredential directly for predictability. Reuse one instance so tokens are cached.
  > 🎤 **Say it in the interview:** It gives one code path for local and cloud authentication; I make it explicit in production where useful.
  > ❓ **Likely follow-up:** How do you choose a user assigned identity? By giving its client id.
What is workload identity federation? :: An external system signs in with its own token that Azure trusts, so no secret is stored.
  > `GitHub or           Entra trusts   Azure access`
  > _**pipeline token**: issuer and subject · token_
  > Simple: Pipeline secrets expire and leak. Federation removes them. AKS workload identity applies the same idea to pods.
  > 🎤 **Say it in the interview:** Federated credentials replace stored secrets for pipelines and workloads.
  > ❓ **Likely follow-up:** What limits which repository can use it? The subject claim in the federation settings.
What are RBAC, ABAC and PIM? :: RBAC grants roles; ABAC adds conditions; Privileged Identity Management gives high roles only when needed, for a limited time.
  > Simple: Standing Owner access is a big risk. With PIM you activate for a few hours, with approval and an audit trail.
  > 🎤 **Say it in the interview:** Least privilege through roles and conditions, with just in time elevation.
  > ❓ **Likely follow-up:** What is break glass access? An emergency account kept tightly controlled.
How do you rotate secrets without downtime? :: Keep two valid secrets and switch. secret version
  > `create new      apps pick up  verify                     disable old`
  > Simple: Reference Key Vault without pinning a version, refresh cached values and use Event Grid near expiry events to automate. Better still, remove the secret by using managed identity.
  > 🎤 **Say it in the interview:** Overlapping versions with automated refresh, or no secrets at all.
  > ❓ **Likely follow-up:** Which event warns of expiry? SecretNearExpiry.
What is a hub and spoke network? :: A central hub holds shared services; spokes hold workloads.
  > `Hub`
  > `firewall, gateway`
  > _**Spoke: app 1**: Spoke: app 2 · Spoke: dev_
  > Simple: Traffic to the internet and on-premises passes through one controlled place. Peering is not transitive, so routes send spoke traffic through the firewall.
  > 🎤 **Say it in the interview:** Centralised connectivity and security in a hub with isolated spokes.
  > ❓ **Likely follow-up:** What directs traffic to the firewall? User defined routes.
How do you troubleshoot "cannot connect to the database" from :: Compare them side by side:
  > _**DNS resolves?**: port open? · firewall · identity · logs_
  > `and NSG   and rights`
  > Simple: Test name resolution from inside the app environment: a private endpoint should resolve to a private IP. Then check outbound integration, rules and authentication errors. Network Watcher helps.
  > 🎤 **Say it in the interview:** I check DNS, routing, filtering and then authentication, in that order.
  > ❓ **Likely follow-up:** A timeout or login failed: what does each suggest? Network problem versus credentials or permissions.
What is a Web Application Firewall? :: A filter for web attacks on Front Door or Application Gateway.
  > Simple: It uses managed rule sets for injection and scripting attacks, plus custom and rate rules. Start in detection mode to find false positives, then switch to prevention. It does not replace secure code.
  > 🎤 **Say it in the interview:** WAF adds a protective layer at the edge.
  > ❓ **Likely follow-up:** Which rules are widely used? OWASP based managed sets.
How do you secure an Azure API end to end? :: Compare them side by side:
  > _**WAF**: API Management · API on private · data by_
  > `validate token        network   managed identity`
  > Simple: Add rate limits, input validation, object level authorization in code, logging and alerting. Make sure the backend cannot be reached by bypassing the gateway.
  > 🎤 **Say it in the interview:** Layered controls from edge to data.
  > ❓ **Likely follow-up:** How do you stop gateway bypass? Private networking or restricting access to the gateway only.
What are Defender for Cloud and Sentinel? :: Defender for Cloud assesses posture and protects workloads. Sentinel is a SIEM that collects security data and investigates incidents.
  > Simple: Defender tells you what is weak; Sentinel helps you see an attack across sources.
  > 🎤 **Say it in the interview:** Posture management and workload protection versus security event analysis and response.
  > ❓ **Likely follow-up:** What is the secure score? A measure of how many recommendations are met. CHAPTER 20 Advanced: DevOps, monitoring and cost Running a system well is part of the developer's job now.
