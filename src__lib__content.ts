/* ==========================================================================
   ABHYNEXX TECH — canonical content catalog.
   Marketing copy, service definitions, product catalogue and policy content
   live here so pages stay data-driven and consistent.
   ========================================================================== */

export type Service = {
  slug: string;
  name: string;
  icon: string;
  flagship?: boolean;
  tagline: string;
  summary: string;
  features: string[];
  benefits: string[];
  stack: string[];
  workflow: string[];
  faqs?: { q: string; a: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: "ai-solutions",
    name: "AI Solutions",
    icon: "BrainCircuit",
    flagship: true,
    tagline: "Applied intelligence wired into real business workflows.",
    summary:
      "ABHYNEXX AI Solutions moves prototypes into production: retrieval-augmented reasoning over your own data, model routing across providers, evaluation harnesses, guardrails and cost telemetry — engineered as software, not as a demo.",
    features: [
      "RAG pipelines with chunking, embeddings and hybrid semantic + keyword retrieval",
      "Multi-model routing with per-task fallback, latency and cost budgets",
      "Evaluation harness with golden datasets, regression scoring and drift alerts",
      "Guardrails: PII redaction, prompt-injection screening, output schema validation",
      "Tool and function calling into your ERP, CRM and ticketing systems",
      "Token, latency and spend telemetry per team, agent and workflow",
    ],
    benefits: [
      "Answers grounded in your own governed data instead of model guesswork",
      "Predictable unit economics — every request is metered and attributed",
      "Failures degrade gracefully to a cheaper model or a deterministic path",
      "Audit-ready traces for every model decision that reaches a customer",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL + pgvector", "Redis", "OpenAI / Anthropic / open-weights", "LangGraph-style orchestration"],
    workflow: ["Data and retrieval audit", "Prototype against a golden set", "Harden, evaluate and red-team", "Deploy with monitoring and rollback"],
  },
  {
    slug: "software-development",
    name: "Custom Software Development",
    icon: "Code2",
    flagship: true,
    tagline: "Bespoke systems built to survive a decade of change.",
    summary:
      "From domain modelling to deployment: modular-monolith backends, typed APIs, background workers and test coverage on every critical path — delivered by an architect-led squad.",
    features: [
      "Domain modelling and bounded-context design before a line of UI code",
      "Versioned REST APIs with contract tests and generated client SDKs",
      "Background job queues for long-running and scheduled work",
      "Observability: structured logs, metrics, traces and error budgets",
      "Migration strategy with zero-downtime cutovers",
      "Handover with architecture decision records and runbooks",
    ],
    benefits: [
      "Software that matches the way your business actually operates",
      "No lock-in: source, infrastructure and documentation are yours",
      "Change becomes cheap because boundaries are explicit",
      "Delivery risk is visible weekly, not at the end",
    ],
    stack: ["TypeScript", "React", "Next.js", "Python", "FastAPI", "PostgreSQL", "Redis", "Docker"],
    workflow: ["Discovery and architecture", "Iterative build in 2-week slices", "Hardening, load and security testing", "Release, observe, iterate"],
  },
  {
    slug: "web-development",
    name: "Web Development",
    icon: "Globe",
    flagship: true,
    tagline: "Fast, accessible, search-ready web platforms.",
    summary:
      "Marketing sites, portals and complex web applications built on a strict performance budget, WCAG 2.2 AA accessibility and technical SEO that ranks.",
    features: [
      "Server-rendered Next.js with code splitting and edge caching",
      "Design system with tokens, themes and documented components",
      "Core Web Vitals budgets enforced in CI",
      "Technical SEO: schema markup, canonical URLs, sitemaps, OG images",
      "Accessible interaction patterns, keyboard paths and reduced-motion support",
      "CMS-backed content with editorial preview and scheduled publishing",
    ],
    benefits: [
      "Pages that load in under two seconds on mid-range mobile networks",
      "Higher conversion from faster, clearer, more trustworthy interfaces",
      "Organic growth from clean indexable structure",
      "Editors publish without engineering involvement",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel / cloud hosting"],
    workflow: ["Information architecture", "Design system and prototypes", "Build with performance budgets", "Audit, launch, measure"],
  },
  {
    slug: "app-development",
    name: "Mobile App Development",
    icon: "Smartphone",
    flagship: true,
    tagline: "Android and iOS applications with one product brain.",
    summary:
      "Native-quality mobile experiences with shared business logic, offline resilience, secure storage and release pipelines for both stores.",
    features: [
      "Cross-platform delivery with platform-specific polish",
      "Offline-first data layer with conflict-safe synchronisation",
      "Biometric auth, encrypted keychain storage and certificate pinning",
      "Push notifications, deep links and in-app updates",
      "Crash analytics, session replay and staged rollouts",
      "Automated store submission and release train",
    ],
    benefits: [
      "One roadmap, both stores, half the maintenance cost",
      "Users get a fast app on the devices they already own",
      "Security review covers the full transport and storage path",
      "Releases stop being a monthly fire drill",
    ],
    stack: ["React Native", "Expo", "TypeScript", "SQLite", "Firebase / APNs", "Fastlane"],
    workflow: ["Product and platform scoping", "Design system for mobile", "Build, test on device farm", "Store submission and monitoring"],
  },
  {
    slug: "enterprise-solutions",
    name: "Enterprise Solutions",
    icon: "Building2",
    flagship: true,
    tagline: "Systems of record for organisations that cannot go down.",
    summary:
      "ERP, CRM and internal platforms with RBAC, tenant isolation, audit trails, approval chains and integration into the finance and identity systems you already run.",
    features: [
      "Role and permission modelling with least-privilege defaults",
      "Multi-tenant isolation enforced at the data layer",
      "Approval workflows with delegation and escalation",
      "SSO/SAML, SCIM provisioning and session policy",
      "Full audit trail on reads and writes of sensitive entities",
      "Integration adapters for finance, HR and identity systems",
    ],
    benefits: [
      "One source of truth across finance, sales, delivery and people",
      "Compliance evidence produced automatically, not assembled by hand",
      "Onboarding a new business unit becomes configuration, not a project",
      "Operational risk drops because every action is attributable",
    ],
    stack: ["PostgreSQL", "FastAPI", "React", "Redis", "Docker", "Terraform"],
    workflow: ["Process and control mapping", "Data model and permission design", "Phased rollout by module", "Stabilise, train, extend"],
  },
  {
    slug: "cloud-solutions",
    name: "Cloud & DevOps",
    icon: "Cloud",
    flagship: true,
    tagline: "Infrastructure as a product: repeatable, observable, recoverable.",
    summary:
      "Containerised deployments, infrastructure as code, CI/CD, autoscaling, backups and on-call readiness — with cost visible per environment.",
    features: [
      "Dockerised services with reproducible builds",
      "Infrastructure as code and environment parity",
      "CI/CD with gates: tests, type checks, security scan, canary release",
      "Blue/green and rolling deploys with instant rollback",
      "Centralised logging, metrics, alerting and SLO dashboards",
      "Automated encrypted backups with tested restore procedures",
    ],
    benefits: [
      "Deploys become routine instead of events",
      "Recovery time measured in minutes, not days",
      "Cloud spend is attributed and forecast, not surprised",
      "Security patches land the same day they ship",
    ],
    stack: ["Docker", "GitHub Actions", "Terraform", "PostgreSQL", "Redis", "Prometheus + Grafana"],
    workflow: ["Baseline and cost audit", "Containerise and codify infrastructure", "Pipeline, observability, alerts", "SLO review and continuous tuning"],
  },
  {
    slug: "website-engineering",
    name: "Website Engineering",
    icon: "Monitor",
    tagline: "High-craft websites engineered for speed and conversion.",
    summary: "Brochure sites, campaign microsites and content platforms with a strict performance budget and an editorial workflow your team can run.",
    features: ["Component-driven page building", "Image pipeline with modern formats", "A/B ready experiment hooks", "Accessibility conformance report", "Analytics and conversion tracking", "Content migration with redirect maps"],
    benefits: ["Sub-second first contentful paint", "Campaigns ship without engineering", "No accessibility or SEO debt on launch day"],
    stack: ["Next.js", "Tailwind CSS", "MDX", "Cloudflare / CDN"],
    workflow: ["Content and structure audit", "Design system extension", "Build and migrate", "Launch and measure"],
  },
  {
    slug: "e-commerce-platforms",
    name: "E-commerce Platforms",
    icon: "ShoppingCart",
    tagline: "Composable commerce built around your catalogue and margins.",
    summary: "Storefronts, checkout, inventory sync, tax and payment flows engineered for catalogues that outgrow off-the-shelf themes.",
    features: ["Headless catalogue and search", "Cart, checkout and payment orchestration", "GST-aware invoicing and tax rules", "Inventory sync across warehouses", "Order lifecycle and refund workflows", "Merchandising and promotion engine"],
    benefits: ["Checkout friction removed where revenue leaks", "Catalogue changes no longer require a redesign", "Finance and operations read the same order data"],
    stack: ["Next.js", "PostgreSQL", "Redis", "Stripe / Razorpay", "Elasticsearch"],
    workflow: ["Catalogue and order modelling", "Storefront build", "Payment and tax integration", "Load test and launch"],
  },
  {
    slug: "android-applications",
    name: "Android Applications",
    icon: "TabletSmartphone",
    tagline: "Android apps that respect the platform and your users.",
    summary: "Kotlin-first Android delivery with modern architecture, adaptive layouts, background work and Play Store release automation.",
    features: ["Jetpack Compose UI", "Strict mode, baseline profiles, R8", "WorkManager background jobs", "Play Integrity and biometric auth", "Dynamic delivery for large features", "Staged rollout with crash gates"],
    benefits: ["Smooth on low-end devices, not just flagships", "Store approvals without last-minute surprises", "Battery and network use kept under control"],
    stack: ["Kotlin", "Jetpack Compose", "Hilt", "Room", "Gradle", "Firebase"],
    workflow: ["Device and OS matrix planning", "Compose design system", "Build and instrument", "Beta, then staged rollout"],
  },
  {
    slug: "ios-applications",
    name: "iOS Applications",
    icon: "Apple",
    tagline: "Apple-native quality from first launch to review.",
    summary: "SwiftUI applications with secure keychain storage, sensible permissions, Dynamic Type support and TestFlight-driven release cadence.",
    features: ["SwiftUI with adaptive layouts", "Keychain and Secure Enclave usage", "Background refresh and live activities", "App Store review readiness checklist", "Xcode cloud or Fastlane pipelines", "Accessibility audit for VoiceOver"],
    benefits: ["Passes review the first time, more often", "Feels native because it is", "Privacy nutrition labels stay accurate"],
    stack: ["Swift", "SwiftUI", "Combine", "Core Data", "TestFlight", "Fastlane"],
    workflow: ["Platform conventions review", "SwiftUI component build", "Integrate and harden", "TestFlight, then submission"],
  },
  {
    slug: "custom-software",
    name: "Custom Software",
    icon: "Wrench",
    tagline: "The internal tool your spreadsheets grew into.",
    summary: "Purpose-built applications for operations that no packaged product fits — engineered with the same rigour as customer-facing software.",
    features: ["Workflow and rules engine", "Role-scoped interfaces per persona", "Import/export and legacy data bridging", "Audit logging on sensitive actions", "Reporting and scheduled exports", "Support runbook and SLA"],
    benefits: ["Removes the manual work nobody has time to document", "Process knowledge is captured in the system, not in people", "Scales past the spreadsheet breaking point"],
    stack: ["React", "FastAPI", "PostgreSQL", "Redis", "Docker"],
    workflow: ["Shadow the current process", "Model rules and exceptions", "Build in slices with real users", "Cut over and retire the spreadsheet"],
  },
  {
    slug: "ai-ml",
    name: "AI & Machine Learning",
    icon: "Cpu",
    tagline: "Models trained, evaluated and owned by your team.",
    summary: "Forecasting, classification, recommendation and vision systems with documented datasets, offline evaluation and monitoring for drift.",
    features: ["Dataset curation and labelling pipelines", "Baseline → production model progression", "Offline metrics that match business cost", "Drift detection and retraining triggers", "Feature store and inference API", "Model cards and reproducible training runs"],
    benefits: ["Models that are measured, not admired", "Retraining happens before quality degrades", "Inference cost stays inside budget"],
    stack: ["Python", "scikit-learn", "PyTorch", "MLflow", "FastAPI", "PostgreSQL"],
    workflow: ["Problem framing and success metric", "Baseline and feature work", "Train, evaluate, challenge", "Deploy with monitoring"],
  },
  {
    slug: "generative-ai",
    name: "Generative AI",
    icon: "Sparkles",
    tagline: "Generation with grounding, citations and control.",
    summary: "Document generation, summarisation, translation and creative assistance grounded in your corpus with citation trails and review gates.",
    features: ["Grounded generation with source citations", "Structured output with schema validation", "Human review gates for external content", "Tone, brand and terminology controls", "Batch and streaming interfaces", "Cost and quality evaluation per use case"],
    benefits: ["Drafts that are grounded in your own material", "Brand voice stays consistent at volume", "Nothing customer-facing ships without a review path"],
    stack: ["FastAPI", "LLM APIs", "pgvector", "Redis", "React"],
    workflow: ["Use-case triage by risk", "Grounding and retrieval build", "Evaluation against golden outputs", "Pilot with review gates"],
  },
  {
    slug: "ai-agents",
    name: "AI Agents",
    icon: "Bot",
    tagline: "Agents with jobs, tools, memory and a supervisor.",
    summary: "Role-scoped agents that plan, call tools and hand work to each other — with approval checkpoints, execution traces and failure recovery.",
    features: ["Planner/executor split with explicit task graphs", "Typed tool calling into your systems", "Short-term and long-term memory stores", "Human approval checkpoints before side effects", "Execution traces with replay and retry", "Per-agent success, latency and cost analytics"],
    benefits: ["Automation that can explain what it did", "Side effects stay behind a human door", "Agents improve because runs are measured"],
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "Vector store", "LLM APIs"],
    workflow: ["Task decomposition and tool inventory", "Build single agent + tools", "Add orchestration and approvals", "Observe, tune, expand scope"],
  },
  {
    slug: "chatbot-development",
    name: "Chatbot Development",
    icon: "MessagesSquare",
    tagline: "Support conversations that resolve instead of deflect.",
    summary: "Grounded assistants for web, WhatsApp and email with escalation paths, intent analytics and knowledge-base governance.",
    features: ["Grounded answers from approved content", "Seamless handoff to a human with full context", "WhatsApp, web widget and email channels", "Intent and containment analytics", "Confidence thresholds with safe fallbacks", "Conversation export and QA sampling"],
    benefits: ["Deflection without damaging trust", "Agents inherit the whole conversation on handover", "Knowledge gaps become visible weekly"],
    stack: ["Next.js", "FastAPI", "Redis", "WhatsApp Business API", "PostgreSQL"],
    workflow: ["Conversation and intent mining", "Knowledge base preparation", "Build and tune thresholds", "Pilot with sampling QA"],
  },
  {
    slug: "business-process-automation",
    name: "Business Process Automation",
    icon: "Workflow",
    tagline: "Repetitive work removed from human hands, safely.",
    summary: "Trigger → condition → action workflows across email, WhatsApp, CRM, invoicing and notifications with retries, dead-letter handling and audit logs.",
    features: ["Visual builder with triggers, conditions and AI nodes", "Email, WhatsApp, CRM and invoice automation", "Approval nodes with SLA escalation", "Retry, backoff and dead-letter recovery", "Full execution history with payload inspection", "Throughput and failure analytics"],
    benefits: ["Hours per week returned to skilled staff", "Failures are visible and replayable", "Process changes ship as configuration"],
    stack: ["FastAPI", "Redis queues", "PostgreSQL", "Webhooks", "React Flow-style canvas"],
    workflow: ["Process mining and prioritisation", "Map the exception paths", "Build with retries and approvals", "Run in parallel, then cut over"],
  },
  {
    slug: "erp-development",
    name: "ERP Development",
    icon: "Boxes",
    tagline: "Finance, inventory, billing, HR and operations in one spine.",
    summary: "Modular ERP: general ledger views, stock and warehouses, GST invoicing, employee records, approvals and operational analytics.",
    features: ["Finance: revenue, expenses, P&L, cash flow, tax config", "Inventory: catalogue, stock, warehouses, purchase orders", "Billing: quotations, GST invoices, PDF, payment tracking", "HRMS: records, attendance, leave, recruitment", "Operations: approvals, tasks, operational analytics"],
    benefits: ["Close the month without reconciling three systems", "Stockouts and overdue invoices become exceptions, not surprises", "Every module reports on the same definitions"],
    stack: ["PostgreSQL", "FastAPI", "React", "Redis", "PDF generation", "Docker"],
    workflow: ["Chart of accounts and process mapping", "Core finance + inventory first", "Billing, HRMS, operations", "Data migration and training"],
  },
  {
    slug: "crm-development",
    name: "CRM Development",
    icon: "Contact",
    tagline: "A pipeline your sales team does not have to be nagged to use.",
    summary: "Lead capture, AI scoring, deal stages, follow-ups, quotations and forecast — with WhatsApp and email captured against the record.",
    features: ["Lead capture from forms, ads and inbound channels", "AI lead scoring on fit and engagement signals", "Pipeline with stage gates and probability", "Follow-up scheduling and reminders", "Quotation and proposal generation", "Forecast and conversion analytics"],
    benefits: ["Forecast grounded in stage discipline", "No lead dies in an inbox", "Sales activity is measurable, not anecdotal"],
    stack: ["PostgreSQL", "FastAPI", "React", "Redis", "Email + WhatsApp APIs"],
    workflow: ["Pipeline and stage definition", "Data import and dedupe", "Build scoring and automation", "Adoption coaching and tuning"],
  },
  {
    slug: "api-development",
    name: "API Development",
    icon: "Plug",
    tagline: "Contract-first APIs with keys, quotas and docs.",
    summary: "Versioned REST APIs with OpenAPI contracts, generated SDKs, rate limiting, webhook delivery and a developer playground.",
    features: ["OpenAPI 3 contract with generated clients", "Versioning and deprecation policy", "API keys, scopes and per-key rate limits", "Signed webhooks with retry and replay", "Request validation with typed error codes", "Playground and integration guides"],
    benefits: ["Partners integrate in days, not quarters", "Breaking changes become a decision, not an incident", "Usage and abuse are visible per consumer"],
    stack: ["FastAPI", "Pydantic", "OpenAPI", "PostgreSQL", "Redis", "Docker"],
    workflow: ["Contract and resource design", "Implement with validation and auth", "Quotas, keys, webhooks", "Docs, playground, version 1.0"],
  },
  {
    slug: "database-engineering",
    name: "Database Engineering",
    icon: "Database",
    tagline: "Schemas, indexes and queries that hold under load.",
    summary: "Normalised data models, migration discipline, partitioning, read replicas and query tuning backed by continuous performance profiling.",
    features: ["Normalised schema with enforced constraints", "Versioned migrations and rollback plans", "Index strategy guided by real query plans", "Partitioning and archival for large tables", "Connection pooling and replica routing", "Slow-query budget with regression alerts"],
    benefits: ["Latency stays flat as volume grows", "Migrations stop being feared", "Storage and compute costs stay predictable"],
    stack: ["PostgreSQL", "Redis", "Drizzle ORM", "pgAudit", "pgbouncer"],
    workflow: ["Load and query profile", "Model and constraint review", "Index and query tuning", "Continuous guardrails"],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    icon: "PenTool",
    tagline: "Interfaces designed as systems, not screens.",
    summary: "Research, information architecture, design systems, prototypes and accessibility conformance — delivered as tokens and components engineers can build.",
    features: ["User research and journey mapping", "Information architecture and flows", "Design tokens and component libraries", "Interactive prototypes for validation", "WCAG 2.2 AA conformance review", "Design-to-code handoff with specs"],
    benefits: ["Fewer expensive reversals after build", "Consistency across every surface", "Accessibility handled once, at the system level"],
    stack: ["Figma", "Design tokens", "Storybook", "Tailwind CSS"],
    workflow: ["Research and audit", "Architecture and flows", "System and prototype", "Handoff and QA"],
  },
  {
    slug: "digital-transformation",
    name: "Digital Transformation",
    icon: "Route",
    tagline: "A sequenced programme, not a slide deck.",
    summary: "Assessment, target architecture, pilot, scale — with change management, training and measurable adoption alongside the technology.",
    features: ["Current-state assessment and risk register", "Target architecture and sequencing plan", "Pilot that proves value on a real workflow", "Integration roadmap for legacy systems", "Training and enablement programme", "Adoption and benefit tracking"],
    benefits: ["Investment sequenced by return, not by vendor roadmap", "Legacy risk retired on a schedule", "Adoption measured, so value is provable"],
    stack: ["Architecture review", "Integration patterns", "Cloud migration", "Change management"],
    workflow: ["Assess", "Design target state", "Pilot and prove", "Scale and retire"],
  },
  {
    slug: "education-technology",
    name: "Education Technology",
    icon: "GraduationCap",
    tagline: "Learning systems for institutions and academies.",
    summary: "LMS, assessments, cohorts, proctored exams, content authoring, certification issuance and institution analytics.",
    features: ["Course, cohort and enrolment management", "Authoring with SCORM/xAPI support", "Quizzes, assignments and proctoring hooks", "Progress analytics for learners and faculty", "Certificate generation and verification", "Parent and admin portals"],
    benefits: ["Faculty spend time teaching, not administering", "Learner outcomes become visible early", "Certificates are verifiable, not printable claims"],
    stack: ["Next.js", "PostgreSQL", "Redis", "S3-compatible storage", "Video streaming"],
    workflow: ["Institution process mapping", "Core LMS build", "Assessment and certification", "Rollout with faculty training"],
  },
  {
    slug: "business-management-systems",
    name: "Business Management Systems",
    icon: "LayoutDashboard",
    tagline: "The operating system for a growing company.",
    summary: "Unified management layer covering projects, people, finance, clients and reporting for organisations outgrowing disconnected tools.",
    features: ["Unified client, project and finance records", "Approval and delegation rules", "Role-scoped dashboards per persona", "Operational and financial reporting", "Document and contract repository", "Notification and reminder engine"],
    benefits: ["One login for the whole operation", "Reporting without spreadsheet archaeology", "New hires ramp faster on a coherent system"],
    stack: ["Next.js", "PostgreSQL", "FastAPI", "Redis", "Docker"],
    workflow: ["Tool and process inventory", "Unified data model", "Build in adoption order", "Retire redundant tools"],
  },
  {
    slug: "data-analytics",
    name: "Data Analytics",
    icon: "BarChart3",
    tagline: "Warehouse to decision, with definitions everyone shares.",
    summary: "Pipelines, a governed semantic layer, dashboards and forecasting — with metric definitions agreed before anything is charted.",
    features: ["Ingestion and transformation pipelines", "Governed metric definitions and ownership", "Interactive dashboards with drill-down", "Cohort, funnel and retention analysis", "Forecasting with confidence intervals", "Scheduled reports as PDF and CSV"],
    benefits: ["One number, one definition, everywhere", "Decisions argued from the same table", "Forecasts replaced with measured error"],
    stack: ["PostgreSQL", "dbt-style transforms", "Redis", "Recharts", "Python"],
    workflow: ["Metric definition workshop", "Pipeline and model build", "Dashboard delivery", "Governance and review cadence"],
  },
  {
    slug: "technical-consulting",
    name: "Technical Consulting",
    icon: "Compass",
    tagline: "Architecture reviews that end in decisions.",
    summary: "Independent assessment of architecture, security, cost and delivery practice — delivered as a decision record with an ordered plan.",
    features: ["Architecture and codebase review", "Security and threat modelling review", "Cloud cost and performance audit", "Delivery process and quality audit", "Vendor and build-vs-buy evaluation", "Prioritised remediation roadmap"],
    benefits: ["Unbiased input before a costly commitment", "Findings ranked by risk and effort", "Your team keeps the working methods"],
    stack: ["Architecture review", "Threat modelling", "FinOps", "Engineering metrics"],
    workflow: ["Scope and evidence gathering", "Analysis against benchmarks", "Findings and options workshop", "Written plan with owners"],
  },
];

export const SERVICE_MAP = new Map(SERVICES.map((s) => [s.slug, s]));

/* ------------------------------- PRODUCTS -------------------------------- */

export type Product = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  status: "Live" | "Beta" | "Private beta";
  features: string[];
};

