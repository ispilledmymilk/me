/**
 * Site copy is aligned with resume.tex in the repo root.
 * Update resume.tex first, then mirror changes here (or automate later).
 */
export interface Contact {
  email: string;
  linkedin: { label: string; href: string };
  github: { label: string; href: string };
}

export interface HeroHeadline {
  before: string;
  highlight: string;
  after: string;
}

export interface HeroContent {
  name: string;
  tagline: string;
  sticker: string;
  headline: HeroHeadline;
}

export interface BookingConfig {
  /** Public scheduling page (Calendly, Cal.com, …). Override: `PUBLIC_BOOKINGS_URL` */
  bookingsUrl: string;
  sticker: string;
  title: string;
  description: string;
  marqueeText: string;
}

export interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  dates: string;
  bullets: string[];
}

/** Grouped tech stack for project cards (Languages, Frameworks, etc.). */
export interface ProjectStackGroup {
  label: string;
  items: string[];
}

export interface ProjectItem {
  name: string;
  context?: string;
  dates: string;
  repoUrl?: string;
  stackByCategory: ProjectStackGroup[];
  bullets: string[];
}

export interface EducationItem {
  school: string;
  credential: string;
  location: string;
  dates: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface ExtracurricularItem {
  title: string;
  org: string;
  location: string;
  dates: string;
  bullets: string[];
}

export interface Resume {
  contact: Contact;
  hero: HeroContent;
  booking: BookingConfig;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  extracurriculars: ExtracurricularItem[];
  certifications: string[];
}

export const resume: Resume = {
  contact: {
    email: 'pkasturi@uwaterloo.ca',
    linkedin: {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/sai-pranavi-kasturi-704807298',
    },
    github: {
      label: 'GitHub',
      href: 'https://github.com/ispilledmymilk',
    },
  },
  hero: {
    name: 'Sai Pranavi Kasturi',
    tagline:
      'Computer Science (3A), University of Waterloo. I coordinate cross-team delivery, AI/ML operations, and data-driven reporting — turning metrics into operational improvements and keeping production systems reliable.',
    sticker: 'Waterloo CS · TPM · AI/ML Ops · DevOps',
    headline: {
      before: 'I drive ',
      highlight: 'reliable delivery and data-driven improvements',
      after: ' — Agile coordination, AI/ML, automated reporting, and shipping with confidence.',
    },
  },
  booking: {
    bookingsUrl:
      'https://outlook.office.com/bookwithme/user/f92eabac618d40b0b5a7190f01425a43@uwaterloo.ca/meetingtype/W33sTLmNqUaWLWMrW0REuw2?anonymous&ismsaljsauthenabled&ep=mLinkFromTile',
    sticker: 'COFFEE CHATS · RECRUITING · COLLABS',
    title: 'Let’s connect',
    description:
      'For recruiting, mentorship, or collaboration — grab a slot on my scheduling page, or email me if you prefer to start there.',
    marqueeText:
      'BUILD RELIABLE SYSTEMS · AUTOMATE THE BORING PARTS · SHIP WITH CONFIDENCE · OPEN TO RECRUITMENT · ',
  },
  experience: [
    {
      title: 'Incoming AI and Data Intern',
      company: 'CIBC',
      location: 'Toronto, Canada',
      dates: 'Jan 2027',
      bullets: [
        'Upcoming focus: building, testing, and refining machine-learning, generative-AI, and predictive models for banking workflows; analyzing large datasets with Python, SQL, and Power BI to deliver dashboards and actionable insights.',
      ],
    },
    {
      title: 'DevOps Engineer Intern',
      company: 'CPP Investments',
      location: 'Toronto, Canada',
      dates: 'Sept 2026 – Present',
      bullets: [
        'Coordinating cross-team DevOps maturity assessments across 100+ products, building automated reporting and metrics tracking on CI/CD, observability, and testing to drive operational improvements.',
        'Migrating legacy datasets from Amazon S3 and Excel workbooks into DynamoDB, streamlining reporting and analytical workflows for technology and equities teams.',
        'Reduced application load time by over 93%, from 16 seconds to under 1 second, through caching and data migration.',
      ],
    },
    {
      title: 'Production Engineering Fellow',
      company: 'Meta X MLH',
      location: 'New York, USA',
      dates: 'June 2026 – Sept 2026',
      bullets: [
        'Led technical scoping and cross-functional coordination with engineers through design reviews and shared debugging to deliver reliability and DevOps projects.',
        'Built and deployed an open-source web app with Python, Flask, MySQL, and Nginx on Linux, owning full-stack development through production deployment.',
        'Automated unit test CI/CD and added container monitoring with Prometheus and Grafana, improving visibility into application health and release quality.',
      ],
    },
    {
      title: 'Full Stack and Automation Developer',
      company: 'Zoocasa',
      location: 'Toronto, Canada',
      dates: 'Jan 2026 – Apr 2026',
      bullets: [
        'Partnered with Product, Design, and Engineering through Scrum and Kanban ceremonies (sprint planning, sizing, backlog prioritization), tracking delivery in Jira and translating product goals into shippable increments.',
        'Built a Python AI compliance platform applying machine learning anomaly detection to 1,000+ listings, cutting manual review by 60%; added an OpenAI API RAG chatbot over 500+ region-categorized legal documents.',
        'Developed JavaScript and Go backend services and REST API integrations; drove defect resolution and code reviews that reduced recurring incidents by 47% on owned services.',
      ],
    },
    {
      title: 'Software Development Engineer in Test',
      company: 'DocTalk',
      location: 'Toronto, Canada',
      dates: 'May 2025 – Aug 2025',
      bullets: [
        'Owned end-to-end delivery from requirements to release: defined acceptance criteria with Product, Design, and Engineering in cross-functional Scrum meetings, then validated them with Playwright end-to-end tests across all critical user and admin workflows and raised unit test coverage to 70%.',
      ],
    },
    {
      title: 'Market Analyst Consultant',
      company: 'Happy Sneeze',
      location: 'USA, Remote',
      dates: 'Apr 2024 – Jul 2024',
      bullets: [
        'Produced a competitive landscape and financial benchmarking for 15+ health-market players; ETL and analysis pipelines turned raw filings and metrics into exec-ready product and positioning implications.',
        'Sized market segments and growth trends via reporting and scenario analysis; delivered concise memos that informed go-to-market and strategic bets at leadership level.',
        'Recommended 10 partnership targets and built a structured outreach narrative (value props, talk tracks) aligned to growth goals, supporting BD conversations from first touch to follow-up.',
      ],
    },
  ],
  projects: [
    {
      name: 'KineVision',
      context: 'Compliance-first biomechanical coaching — enforces what you’re allowed to do',
      dates: 'Jul 2026',
      stackByCategory: [
        { label: 'Languages', items: ['MATLAB', 'Python', 'C#', 'TypeScript'] },
        {
          label: 'Computer vision & ML',
          items: ['OpenCV', 'MediaPipe', 'TensorFlow', 'Keras', 'NumPy'],
        },
        {
          label: 'Realtime & 3D',
          items: ['WebSockets', 'asyncio', 'Unity', 'skeletal retargeting'],
        },
        {
          label: 'Cloud & backend',
          items: ['Firebase Auth', 'Cloud Firestore', 'Cloud Functions', 'scheduled jobs'],
        },
      ],
      bullets: [
        'Built a compliance-first biomechanical coaching stack: most fitness CV products count reps — KineVision enforces authorized movements (deadlift, row, plank) and classifies/rejects overhead and bench-style presses.',
        'Modeled spine/hip/shoulder ROM and torque proxies in MATLAB as versioned ground truth; ran a Python vision microservice with OpenCV low-light normalization, MediaPipe landmarks, temporal smoothing, an exercise state machine, and a TensorFlow/Keras press-rejection classifier on trajectory features.',
        'Streamed (x, y, z) joints over WebSockets into a Unity (C#) avatar that flips spine color when lumbar flexion exceeds safe limits; persisted evening resistance summaries in Firebase (Auth, Firestore, Cloud Functions) and auto-compiled weekday form trends every Saturday.',
        'Shipped as a vertical slice with interactive demo controls, eval metrics (precision/recall/F1), and honest documentation of what’s production-ready vs synthetic.',
      ],
    },
    {
      name: 'Omenstream',
      context:
        'Prediction-market data pipeline — detect insider-like trading before markets resolve',
      dates: 'Jul 2026',
      stackByCategory: [
        { label: 'Languages', items: ['Scala', 'Python', 'SQL'] },
        {
          label: 'Streaming & processing',
          items: ['Kafka', 'Spark Structured Streaming', 'PySpark', 'Databricks'],
        },
        {
          label: 'Warehouse & storage',
          items: ['Snowflake', 'Snowpipe', 'GCS', 'Parquet'],
        },
        {
          label: 'Orchestration & IaC',
          items: ['Airflow', 'Cloud Composer', 'Terraform', 'GCP'],
        },
        {
          label: 'Observability & delivery',
          items: ['Prometheus', 'Grafana', 'Docker', 'GitHub Actions', 'Testcontainers'],
        },
      ],
      bullets: [
        'Built a distributed real-time pipeline that watches prediction-market order books (bids, asks, trades, resolutions) and flags suspicious wallet patterns — e.g. dumping a huge position seconds before a market resolves — while analyzing the tradeoff between data freshness and ingestion costs.',
        'Ingestion: Scala producer simulates (or later connects to) a live order book and pushes events into Kafka; Spark Structured Streaming cleans the stream, aggregates into 1-minute windows, and applies unit-tested anomaly rules.',
        'Landing & warehouse path: writes cleaned trades and anomaly results as Parquet (GCS in cloud / local file:// in CI); Snowflake + Snowpipe scaffolded for analyst marts when accounts are configured.',
        'Ops layer: Airflow (Cloud Composer) kicks and monitors the Spark/Databricks job with failure alerts; Prometheus + Grafana surface Kafka lag and throughput so pipeline health is visible.',
        'Runnable for free today: Docker Compose local demo (fake trades → Kafka → Grafana metrics) plus Make-driven suites — Scala unit/IT (Testcontainers), pytest anomaly rules, and local PySpark Parquet e2e; Terraform scaffolds GCP Composer/Databricks/GCS for optional cloud deploy.',
      ],
    },
    {
      name: 'AndyDandy',
      context: 'Waiting Room — park impulses until you are ready to act',
      dates: 'Jul 2026',
      repoUrl: 'https://github.com/ispilledmymilk/andydandy',
      stackByCategory: [
        { label: 'Languages', items: ['Kotlin'] },
        {
          label: 'Android & UI',
          items: ['Jetpack Compose', 'Kotlin Flow + Coroutines', 'ViewModel with MVI'],
        },
        { label: 'Data & persistence', items: ['Room'] },
        { label: 'CI / delivery', items: ['Buildkite CI', 'Gradle'] },
      ],
      bullets: [
        'Built an Android Waiting Room app in Kotlin and Jetpack Compose: park impulses with a cool-down timer, then release, extend, or abandon when ripe — with an archive of past verdicts.',
        'Structured the UI around MVI (Intent / State / Effect) with ViewModel, Kotlin Flow, and Coroutines for predictable async state updates across waiting, ripe, and archive flows.',
        'Persisted waiting items and verdicts with Room; wired Buildkite CI via `.buildkite/pipeline.yml` for repeatable `testDebugUnitTest` and `assembleDebug` builds.',
      ],
    },
    {
      name: 'RefiMatch',
      context: 'Refinance scenarios ranked with AI',
      dates: 'Apr 2026',
      stackByCategory: [
        { label: 'Languages', items: ['Swift', 'Python'] },
        { label: 'iOS & client', items: ['SwiftUI', 'iOS', 'Swift Package Manager'] },
        { label: 'Backend & APIs', items: ['FastAPI', 'Pydantic', 'REST APIs'] },
        {
          label: 'Data & ML',
          items: ['Pandas', 'NumPy', 'LangGraph', 'LangChain', 'LLM', 'RAG', 'pgvector', 'PostgreSQL'],
        },
        {
          label: 'Platform & delivery',
          items: ['Docker', 'Kubernetes', 'Kustomize', 'GitHub Actions', 'CI/CD', 'Redis'],
        },
        {
          label: 'Quality & observability',
          items: ['pytest', 'Ruff', 'observability', 'Langfuse', 'MCP', 'Promptfoo', 'DeepEval'],
        },
      ],
      bullets: [
        'Architected a monorepo delivering a SwiftUI iOS 17 client and a FastAPI backend that compares curated refinance offers using a Pandas/NumPy amortization and ranking engine, keeping numeric truth separate from model prose.',
        'Implemented a LangGraph-based explanation flow with RAG retrieval over bundled knowledge and optional pgvector storage, plus Langfuse-compatible tracing hooks for production observability.',
        'Exposed lender catalog and scoring operations through an MCP (Model Context Protocol) stdio server for reusable tool access from AI hosts and demos.',
        'Shipped Kubernetes-first deployment artifacts (Postgres/pgvector, Redis, Job-based ingestion, API Deployment/Service) and GitHub Actions CI with Ruff, pytest, Promptfoo, and DeepEval hooks.',
        'Built REST contracts with Pydantic v2 validation, JSON schema for compare payloads, and a Docker image bundling API, agent, and RAG ingest for repeatable environments.',
        'Monorepo layout: separate scoring library, agent package, API service, RAG ingest, MCP server, K8s manifests, and eval harness—~80 automated pytest cases (scoring + agent graph + optional DeepEval), 6 Swift source files in the iOS app target.',
      ],
    },
    {
      name: 'OmenAI',
      context:
        'Insider-trading energy on prediction markets — TD Best AI hack to detect financial Fraud',
      dates: 'Mar 2026',
      stackByCategory: [
        { label: 'Languages', items: ['Python (scikit-learn)'] },
        { label: 'Frameworks', items: ['Next.js'] },
        { label: 'Data & storage', items: ['PostgreSQL', 'Redis'] },
      ],
      bullets: [
        'Framed insider-risk as an analyst-facing product problem on prediction markets; scoped an MVP around unlabeled trade streams and tiered risk signals (rules + Isolation Forest) with narrative explanations for triage.',
        'Analyzed 600K+ live trades with Isolation Forests to surface actionable risk signals for data-driven decisions, engineering wallet-level features (velocity, sizing, win-rate drift) and segment-specific thresholds, balancing false positives vs. investigation load for demo users.',
        'Shipped a live operations dashboard (streaming feeds, on-chain context, radar views, wallet drill-down) for TD Best AI / GenAI Genesis 2026 (Gold sponsor winner).',
      ],
    },
    {
      name: 'Weathwise',
      context: 'Money APIs with trust issues—in a good way',
      dates: 'Dec 2025',
      stackByCategory: [
        { label: 'Languages', items: ['Java', 'TypeScript'] },
        { label: 'Frameworks', items: ['Spring Boot', 'Angular'] },
        { label: 'Data & storage', items: ['PostgreSQL', 'MongoDB'] },
        { label: 'Security', items: ['JWT'] },
        { label: 'Testing & infrastructure', items: ['Postman', 'Docker'] },
      ],
      bullets: [
        'Defined security and data-isolation requirements for a personal-finance style workflow (JWT, per-user row scoping, schema versioning), translated into API contracts the web client could ship against.',
        'Scoped OLTP vs. analytics paths (PostgreSQL vs. MongoDB) and failure-isolated batch slices so one bad account could not block aggregate jobs, with explicit tradeoffs for reliability vs. cost.',
        'Delivered a containerized MVP (Docker Compose, health checks, reverse-proxied SPA) with documented APIs and automated tests on auth and aggregation, repeatable path from local to demo.',
      ],
    },
    {
      name: 'eXplicit',
      context: 'Compliance docs that answer back',
      dates: 'Jan 2026',
      stackByCategory: [
        { label: 'Languages', items: ['Python'] },
        { label: 'APIs & integrations', items: ['Google Drive API', 'OpenAI'] },
        { label: 'Data & automation', items: ['JSON', 'Workflow automation'] },
      ],
      bullets: [
        'Reduced manual policy review by shipping natural-language Q&A over real-estate feed rules with answers grounded in source docs, clear user value for ops and compliance reviewers.',
        'Owned the document-to-config pipeline: ingestion from Google Drive, structured JSON artifacts per jurisdiction/profile, and removal of spreadsheet handoffs that caused versioning errors.',
        'Implemented change notifications on Drive edits to regenerate configs, keeping downstream validators aligned with the latest policy without silent drift.',
      ],
    },
    {
      name: 'Squasher',
      context: "Your repo's vibe check",
      dates: 'Jan 2026',
      stackByCategory: [
        { label: 'Languages', items: ['Python', 'TypeScript'] },
        { label: 'Frameworks & platforms', items: ['FastAPI', 'LangGraph', 'VS Code API'] },
        { label: 'Data & storage', items: ['ChromaDB', 'SQLite'] },
        { label: 'DevOps & quality', items: ['Docker', 'pytest'] },
      ],
      bullets: [
        'Shipped a split client–server quality platform: FastAPI service exposing file-, repo-, and pre-commit-oriented analysis endpoints, paired with a TypeScript VS Code extension that surfaces risk dashboards and one-click re-runs from the editor.',
        'Orchestrated analysis as a LangGraph state machine—Radon-backed complexity, git-blame velocity signals, static import graphs, and ChromaDB vector retrieval over curated anti-pattern corpora—fused into a 0–100 decay score with severity bands and remediation text.',
        'Operationalized the backend for real teams: SQLite metric history, embedding lifecycle in Chroma, WebSocket progress fan-out for long scans, Dockerized deploys with auth and health probes, and pytest suites locking agent contracts and API regressions.',
      ],
    },
    {
      name: 'Saiborg',
      context: 'Talk, type, search, schedule—one assistant that remembers all',
      dates: 'Nov 2025',
      stackByCategory: [
        { label: 'Languages', items: ['Python', 'JavaScript', 'HTML', 'CSS'] },
        { label: 'Frameworks & runtime', items: ['FastAPI', 'Electron', 'Uvicorn'] },
      ],
      bullets: [
        'Implemented a FastAPI-centered assistant shell with a browser SPA: Web Speech–driven voice capture, typed chat transcripts, and a search plane that prefers Google Programmable Search (with DDG-style fallback) then optionally routes hits through Claude or Gemini for grounded, link-preserving summaries.',
        'Integrated Google Calendar end-to-end—OAuth desktop flow, token refresh, and CRUD helpers for upcoming events and quick-add flows—plus an Electron wrapper that supervises uvicorn, exposes a frameless desktop shell, and deep-links file pickers where needed.',
        'Production-minded configuration: `.env`-driven API keys for search and LLM providers, optional Spotify OAuth for “now playing” cards, Vercel-oriented deploy notes, and documented cold-start paths for both web-only and Electron-first users.',
      ],
    },
    {
      name: 'Smart Mirror — AuraGlass',
      context: 'Mirror, mirror on the wall',
      dates: 'Oct 2024',
      stackByCategory: [
        { label: 'Languages & scripting', items: ['Bash', 'JavaScript'] },
        { label: 'Hardware', items: ['Raspberry Pi 4'] },
        { label: 'APIs & integrations', items: ['OpenAI'] },
        { label: 'DevOps', items: ['GitLab CI'] },
      ],
      bullets: [
        'Led firmware-adjacent productization on Raspberry Pi 4: modular JavaScript services behind a Bash-orchestrated boot path, integrating Google Calendar, Spotify, and OpenAI-powered glanceable cards with GitLab CI for repeatable builds.',
        'Owned module architecture and integration testing across seven mirror surfaces—latency-budgeted UI loops, API quota handling, and graceful degradation when third-party endpoints throttle or fail.',
        'Ran the team through specification, integration spikes, and demo hardening; shipped a research-grade mirror stack benchmarked at ~90% scenario pass rate on acceptance scripts.',
      ],
    },
    {
      name: 'Running Alarm Clock — Alarmy',
      context: "The snooze button's nemesis",
      dates: 'Sept 2023',
      stackByCategory: [
        { label: 'Languages', items: ['Java'] },
        { label: 'Embedded', items: ['Arduino'] },
        { label: 'Tooling', items: ['Git'] },
      ],
      bullets: [
        'Engineered a Java-hosted verification harness around an Arduino “runaway” alarm firmware: serial protocol tracing, timed actuator assertions, and Git-tracked fixtures so hardware regressions were reproducible on the bench.',
        'Authored 20+ automated and semi-automated cases spanning wake windows, snooze edge cases, power-loss recovery, and motor-drive fault injection—tightening loop latency until the clock hit an 80% measured pass rate on the full matrix.',
        'Published traceable QA artifacts—15+ documented cases with inputs, oracle behavior, and captured traces—for regression sign-off and performance baselines ahead of milestone demos.',
      ],
    },
  ],
  education: [
    {
      school: 'University of Waterloo',
      credential: 'Bachelor of Computer Science - 3A',
      location: 'Waterloo, Canada',
      dates: 'Sept 2024 – Present',
    },
  ],
  skills: [
    {
      label: 'Product, Agile & reporting',
      items: [
        'Agile/Scrum',
        'Kanban',
        'Jira',
        'JQL',
        'Product roadmapping',
        'A/B testing',
        'Tableau',
        'Power BI',
        'Excel (pivot tables, macros)',
        'Jupyter Notebooks',
        'Markdown',
        'YAML',
        'LaTeX',
        'Figma',
        'Requirements & acceptance criteria',
        'User stories',
        'SDLC',
        'Cross-functional delivery',
        'Financial modeling',
        'Mortgage / refinance analytics',
        'Decision-support systems',
      ],
    },
    {
      label: 'AI/ML & data',
      items: [
        'Python',
        'SQL',
        'Pandas',
        'NumPy',
        'scikit-learn',
        'Machine Learning',
        'Deep Learning',
        'PyTorch',
        'TensorFlow',
        'Keras',
        'GenAI',
        'RAG',
        'NLP',
        'LangGraph',
        'Anomaly detection',
        'Data analysis',
        'Data visualization',
      ],
    },
    {
      label: 'Languages & runtimes',
      items: [
        'Python',
        'Scala',
        'MATLAB',
        'C#',
        'Java',
        'Kotlin',
        'C++',
        'GoLang',
        'JavaScript',
        'TypeScript',
        'Node.js',
        'Swift',
      ],
    },
    {
      label: 'Mobile',
      items: [
        'SwiftUI',
        'iOS',
        'Swift Package Manager',
        'Jetpack Compose',
        'Kotlin Flow + Coroutines',
        'Room',
        'ViewModel with MVI (Intent / State / Effect)',
      ],
    },
    {
      label: 'Computer vision & ML',
      items: [
        'OpenCV',
        'MediaPipe',
        'TensorFlow',
        'Keras',
        'NumPy',
        'feature engineering',
        'temporal smoothing / hysteresis',
        'classification eval (precision/recall/F1)',
        'biomechanical modeling',
      ],
    },
    {
      label: 'Data engineering & streaming',
      items: [
        'Kafka',
        'Spark Structured Streaming',
        'PySpark',
        'Databricks',
        'Airflow',
        'Cloud Composer',
        'Snowflake',
        'Snowpipe',
        'Parquet',
        'GCS',
        'ETL',
        'anomaly detection',
        'real-time pipelines',
      ],
    },
    {
      label: 'Python & data',
      items: [
        'Pandas',
        'Matplotlib',
        'SciPy',
        'PyTorch',
        'scikit-learn',
        'Isolation Forest',
        'LangChain',
        'asyncio',
      ],
    },
    {
      label: '3D & interactive',
      items: [
        'Unity',
        'C# scripting',
        'skeletal retargeting / joint mapping',
        'UI feedback systems',
      ],
    },
    {
      label: 'Web & APIs',
      items: [
        'Spring Boot',
        'Angular',
        'FastAPI',
        'Uvicorn',
        'Next.js',
        'Astro',
        'Vite',
        'Tailwind CSS',
        'Electron',
        'REST APIs',
        'JWT',
        'OpenAPI',
        'WebSockets',
        'OAuth 2.0',
        'Pydantic',
        'JSON',
      ],
    },
    {
      label: 'Datastores',
      items: [
        'PostgreSQL',
        'MongoDB',
        'SQL',
        'Snowflake',
        'Supabase',
        'Redis',
        'SQLite',
        'ChromaDB',
        'pgvector',
        'Parquet',
        'GCS',
        'Cloud Firestore',
      ],
    },
    {
      label: 'AI & integrations',
      items: [
        'OpenAI API',
        'Google Drive API',
        'Google Calendar API',
        'Gemini API',
        'Anthropic API',
        'Web Speech API',
        'Programmable Search API',
        'LangGraph',
        'LLM',
        'RAG',
        'Langfuse',
        'MCP',
        'Promptfoo',
        'DeepEval',
      ],
    },
    {
      label: 'Platform & delivery',
      items: [
        'Git',
        'GitHub',
        'GitLab CI',
        'Buildkite CI',
        'Docker',
        'Docker Compose',
        'Vercel',
        'CI/CD',
        'GitHub Actions',
        'Kubernetes',
        'Kustomize',
        'Terraform',
        'GCP',
        'Firebase Authentication',
        'Cloud Functions',
        'scheduled jobs',
        'Firebase security rules',
        'Monorepo',
        'ground-truth versioning',
        'observability',
        'Prometheus',
        'Grafana',
        'DevOps',
        'SRE',
        'Linux',
        'Bash',
        'Shell scripting',
        'Make',
        'AWS',
        'Azure',
        'Maven',
        'sbt',
        'JUnit',
        'Flyway',
        'Karma',
        'GTest',
      ],
    },
    {
      label: 'Quality & tools',
      items: [
        'Postman',
        'Playwright',
        'pytest',
        'Ruff',
        'Testcontainers',
        'portfolio regression harness',
        'session aggregation',
        'VS Code API',
        'Radon',
        'Arduino',
        'Raspberry Pi',
        'DocketQA',
      ],
    },
  ],
  extracurriculars: [
    {
      title: 'Operations Director',
      org: 'GenAI Genesis',
      location: 'Toronto, Canada',
      dates: '2027',
      bullets: [
        'Leading hospitality and catering operations for the GenAI Genesis 2027 hackathon, coordinating multiple priorities across schedules, logistics, and attendee needs.',
      ],
    },
    {
      title: 'Events Director',
      org: 'UW Product Management Club',
      location: 'Waterloo, Canada',
      dates: 'Sept 2025 – Dec 2025',
      bullets: [
        'Led end-to-end event planning for 10 sponsors, coordinating venues, volunteers, contingencies, and marketing campaigns that grew engagement to 350+ members.',
        'Partnered with marketing on campaigns that lifted attendance and engagement; aligned messaging with club leadership goals.',
        'Delegated setup/teardown and volunteer roles for small- and large-scale events; de-risked day-of logistics with contingency checklists.',
      ],
    },
    {
      title: 'Campus Ambassador',
      org: 'Velocity',
      location: 'Waterloo, Canada',
      dates: 'Sept 2025 – Dec 2025',
      bullets: [
        'Managed event-day operations, including check-in, food stations, supply distribution, wayfinding, and attendee support.',
        'Promoted campus events and programs through social media campaigns and word-of-mouth outreach.',
        'Organized social activities to engage the Velocity community and strengthen campus connections.',
      ],
    },
  ],
  certifications: [
    'Received a US$3,000 Meta x MLH PE Fellowship stipend; placed 4th of 30 teams in a cybersecurity competition (CTF).',
    'Completed the AWS Cloud Practitioner certification and training in GenAI development and data analysis; LinkedIn Data Analysis and Postman API certifications.',
    'Won Gold Sponsor TD Best AI Hack to detect financial fraud at GenAI Genesis hackathon 2026.',
  ],
};

export const navLinks = [
  { href: '#top', label: 'Home' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#extracurriculars', label: 'Leadership' },
  { href: '#certifications', label: 'Awards' },
  { href: '#meet', label: 'Meet' },
  { href: '#contact', label: 'Contact' },
] as const;
