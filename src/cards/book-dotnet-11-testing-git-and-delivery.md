# Book · Testing, Git and delivery
track: dotnet
order: 50
tags: book
source: Shan's .NET Book (Books section)

How do you write a unit test with xUnit and Moq? :: Arrange, act, assert.
  > `[Fact]`
  > `public async Task Total_applies_member_discount() {`
  > `var repo = new Mock<ICustomerRepo>();`
  > `repo.Setup(r => r.IsMemberAsync(1)).ReturnsAsync(true);`
  > `var sut = new PriceService(repo.Object);`
  > `var total = await sut.TotalAsync(1, 1000m);`
  > Simple: A good test is fast, independent and named after the behaviour. Test outcomes, not private steps, so refactoring does not break it. NSubstitute is a common alternative to Moq.
  > 🎤 **Say it in the interview:** I arrange inputs and fakes, act once and assert the observable result, using theories for many cases.
  > ❓ **Likely follow-up:** Does high coverage mean good tests? No, assertions and cases matter.
Which Git commands and branching practices should you know? :: git cherry-pick
  > _**Command**: Use_
  > `new branch`
  > **git switch -c feature/x**: replay on latest
  > **git rebase main**: combine histories
  > **git merge**: undo with a new commit
  > **git revert**: move branch pointer
  > **git reset**: copy one commit
  > Simple: Rebase gives a straight history but rewrites commits, so do not rebase shared branches. Use revert on public history. Keep branches short lived and pull requests small.
  > 🎤 **Say it in the interview:** Short feature branches, pull requests with review and checks; revert for shared history.
  > ❓ **Likely follow-up:** Merge or rebase? Rebase my own branch, merge into shared ones.
What does a CI/CD pipeline for .NET look like? :: Compare them side by side:
  > `steps:`
  > `- script: dotnet restore`
  > `- script: dotnet build -c Release --no-restore`
  > `- script: dotnet test -c Release --no-build`
  > `- script: dotnet publish Api -c Release -o $(Build.ArtifactStagingDirectory)`
  > `restore`
  > Simple: Build once and promote the same artefact through environments. Add code analysis and dependency vulnerability checks.
  > 🎤 **Say it in the interview:** Continuous integration builds and tests each change; delivery promotes one artefact through environments with approvals.
  > ❓ **Likely follow-up:** Which command lists vulnerable packages? dotnet list package --vulnerable.
Docker and Kubernetes: what should a developer know? :: An image is the package, a container the running copy; Kubernetes runs many and keeps them healthy.
  > `Kubernetes`
  > `Deployment          Service   ConfigMap and Secret            Ingress`
  > _**how many copies**: stable address · settings · entry from outside_
  > Simple: Know how to write a Dockerfile, pass configuration by environment variables, write logs to standard output and expose health checks. Azure Container Apps gives many benefits with less to manage.
  > 🎤 **Say it in the interview:** I containerise the app, externalise configuration and rely on the orchestrator for scaling and restarts.
  > ❓ **Likely follow-up:** Should data be stored inside the container? No, containers are disposable. CHAPTER 22