export const PRODUCTS: Product[] = [
  { slug: "abhynexx-ai", name: "ABHYNEXX AI", category: "Intelligence workspace", status: "Live", summary: "Conversational workspace with model switching, file understanding, memory and export — grounded in your organisation's knowledge.", features: ["Multi-model chat with streaming", "PDF, CSV and image understanding", "Conversation history and export", "Semantic search over your corpus", "Usage metering per seat", "Citations on grounded answers"] },
  { slug: "agent-orchestrator", name: "Agent Orchestrator", category: "Autonomous agents", status: "Live", summary: "Twelve specialised agents that plan, call tools and collaborate under human approval checkpoints.", features: ["Agent-to-agent handoffs", "Task planning and execution traces", "Tool and function calling", "Approval gates before side effects", "Failure recovery and replay", "Per-agent performance analytics"] },
  { slug: "automation-studio", name: "Automation Studio", category: "Visual automation", status: "Live", summary: "Drag-and-drop workflow builder for triggers, conditions, AI steps, APIs and scheduled jobs.", features: ["Node canvas with triggers and conditions", "Email, WhatsApp and CRM actions", "Scheduled and webhook execution", "Execution history with payloads", "Retry and dead-letter recovery", "Workflow analytics"] },
  { slug: "anex-erp", name: "ANEX ERP", category: "Enterprise resource planning", status: "Live", summary: "Finance, inventory, billing, HRMS and operations modules on one data spine.", features: ["P&L, cash flow and tax configuration", "Stock, warehouses and purchase orders", "GST invoices and payment tracking", "Employee records, attendance, leave", "Approvals and operational analytics"] },
  { slug: "anex-crm", name: "ANEX CRM", category: "Sales intelligence", status: "Live", summary: "Lead scoring, pipeline, follow-ups, quotations and forecast with omnichannel history.", features: ["AI lead scoring", "Pipeline and deal tracking", "Quotation and proposal generation", "Email and WhatsApp capture", "Forecast and conversion analytics"] },
  { slug: "pulse-pm", name: "Pulse PM", category: "Project management", status: "Live", summary: "Kanban, calendar, timeline, budgets and time tracking with client-facing milestones.", features: ["Kanban and timeline views", "Budgets, milestones, deadlines", "Comments and file management", "Time tracking and progress analytics"] },
  { slug: "edvance", name: "Edvance", category: "Education management", status: "Beta", summary: "Cohorts, assessments, analytics and verifiable certification for academies.", features: ["Course and cohort management", "Assessments and assignments", "Learner and faculty analytics", "Certificate issuance and verification"] },
  { slug: "stockline", name: "Stockline", category: "Inventory", status: "Live", summary: "Multi-warehouse stock, reorder intelligence and supplier performance.", features: ["Multi-warehouse stock ledger", "Reorder and stockout alerts", "Supplier and purchase orders", "Valuation and movement reports"] },
  { slug: "billow", name: "Billow", category: "Billing", status: "Live", summary: "Quotations, GST invoices, PDF documents, payment links and outstanding ageing.", features: ["Quotation to invoice conversion", "GST-aware invoice generation", "PDF document templates", "Ageing and collection reports"] },
];

