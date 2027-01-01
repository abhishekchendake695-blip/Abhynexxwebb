import { PRODUCTS, INDUSTRIES, METHODOLOGY, TECH_STACK } from "@/lib/content";

const TECH: Record<string, string> = Object.fromEntries(
  `React|Library for building interfaces from reusable components.
TypeScript|JavaScript with types, which catches mistakes before release.
Next.js|React framework for fast, search-friendly websites.
Tailwind CSS|Utility classes for consistent styling.
Framer Motion|Animation library for React.
Lucide|Open-source icon set.
Recharts|Charts for React applications.
React Hook Form|Light form handling for React.
Zod|Checks that data has the expected shape.
TanStack Query|Fetches, caches and refreshes server data.
Python|General-purpose language used for services and AI work.
FastAPI|Python framework for building APIs.
Pydantic|Data validation for Python.
SQLAlchemy|Database toolkit for Python.
Alembic|Versioned database changes for SQLAlchemy.
REST APIs|A standard way for systems to exchange data over the web.
Background workers|Run slow jobs without making the user wait.
Node.js|Runs JavaScript on the server.
PostgreSQL|Reliable open-source relational database.
Redis|In-memory store for caching and queues.
pgvector|Vector search inside PostgreSQL.
Drizzle ORM|Typed database queries in TypeScript.
Connection pooling|Reuses database connections to handle more load.
Read replicas|Database copies that share the reading load.
LLM APIs|Access to large language models.
RAG|Answers built from your own documents.
Embeddings|Numbers that capture meaning, used for search.
AI agents|Software that plans steps and uses tools, with limits.
Multi-agent orchestration|Several agents working on one task under supervision.
Tool calling|Lets a model use approved functions and APIs.
Semantic search|Search by meaning, not only exact words.
Docker|Packages software so it runs the same everywhere.
Docker Compose|Runs several containers together.
Git|Version control for source code.
GitHub Actions|Automated tests and releases from GitHub.
CI/CD|Automatic testing and delivery of every change.
Cloud hosting|Running software on managed servers.
Monitoring|Watches health and raises alerts.
Logging|Records what happened, for troubleshooting.
Automated backups|Scheduled copies of data, ready to restore.`.split("\n").map((line) => line.split("|") as [string, string]),
);

export const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export type Topic = { slug: string; kind: string; name: string; text: string; points: string[] };

const topic = (kind: string, name: string, text: string, points: string[] = []): Topic => ({
  slug: `${slug(kind)}-${slug(name)}`, kind, name, text, points,
});

export const TOPICS: Topic[] = [
  ...PRODUCTS.map((p) => topic("Product", p.name, p.summary, p.features)),
  ...METHODOLOGY.map((m) => topic("Stage", m.name, m.detail)),
  ...INDUSTRIES.map((i) => topic("Industry", i.name, i.note)),
  ...TECH_STACK.flatMap((g) => g.items.map((n) => topic("Technology", n, TECH[n] ?? `Part of our ${g.group} toolkit.`))),
];
