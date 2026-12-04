# Containers, Kubernetes, CI/CD and Git
track: azure
order: 30
source: written for senior full-stack and Azure interviews

What is a container? :: A lightweight, isolated process packaged with its app and dependencies, sharing the host OS kernel. Starts in seconds and runs the same everywhere.
Container versus virtual machine? :: A VM virtualises hardware and runs a full guest OS. A container shares the host kernel, so it is smaller and faster but has weaker isolation.
Image versus container? :: An image is a read-only template built from a Dockerfile. A container is a running instance of an image.
What is a multi-stage Dockerfile? :: Build with the SDK image in one stage, then copy only the published output into a small runtime image. Smaller and safer images.
Sample .NET Dockerfile stages? :: `FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build` → restore, publish. `FROM mcr.microsoft.com/dotnet/aspnet:8.0` → `COPY --from=build /app .` → `ENTRYPOINT ["dotnet","Api.dll"]`.
How do you make Docker builds faster? :: Order layers from least to most changing (copy the csproj and restore before copying source), use `.dockerignore` and build caches.
What is Docker Compose? :: A YAML file that runs several containers together (API, database, Redis) with networks and volumes, mainly for local development.
What is a volume? :: Storage that lives outside the container's writable layer, so data survives restarts.
How do you secure container images? :: Small base images (chiseled or distroless), run as non-root, scan images (Defender, Trivy), pin versions and keep secrets out of images.
What is Kubernetes? :: An orchestrator that runs containers across a cluster: scheduling, scaling, self-healing, service discovery and rolling updates.
What is a Pod? :: The smallest deployable unit in Kubernetes: one or more containers sharing network and storage.
Deployment versus ReplicaSet? :: A ReplicaSet keeps N pod copies running. A Deployment manages ReplicaSets to give rolling updates and rollbacks.
What is a Kubernetes Service? :: A stable virtual IP and DNS name that load-balances to matching pods. Types: ClusterIP, NodePort, LoadBalancer.
What is an Ingress? :: Rules that route external HTTP traffic to services by host and path, implemented by an ingress controller (NGINX, Application Gateway for Containers).
ConfigMap versus Secret? :: ConfigMaps hold non-secret settings. Secrets hold sensitive values (base64, ideally encrypted and synced from Key Vault with the CSI driver).
What are liveness and readiness probes? :: Liveness restarts a stuck container. Readiness removes a pod from traffic until it can serve. Map them to ASP.NET Core health checks.
What is the Horizontal Pod Autoscaler? :: Scales pod count from CPU, memory or custom metrics. KEDA adds event-driven scaling, for example by queue length.
What is a namespace in Kubernetes? :: A logical partition of a cluster for teams or environments, with its own quotas and access rules.
What is Helm? :: A package manager for Kubernetes: charts are templated manifests with values per environment.
AKS versus Azure Container Apps versus App Service? :: AKS: full Kubernetes control, more operations work. Container Apps: serverless containers with Dapr and KEDA, no cluster to manage. App Service: simplest PaaS for web apps.
What is Azure Container Registry? :: A private registry for container images, integrated with AKS, Container Apps and managed identity pulls.
What is CI/CD? :: Continuous Integration builds and tests every change. Continuous Delivery keeps the main branch releasable and deploys automatically to environments, with approvals for production.
Azure DevOps pipeline building blocks? :: Pipeline → stages → jobs → steps (tasks or scripts). Use templates for reuse, variable groups for settings and environments with approvals for deployments.
What is a multi-stage YAML pipeline? :: One YAML file with build, test and deploy stages per environment, versioned with the code.
How do you keep secrets in pipelines? :: Variable groups linked to Key Vault, secret variables, service connections with workload identity federation instead of stored passwords.
What is workload identity federation? :: Pipelines (Azure DevOps, GitHub Actions) get Azure tokens through OIDC trust, so no client secret is stored or rotated.
What is Infrastructure as Code? :: Defining infrastructure in versioned files (Bicep, ARM, Terraform) so environments are repeatable and reviewed.
ARM versus Bicep versus Terraform? :: ARM is verbose JSON. Bicep is a cleaner language that compiles to ARM, Azure only. Terraform works across clouds and keeps a state file.
Blue-green versus canary deployment? :: Blue-green switches all traffic between two identical environments (fast rollback). Canary sends a small share of traffic to the new version first, then increases it.
What are App Service deployment slots? :: Staging slots you deploy and warm up, then swap with production with no downtime. Swap back to roll back.
What are feature flags? :: Switches that turn features on per user or environment without redeploying (Azure App Configuration). Separate deploy from release.
GitHub Actions versus Azure Pipelines? :: Both are YAML CI/CD. Actions is tightly integrated with GitHub and has a big marketplace. Azure Pipelines integrates with Boards, Artifacts and has mature release approvals.
Git merge versus rebase? :: Merge keeps history and adds a merge commit. Rebase replays your commits on top of another branch for a linear history. Never rebase shared public branches.
What is a squash merge? :: Combines all commits of a pull request into one on the target branch, keeping main history clean.
What is cherry-pick? :: Applies a specific commit from one branch onto another, for example a hotfix into a release branch.
`git reset` versus `git revert`? :: Reset moves the branch pointer and can rewrite history (local only). Revert adds a new commit that undoes an earlier one, safe for shared branches.
What is `git stash`? :: Saves uncommitted changes on a stack so you can switch branches, then `git stash pop` brings them back.
Trunk-based development versus GitFlow? :: Trunk-based: short-lived branches merged to main often, with feature flags, good for CI/CD. GitFlow: long-lived develop and release branches, suits scheduled releases.
What are branch policies? :: Rules on protected branches: required reviewers, passing build, linked work items and no direct pushes.
How do you resolve a merge conflict? :: Pull the latest target, open the conflicted files, choose or combine the changes, build and test, then commit the resolution.
What is semantic versioning? :: MAJOR.MINOR.PATCH: breaking change, new backwards-compatible feature, bug fix.