/* -------------------------------- INDUSTRIES ------------------------------- */

export const INDUSTRIES = [
  { slug: "fintech", name: "Fintech & Banking", note: "Ledger-grade data integrity, audit trails and regulated reporting pipelines." },
  { slug: "healthcare", name: "Healthcare & Life Sciences", note: "Consent-aware records, appointment flows and privacy-first integrations." },
  { slug: "retail", name: "Retail & E-commerce", note: "Catalogue, checkout, inventory sync and omnichannel order lifecycle." },
  { slug: "manufacturing", name: "Manufacturing", note: "Plant data, inventory, supplier portals and quality workflows." },
  { slug: "logistics", name: "Logistics & Mobility", note: "Fleet tracking, dispatch, proof-of-delivery and client visibility portals." },
  { slug: "education", name: "Education", note: "LMS, assessments, cohorts and verifiable certification." },
  { slug: "realestate", name: "Real Estate", note: "Inventory of units, booking workflows and channel-partner portals." },
  { slug: "hospitality", name: "Hospitality & Travel", note: "Bookings, loyalty, guest messaging and rate operations." },
  { slug: "public", name: "Public Sector & NGOs", note: "Transparent casework, grants tracking and accessible citizen interfaces." },
  { slug: "professional", name: "Professional Services", note: "Engagement billing, resource planning and client collaboration portals." },
];

