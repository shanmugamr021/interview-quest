# Book · Identity, security and access
track: azure
order: 47
tags: book
source: Shan's Azure Book (Books section)

What is Microsoft Entra ID? How is it different from on-premises :: Entra ID (formerly Azure Active Directory) is Microsoft's cloud identity service.
  > _**Entra ID**: Active Directory_
  > **cloud, web protocols**: on-premises domain
  > **OAuth, OpenID Connect, SAML**: Kerberos, LDAP
  > **users, apps, SSO**: computers, group policy
  > Simple: It was renamed in 2023, so use the new name and mention the old. Entra Connect synchronises on-premises users to the cloud.
  > 🎤 **Say it in the interview:** Entra ID is cloud identity and access management; AD is the traditional domain directory.
  > ❓ **Likely follow-up:** What is a tenant? An organisation's dedicated Entra directory.
Authentication and authorization: difference :: Authentication proves identity; authorization decides permissions.
  > Simple: At the office, your ID card proves who you are; the doors it opens are your authorization. In HTTP, 401 means "authenticate", 403 means "not allowed".
  > 🎤 **Say it in the interview:** Authentication is who you are; authorization is what you can access.
  > ❓ **Likely follow-up:** Which comes first? Authentication.
What is multi factor authentication? :: Asking for two or more different proofs: something you know, have or are.
  > Simple: A stolen password alone is no longer enough. Authenticator apps and passkeys are stronger than SMS codes. Conditional Access can demand MFA based on risk, location or device.
  > 🎤 **Say it in the interview:** MFA adds a second factor to protect against stolen credentials.
  > ❓ **Likely follow-up:** Why are passkeys resistant to phishing? The key only works with the genuine site.
What is Azure Key Vault? :: A secure store for secrets, keys and certificates.
  > `var kv = new SecretClient(new Uri(vaultUrl), new DefaultAzureCredential());`
  > `KeyVaultSecret s = await kv.GetSecretAsync("PaymentApiKey");`
  > Simple: Instead of passwords in configuration files, the app asks the vault at run time using its identity. You get access control, audit logs, versions and rotation. Enable soft delete and purge protection, and cache values rather than calling on every request.
  > 🎤 **Say it in the interview:** Key Vault centralises secrets with access control, auditing and rotation.
  > ❓ **Likely follow-up:** How does the app authenticate to the vault? With a managed identity.
What is a service principal? :: An identity for an application or automation tool.
  > Simple: A pipeline needs to sign in too, but it is not a person. You give it only the permissions required. It uses a secret, certificate or federated credential; secrets expire and can leak, so prefer federation.
  > 🎤 **Say it in the interview:** A service principal is an application's identity in a tenant, used for automated access.
  > ❓ **Likely follow-up:** App registration and service principal? The registration is the definition; the principal is its instance in a tenant.
What is a managed identity? :: An identity that Azure creates and manages for a resource, with no secrets for you to store.
  > _**Type**: Tied to_
  > **system assigned**: one resource, deleted with it
  > **user assigned**: standalone, shareable
  > `app asks Azure  Entra issues                      app calls`
  > `for token                                  SQL, Storage,`
  > `Key Vault`
  > Simple: It is like a staff badge issued automatically to the machine. Nothing to rotate, nothing to leak. You still must grant it a role on the target.
  > 🎤 **Say it in the interview:** Managed identity lets Azure resources authenticate to other services without credentials.
  > ❓ **Likely follow-up:** Does it work from your laptop? No; DefaultAzureCredential uses your developer sign in locally.
How do you connect services without credentials? :: Managed identity plus role assignment plus an SDK that uses token credentials.
  > `az webapp identity assign -g rg -n shop-api`
  > `az role assignment create --assignee <principalId> --role "Storage Blob Data Reader" --scope <storageId>`
  > Simple: Note the difference between management roles (managing the storage account) and data roles (reading blobs). A common mistake is granting Contributor and still getting 403 on data.
  > 🎤 **Say it in the interview:** Enable managed identity, grant a least privilege data role and use DefaultAzureCredential.
  > ❓ **Likely follow-up:** Why might access fail right after assignment? Role changes take a little time to apply.
What is API Management and when do you use it? :: A gateway in front of your APIs, with publishing, security and analytics.
  > `clients   API Management   backend APIs`
  > `auth, limits,`
  > `cache, transform`
  > Simple: Policies can check tokens, limit calls, rewrite requests and hide backend addresses. A developer portal lets consumers discover APIs and get keys. It is worth it when many consumers or APIs need common rules, and unnecessary cost for one internal service.
  > 🎤 **Say it in the interview:** APIM is a managed API gateway for security, throttling, versioning and developer access.
  > ❓ **Likely follow-up:** Show a policy example. rate-limit-by-key or validate-jwt. CHAPTER 9 DevOps, CI/CD and infrastructure as code DevOps is developers and operations working as one team, with automation, so changes reach users quickly and safely.
