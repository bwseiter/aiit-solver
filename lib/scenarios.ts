export interface Scenario {
  id: string;
  title: string;
  icon: string;
  description: string;
  prompt: string;
}

export const SCENARIOS: Scenario[] = [
  {
    id: "cicd",
    title: "CI/CD Pipeline",
    icon: "GitBranch",
    description: "Modernize your delivery pipeline",
    prompt: `Walk me through a production-grade CI/CD pipeline for a microservices application.
Start with how we'd traditionally build this using Jenkins, SonarQube, Artifactory, and ArgoCD.
Then show me exactly where Claude/AI changes the game — and where it doesn't.
Include an architecture diagram comparing the traditional vs AI-augmented pipeline.`,
  },
  {
    id: "zerotrust",
    title: "Zero Trust Security",
    icon: "Shield",
    description: "Zero trust network architecture",
    prompt: `Design a Zero Trust Network Architecture (ZTNA) for an enterprise with 5,000 employees, hybrid cloud (AWS + on-prem), and a mix of managed and BYOD devices.
Give me the traditional approach first — BeyondCorp model, Zscaler, Okta, PAM, microsegmentation.
Then show me where AI/Claude fits into threat detection, policy enforcement, and identity verification.
What stays hardened traditional? Include a network architecture diagram.`,
  },
  {
    id: "iac",
    title: "Infrastructure as Code",
    icon: "Server",
    description: "AI-assisted infrastructure provisioning",
    prompt: `Show me how AI changes Infrastructure as Code workflows.
Start with the traditional Terraform + Terragrunt + Atlantis pattern with GitOps.
Then walk me through how Claude can generate, review, and validate IaC — including drift detection, cost estimation, and compliance checking against CIS Benchmarks.
Where do I still need a human? Include a diagram of the full IaC lifecycle.`,
  },
  {
    id: "incident",
    title: "Incident Response & AIOps",
    icon: "AlertTriangle",
    description: "Faster MTTR with AI-augmented ops",
    prompt: `Take me through an enterprise incident response workflow — P1 outage scenario.
Traditional approach: PagerDuty, Splunk SIEM, runbooks, war room, RCA process.
Show me where Claude fits into AIOps — alert correlation, log analysis, runbook automation, and post-incident report generation.
What's the realistic MTTR improvement and what are the risks? Include a sequence diagram of the incident lifecycle.`,
  },
  {
    id: "devsecops",
    title: "DevSecOps & Shift-Left",
    icon: "Lock",
    description: "Security embedded in the SDLC",
    prompt: `Design a shift-left security program for an enterprise engineering org of 200 developers.
Traditional toolchain: Checkmarx, Snyk, OWASP ZAP, Vault, penetration testing cadence.
Show me where Claude augments security reviews, vulnerability triage, remediation guidance, and threat modeling.
How do we maintain SOC 2 and ISO 27001 compliance in an AI-augmented SDLC? Include a DevSecOps pipeline diagram.`,
  },
  {
    id: "sdlc",
    title: "SDLC Acceleration",
    icon: "Zap",
    description: "AI across the full software lifecycle",
    prompt: `Map out how Claude accelerates the full Software Development Lifecycle — from requirements through deployment and support.
Don't just say "AI writes code." Give me the specifics: requirements analysis, architecture review, code generation with guardrails, test generation, documentation, code review, and runbook creation.
How do we measure the impact using DORA metrics? What governance controls do we need? Include an SDLC flow diagram showing AI touchpoints.`,
  },
];