/* --------------------------------- PRICING -------------------------------- */

export type Plan = {
  slug: string;
  name: string;
  price: string;
  period: string;
  note: string;
  highlight?: boolean;
  features: string[];
  entitlements: Record<string, number | boolean>;
};

export const PLANS: Plan[] = [
  {
    slug: "free",
    name: "Free",
    price: "₹0",
    period: "forever",
    note: "For evaluation and individual exploration.",
    features: ["1 organisation, 2 seats", "500 AI credits / month", "3 workflows", "Community support", "7-day audit history"],
    entitlements: { seats: 2, aiCredits: 500, workflows: 3, auditDays: 7 },
  },
  {
    slug: "starter",
    name: "Starter",
    price: "₹4,999",
    period: "/ month",
    note: "For small teams shipping their first systems.",
    features: ["5 seats included", "5,000 AI credits / month", "25 workflows", "CRM + Projects + Billing", "Email support, 24h first response"],
    entitlements: { seats: 5, aiCredits: 5000, workflows: 25, auditDays: 90 },
  },
  {
    slug: "professional",
    name: "Professional",
    price: "₹19,999",
    period: "/ month",
    note: "For growing companies running operations on the platform.",
    highlight: true,
    features: ["25 seats included", "25,000 AI credits / month", "Unlimited workflows", "ERP + CRM + Automation Studio", "Agent Orchestrator (12 agents)", "Priority support, 4h first response"],
    entitlements: { seats: 25, aiCredits: 25000, workflows: -1, auditDays: 365 },
  },
  {
    slug: "business",
    name: "Business",
    price: "₹64,999",
    period: "/ month",
    note: "For multi-team organisations with integration needs.",
    features: ["100 seats included", "100,000 AI credits / month", "SSO and advanced RBAC", "Custom integrations and webhooks", "Dedicated success engineer"],
    entitlements: { seats: 100, aiCredits: 100000, workflows: -1, auditDays: 730 },
  },
  {
    slug: "enterprise",
    name: "Enterprise",
    price: "Custom",
    period: "annual agreement",
    note: "For regulated and large-scale deployments.",
    features: ["Unlimited seats", "Negotiated AI credit pool", "Private deployment options", "Custom DPA, SLA and security review", "24×7 support with named engineer"],
    entitlements: { seats: -1, aiCredits: -1, workflows: -1, auditDays: -1 },
  },
];

