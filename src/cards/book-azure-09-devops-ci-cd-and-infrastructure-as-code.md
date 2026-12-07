# Book · DevOps, CI/CD and infrastructure as code
track: azure
order: 48
tags: book
source: Shan's Azure Book (Books section)

What are DevOps and Azure DevOps? :: DevOps is a culture and set of practices. Azure DevOps is Microsoft's toolset supporting it.
  > Simple: Buying a tool does not make a team DevOps. The aim is small frequent changes, automated checks, shared ownership and feedback from production. GitHub offers a similar set with GitHub Actions.
  > 🎤 **Say it in the interview:** DevOps is the practice; Azure DevOps is a product with boards, repositories, pipelines, tests and packages.
  > ❓ **Likely follow-up:** How do you measure it? Deployment frequency, lead time, change failure rate and time to restore.
What is a CI/CD pipeline? :: Continuous integration builds and tests every change. Continuous delivery or deployment releases it automatically.
  > `push`
  > `build`
  > `test`
  > `scan`
  > `artifact`
  > `deploy dev`
  > Simple: Delivery means always ready to release, with a person approving; deployment means releasing automatically. Describe your own pipeline stages in the interview and what stops a bad change.
  > 🎤 **Say it in the interview:** CI catches problems early; CD makes releases repeatable and low risk.
  > ❓ **Likely follow-up:** What is a build artifact? The packaged output that is deployed.
What are the components of Azure DevOps? :: Compare them side by side:
  > _**Service**: Purpose_
  > **Boards**: plan and track work
  > **Repos**: Git repositories
  > **Pipelines**: build and release
  > **Test Plans**: manual and exploratory testing
  > **Artifacts**: package feeds
  > Simple: They connect: a work item links to a branch, pull request, build and release, giving traceability.
  > 🎤 **Say it in the interview:** Boards, Repos, Pipelines, Test Plans and Artifacts.
  > ❓ **Likely follow-up:** Can you use only Pipelines with GitHub code? Yes.
How are Boards and Repos used? :: Work items describe what to do; branches and pull requests carry the change.
  > `user story`
  > `branch`
  > `commits`
  > `pull request`
  > `review`
  > `merge`
  > Simple: Branch policies require review and a passing build before merging to the main branch. Referencing the work item in commits links them.
  > 🎤 **Say it in the interview:** Boards track work and Repos hold code, linked through pull requests and policies.
  > ❓ **Likely follow-up:** What is a good pull request? Small, focused and described.
What are Azure Pipelines? Show a simple one :: Automation written as YAML or in a classic editor.
  > `trigger: [ main ]`
  > `pool: { vmImage: ubuntu-latest }`
  > `stages:`
  > `- stage: Build`
  > `jobs:`
  > `- job: build`
  > Simple: Stages contain jobs, jobs contain steps. An agent is the machine that runs a job. A service connection holds the permission to reach Azure; approvals are set on the environment.
  > 🎤 **Say it in the interview:** Pipelines define stages, jobs and steps to build, test and deploy, with approvals and service connections.
  > ❓ **Likely follow-up:** Hosted or self hosted agent? Hosted is maintained for you; self hosted can reach private networks.
What are Test Plans and Artifacts? :: Test Plans manages test cases and runs. Artifacts hosts NuGet, npm and other packages.
  > Simple: A private feed lets teams share internal libraries with versions, instead of copying DLLs around.
  > 🎤 **Say it in the interview:** Test Plans for structured testing; Artifacts for package management.
  > ❓ **Likely follow-up:** Why version packages? So consumers upgrade deliberately.
What is Infrastructure as Code? :: Describing infrastructure in files that tools apply.
  > `param location string = resourceGroup().location`
  > `resource plan 'Microsoft.Web/serverfarms@2023-12-01' = {`
  > `name: 'plan-shop'`
  > `location: location`
  > `sku: { name: 'B1' }`
  > `}`
  > _**write file**: review · preview · deploy · same result_
  > Simple: It is a written recipe instead of cooking from memory. Declarative means you state the end result and the tool works out the steps. Applying twice does not create duplicates (idempotent).
  > 🎤 **Say it in the interview:** IaC manages resources through version controlled definitions such as Bicep, ARM or Terraform.
  > ❓ **Likely follow-up:** Bicep or ARM JSON? Bicep is shorter and compiles to ARM.
What are the benefits of IaC? When might you not use it? :: Benefits: repeatable environments, review, history, disaster recovery. Skip it only for throwaway experiments.
  > Simple: The main risk is drift: someone changes a setting in the portal and the file no longer matches reality. Limit manual changes and check with previews.
  > 🎤 **Say it in the interview:** Consistency, auditability and speed; for quick experiments the portal is fine.
  > ❓ **Likely follow-up:** How does Terraform know what exists? Through its state file, which must be stored securely. CHAPTER 10