/* ------------------------------- LEADERSHIP ------------------------------- */

export const LEADERSHIP = [
  { name: "A. Nexx", role: "Founder & Chief Executive Officer", scope: "Corporate strategy, enterprise accounts, partnerships", bio: "Sets the company direction and owns the relationship between ABHYNEXX TECH and the businesses that depend on it." },
  { name: "Head of Engineering", role: "Principal Software Architect", scope: "Platform architecture, delivery standards, code review", bio: "Owns system boundaries, technical design records and the quality bar every release must clear." },
  { name: "Head of Applied AI", role: "AI Research Engineer Lead", scope: "RAG systems, evaluation, agent orchestration", bio: "Runs the evaluation harness that decides whether a model behaviour is allowed to reach production." },
  { name: "Head of Product Design", role: "Design Director", scope: "Design system, accessibility, product research", bio: "Keeps every surface on one design system and one accessibility standard." },
  { name: "Head of Delivery", role: "Programme Director", scope: "Schedules, milestones, client governance", bio: "Turns scope into a plan with dates, owners and a weekly status anyone can read." },
  { name: "Head of Security", role: "Security Engineer Lead", scope: "Threat modelling, audit, incident response", bio: "Owns least-privilege access review, security testing and the incident runbook." },
];

/* ----------------------------------- FAQ ---------------------------------- */

export const FAQ = [
  { q: "How do engagements start?", a: "A paid discovery sprint: one to two weeks where we map the current process, define the data model, agree success metrics and produce an architecture and delivery plan with a fixed price for the build phase." },
  { q: "Who owns the code and infrastructure?", a: "You do. Source code, infrastructure definitions, databases and documentation are delivered to your organisation's repositories and accounts. There is no proprietary runtime you must keep paying us for." },
  { q: "How is pricing structured?", a: "Fixed price for defined scope, or a dedicated squad on a monthly retainer. Change requests are estimated before work starts. Subscription tiers for the SaaS products are listed on the pricing page." },
  { q: "What is your typical delivery cadence?", a: "Two-week slices with a working increment, a demo and a written status. You see progress continuously rather than at the end of a long build." },
  { q: "How do you handle data isolation?", a: "Every tenant-scoped row carries an organisation identifier, and queries are filtered by the session's organisation before they reach the database. Authorisation is enforced server-side on every route." },
  { q: "Are payments processed by ABHYNEXX TECH?", a: "Payment processing is delegated to certified providers (Razorpay and Stripe). Our backend verifies every transaction signature before a payment is recorded — frontend status is never trusted. Provider keys are configured through environment variables." },
  { q: "Do you sign NDAs and DPAs?", a: "Yes, for enterprise engagements. We also support security reviews, penetration test reports and a documented incident response process." },
  { q: "What happens after launch?", a: "A support agreement covering monitoring, patching, bug fixes and an agreed change allowance. Every project ships with runbooks so your team can operate it independently." },
  { q: "How do you use AI in client work?", a: "Only with a documented data boundary. Model providers are selected per engagement, sensitive fields are redacted before inference, and no client data is used to train third-party models without written agreement." },
  { q: "Can you work with our existing team?", a: "Yes. We commonly embed with in-house engineers, take over a codebase through an audit phase, or operate as the delivery team with your stakeholders in governance." },
  { q: "What is your stance on accessibility?", a: "WCAG 2.2 AA is the default target for every interface we ship, verified with automated checks and a manual keyboard and screen-reader pass before release." },
  { q: "How do I request a quote?", a: "Use the enquiry form on any service page or the contact page. You receive an acknowledgement immediately and a scoped response within two business days." },
];

/* ------------------------------ TECHNOLOGY ------------------------------- */

export const TECH_STACK = [
  { group: "Frontend", items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion", "Lucide", "Recharts", "React Hook Form", "Zod", "TanStack Query"] },
  { group: "Backend", items: ["Python", "FastAPI", "Pydantic", "SQLAlchemy", "Alembic", "REST APIs", "Background workers", "Node.js"] },
  { group: "Database", items: ["PostgreSQL", "Redis", "pgvector", "Drizzle ORM", "Connection pooling", "Read replicas"] },
  { group: "AI", items: ["LLM APIs", "RAG", "Embeddings", "AI agents", "Multi-agent orchestration", "Tool calling", "Semantic search"] },
  { group: "Infrastructure", items: ["Docker", "Docker Compose", "Git", "GitHub Actions", "CI/CD", "Cloud hosting", "Monitoring", "Logging", "Automated backups"] },
];

export const METHODOLOGY = [
  { step: "01", name: "Discovery", detail: "Process mapping, constraints, success metrics and risk register." },
  { step: "02", name: "Architecture", detail: "Data model, service boundaries, security and integration design." },
  { step: "03", name: "Design system", detail: "Tokens, components and flows validated with real content." },
  { step: "04", name: "Build slice", detail: "Working increment every two weeks, demoed and documented." },
  { step: "05", name: "Verification", detail: "Unit, integration, API, permission and security test suites." },
  { step: "06", name: "Hardening", detail: "Load testing, accessibility audit, threat model review." },
  { step: "07", name: "Release", detail: "Canary deployment, monitoring, rollback rehearsed." },
  { step: "08", name: "Operate", detail: "SLOs, on-call runbooks, patching and cost reviews." },
];

export const ADVANTAGES = [
  { title: "Architect-led delivery", body: "A principal architect owns every engagement from data model to release, so decisions stay consistent as the team scales." },
  { title: "Verified, not assumed", body: "Metrics, testimonials and case-study outcomes are published only after client verification. Everything else is labelled as pending." },
  { title: "Security by default", body: "Least privilege, server-side authorisation, hashed secrets, audit trails and payment signature verification are built in, not bolted on." },
  { title: "One platform, many systems", body: "Website, CRM, ERP, projects, AI and automation share one data spine and one design system." },
  { title: "You keep the keys", body: "Source, infrastructure and data are delivered to your accounts with documentation your team can operate." },
  { title: "Measured performance", body: "Performance budgets, query plans and error budgets are tracked continuously and reported in the delivery review." },
];

/* --------------------------------- DOCS ---------------------------------- */

export const DOCS = [
  {
    section: "Getting started",
    items: [
      { title: "Platform overview", body: "ABHYNEXX TECH exposes one platform: a public website, a console for staff and administrators, a customer portal and a partner portal. Every route is authorised server-side against your session role and organisation." },
      { title: "Authentication", body: "Sign in at /login. Sessions are HMAC-signed httpOnly cookies with a 12-hour lifetime. Passwords are stored as scrypt hashes with per-user salts. API access uses hashed API keys presented in the Authorization header." },
      { title: "Roles", body: "admin — full platform control. staff — operations across all tenants. customer — scoped strictly to their own organisation's projects, invoices, documents and tickets. partner — scoped to referrals and commission records." },
    ],
  },
  {
    section: "REST API",
    items: [
      { title: "GET /api/health", body: "Unauthenticated liveness and database reachability check used by the deployment healthcheck." },
      { title: "POST /api/leads", body: "Public enquiry endpoint. Validates name, email, service and message with Zod, applies per-IP rate limiting, writes an audit entry and returns a reference." },
      { title: "POST /api/ai/chat", body: "Streams an assistant response as text/plain chunked output. Persists both messages to the conversation. Model routing honours the conversation's selected model." },
      { title: "GET /api/v1/status", body: "Key-authenticated status endpoint for the developer playground. Requires Authorization: Bearer anx_… key; returns rate limit and organisation scope." },
    ],
  },
  {
    section: "Webhooks & events",
    items: [
      { title: "Event catalogue", body: "invoice.paid, payment.verified, ticket.created, project.milestone, workflow.failed, subscription.renewed." },
      { title: "Delivery guarantees", body: "At-least-once delivery with exponential backoff and a dead-letter record. Signatures are computed as HMAC-SHA256 over the raw body with the endpoint secret." },
      { title: "Pending integrations", body: "Razorpay and Stripe webhook receivers are implemented behind an interface but remain inactive until provider credentials are supplied through environment variables." },
    ],
  },
  {
    section: "SDK & versioning",
    items: [
      { title: "Versioning policy", body: "Paths are versioned (/api/v1). Additive changes ship within a version; breaking changes require a new version and a 6-month deprecation window." },
      { title: "Rate limits", body: "Per-key limits are enforced in Redis with a sliding window. 429 responses include Retry-After and X-RateLimit-Remaining headers." },
    ],
  },
];

/* ------------------------------ POLICY CONTENT ---------------------------- */

export const PRIVACY = [
  { h: "1. What we collect", p: "Account details (name, email, role), billing records, support tickets, job applications and product usage events required to operate the platform. Payment card data is never stored on ABHYNEXX TECH systems — it is handled by certified payment providers." },
  { h: "2. Why we process it", p: "To deliver contracted services, provide support, secure the platform, meet legal obligations and — only with consent — send product updates. We do not sell personal data." },
  { h: "3. Where it lives", p: "Data is stored in encrypted PostgreSQL databases with tenant-scoped access control, encrypted backups and role-based administration. Access to production data is least-privilege and audited." },
  { h: "4. Processors", p: "Infrastructure, payment and communications providers act as processors under written agreements. A current list is available on request during a security review." },
  { h: "5. Retention", p: "Operational data is retained for the life of the account plus the legally required period. Audit logs follow the retention policy configured for your plan. Deletion requests are honoured within 30 days of verification." },
  { h: "6. Your rights", p: "Access, correction, export and deletion requests can be raised through a support ticket. Verified requests are completed within 30 days." },
  { h: "7. Security", p: "Hashed credentials, signed sessions, server-side authorisation, input validation, rate limiting, audit logging, encrypted transport and automated encrypted backups." },
  { h: "8. Contact", p: "Privacy requests are handled by the security team through the contact page. Escalation path and response times are published in the support policy." },
];

export const TERMS = [
  { h: "1. Agreement", p: "These terms govern use of the ABHYNEXX TECH website, console and SaaS products. A signed master services agreement takes precedence for bespoke engineering engagements." },
  { h: "2. Accounts", p: "You are responsible for credentials issued to your organisation, for keeping them secret and for notifying us of unauthorised access. Sessions expire automatically after 12 hours." },
  { h: "3. Acceptable use", p: "No unlawful content, no attempts to bypass authorisation or tenant isolation, no abuse of rate limits, no reverse engineering of proprietary components where prohibited by law." },
  { h: "4. Fees and billing", p: "Subscription fees are billed in advance; usage-based charges in arrears. Taxes apply where required. Non-payment may suspend access after written notice." },
  { h: "5. Payment processing", p: "Payments are processed by Razorpay and Stripe. Every transaction is verified server-side against the provider signature before it is recorded. Frontend-reported payment status is never accepted as proof." },
  { h: "6. Refunds", p: "Refunds are issued according to the refund workflow: an approved refund is submitted to the provider and marked refunded only after provider confirmation." },
  { h: "7. Intellectual property", p: "For bespoke work, ownership transfers on full payment as defined in the engagement agreement. Platform components, design system and pre-existing IP remain with ABHYNEXX TECH under a perpetual licence." },
  { h: "8. Availability and support", p: "Service levels, maintenance windows and support response times are defined in your plan or agreement. Scheduled maintenance is announced in advance." },
  { h: "9. Liability", p: "To the maximum extent permitted by law, liability is limited to fees paid in the twelve months preceding the claim. Nothing limits liability that cannot be limited by law." },
  { h: "10. Termination", p: "Either party may terminate as defined in the agreement. On termination we provide an export of your data and delete it after the agreed retention window." },
  { h: "11. Governing law", p: "These terms are governed by the laws of India, with courts at the registered place of business having exclusive jurisdiction, unless a signed agreement states otherwise." },
  { h: "12. Changes", p: "Material changes are announced at least 14 days before they take effect. Continued use after the effective date constitutes acceptance." },
];

export const VERIFICATION_PROTOCOL = [
  "Client identity and engagement confirmed against the contract record",
  "Outcome data supplied by the client and reconciled with delivery records",
  "Written approval obtained before publication",
  "Review cadence: re-verified every 12 months or withdrawn",
];
