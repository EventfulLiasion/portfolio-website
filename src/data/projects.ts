export interface Project {
  slug: string;
  name: string;
  tagline: string;
  problem: string;
  highlights: string[];
  tech: string[];
  github: string;
  /** Only set when a genuinely live demo exists and was verified. */
  demo?: string;
  demoLabel?: string;
  /** Marks repos with a one-click playable demo (games). */
  playable?: boolean;
}

/**
 * All 10 public repositories, presented with equal visual weight.
 * Details verified against each repo's README/source, the GitHub API
 * (languages, Pages/Vercel homepage fields), or the owner's resume.
 * To add a project, copy one entry. Order here is display order only.
 */
export const projects: Project[] = [
  {
    slug: "opsflow",
    name: "OpsFlow API",
    tagline:
      "Production-style multi-tenant work-management REST API in Node.js, Express and PostgreSQL.",
    problem:
      "Most portfolio APIs stop at CRUD — this models real workspace collaboration: memberships, projects, tasks, comments and audit trails.",
    highlights: [
      "17 endpoints covering JWT auth, workspaces, projects, tasks and comments, with membership-based authorization and Zod validation",
      "Optimistic concurrency on tasks (409 conflict with version reconciliation) plus Redis/BullMQ background jobs with retries and dead-letter handling",
      "Cursor-paginated audit activity feeds, Prometheus metrics, OpenAPI/Swagger docs, Docker Compose and an integration suite across 3 Postgres migrations",
    ],
    tech: ["Node.js", "Express", "PostgreSQL", "Redis", "BullMQ", "Docker", "Zod"],
    github: "https://github.com/EventfulLiasion/opsflow",
  },
  {
    slug: "minecraft-lite",
    name: "minecraft-lite",
    tagline:
      "A Minecraft-inspired voxel engine in C++ with OpenGL: procedural terrain, infinite chunked worlds and block interaction.",
    problem:
      "Learning real-time rendering and procedural world generation by building a chunked voxel engine from first principles.",
    highlights: [
      "Deterministic 16×16 chunk system seeded by world coordinates — fly away and back and the same terrain regenerates",
      "World-space noise so mountains and caves continue across chunk borders; face-culled meshing and a runtime texture atlas",
      "Day/night cycle with sky and fog transitions, flowing water, trees, break-and-place interaction, hotbar and inventory",
    ],
    tech: ["C++", "OpenGL", "GLFW", "CMake"],
    github: "https://github.com/EventfulLiasion/minecraft-lite",
  },
  {
    slug: "pulse-redis-clone",
    name: "Pulse — Redis Clone",
    tagline:
      "A Redis-compatible in-memory data store written from scratch in pure Node.js, with zero dependencies.",
    problem:
      "Understanding how Redis really works — wire protocol, data structures, persistence — by rebuilding a compatible subset that real Redis clients can talk to.",
    highlights: [
      "Hand-rolled RESP2/RESP3 parser and serializer with pipelining and partial-frame handling; works with redis-cli, ioredis and redis-py",
      "Broad command coverage: strings, lists, hashes, sets, sorted sets, streams, bitmaps, HyperLogLog and geospatial types",
      "Transactions with optimistic locking (MULTI/EXEC/WATCH), blocking commands, pub/sub, scripting, AOF + RDB persistence, eviction policies and master → replica streaming",
    ],
    tech: ["Node.js", "JavaScript", "TCP sockets", "RESP2/RESP3"],
    github: "https://github.com/EventfulLiasion/pulse-redis-clone",
  },
  {
    slug: "pulseforge",
    name: "PulseForge",
    tagline:
      "Real-time fintech ledger with fraud detection — a modular-monolith ASP.NET Core API that runs with one command.",
    problem:
      "Exploring how production-style financial systems stay consistent: balanced journals, safe settlement across unreliable payment rails, and live updates.",
    highlights: [
      "Double-entry ledger with a balanced-journal invariant, CQRS via MediatR, and saga orchestration with compensation on failure",
      "Transactional outbox, JWT refresh rotation with reuse detection, multi-tenancy, hybrid Redis cache, and Polly retry / circuit-breaker around a simulated payment rail",
      "SignalR + SSE real-time feeds, a market simulator, ML-based anomaly scoring, OpenTelemetry tracing, Docker / K8s and CI",
    ],
    tech: ["C#", "ASP.NET Core", "PostgreSQL", "Redis", "SignalR", "Docker"],
    github: "https://github.com/EventfulLiasion/PulseForge",
  },
  {
    slug: "custom-chess-engine",
    name: "custom-chess-engine",
    tagline:
      "Browser chess with a from-scratch 1,000+ line JavaScript engine — negamax search, transposition tables and analysis tools.",
    problem:
      "Learning game AI properly by writing move generation, search and evaluation by hand instead of reaching for a library.",
    highlights: [
      "Negamax search with alpha-beta pruning, iterative deepening and a 60,000-entry Zobrist-hashed transposition table",
      "Quiescence search extended 6 plies deep, an 8-line opening book, and evaluation combining piece-square tables with pawn-structure, mobility and king-safety heuristics",
      "Legal move generation with king-safety checks, checkmate detection, clocks, hints and an accuracy dashboard — no backend",
    ],
    tech: ["JavaScript", "HTML5", "CSS3"],
    github: "https://github.com/EventfulLiasion/custom-chess-engine",
    demo: "https://eventfulliasion.github.io/custom-chess-engine/",
    demoLabel: "Play now",
    playable: true,
  },
  {
    slug: "cp-profile-explorer",
    name: "CP Profile Explorer",
    tagline:
      "Full-stack dashboard that normalizes Codeforces and LeetCode profiles into one view with rating charts.",
    problem:
      "Comparing competitive-programming progress across platforms means jumping between sites — this pulls it into a single dashboard.",
    highlights: [
      "Express API that normalizes Codeforces REST and LeetCode GraphQL responses into one profile shape",
      "Chart.js rating-history and solved-problem visualizations with graceful handling of API failures",
      "React + Vite frontend with dark mode, served alongside the API from one project",
    ],
    tech: ["React", "Vite", "Express", "Node.js", "Chart.js", "Axios"],
    github: "https://github.com/EventfulLiasion/cp-profile-explorer",
    demo: "https://cp-profile-explorer.vercel.app",
    demoLabel: "Live demo",
  },
  {
    slug: "retro-fps",
    name: "retro-fps — War Marines",
    tagline:
      "A retro first-person shooter in the browser, built with vanilla JavaScript and Canvas — no frameworks.",
    problem:
      "Exploring classic shooter mechanics — raycasting renderers, enemy AI, game feel — with zero dependencies.",
    highlights: [
      "Raycasting-style textured renderer with sprites, minimap, HUD and damage feedback on plain Canvas",
      "Wave survival with distinct enemy types, line-of-sight checks, projectile collision and three difficulty profiles",
      "Pointer-lock aiming, two weapon systems, pickups, menus and settings; all art and audio embedded as data URLs",
    ],
    tech: ["JavaScript", "HTML5 Canvas", "CSS3"],
    github: "https://github.com/EventfulLiasion/retro-fps",
    demo: "https://eventfulliasion.github.io/retro-fps/",
    demoLabel: "Play now",
    playable: true,
  },
  {
    slug: "tubefetch",
    name: "TubeFetch",
    tagline:
      "Polished desktop app for downloading videos and audio you are authorized to download — PySide6, yt-dlp and FFmpeg.",
    problem:
      "Command-line downloaders are powerful but unfriendly — this wraps yt-dlp in a threaded Qt interface with queues, playlists and history.",
    highlights: [
      "Quality pickers across combined, video-only and audio-only streams; auto-mux to MP4/MKV/WebM or convert to MP3/M4A/Opus/WAV",
      "Threaded fetching and downloading that never block the UI, with live progress, cancel-safe temp files, retries and per-item playlist recovery",
      "28 pytest tests with mocked network, PyInstaller standalone builds, portable mode and structured logging",
    ],
    tech: ["Python", "PySide6", "yt-dlp", "FFmpeg", "pytest"],
    github: "https://github.com/EventfulLiasion/TubeFetch",
  },
  {
    slug: "ai-document-intelligence-system",
    name: "ai-document-intelligence-system",
    tagline:
      "Intelligent document processing: upload a PDF or photo and get schema-constrained structured data back via Gemini.",
    problem:
      "Invoices, receipts, prescriptions and handwritten forms all need different fields — one auto-detecting pipeline handles them all.",
    highlights: [
      "Gemini-based classification of document type, content (printed/handwritten/mixed) and language, returning only relevant fields as JSON",
      "Auto-detect by default with optional manual type selection that the model verifies, surfacing mismatches in the UI",
      "Type-aware validation (identifier formats, invoice arithmetic) that flags items for review without overriding extracted data",
    ],
    tech: ["JavaScript", "Node.js", "Vite", "Gemini API"],
    github: "https://github.com/EventfulLiasion/ai-document-intelligence-system",
  },
  {
    slug: "aegisopsflow-api",
    name: "aegisopsflow-api",
    tagline:
      "Incident-operations backend in FastAPI: tenant isolation, alert ingestion, on-call escalation and audit trails.",
    problem:
      "Most portfolio APIs stop at CRUD — this models a real operations domain where alerts become incidents and every action is attributable.",
    highlights: [
      "Multi-tenant organizations with owner/admin/responder/viewer roles, a service catalog, and HMAC-signed alert webhooks with idempotent ingestion",
      "Fingerprint correlation that folds repeat alerts into one incident, on-call rotations, and escalation policies with durable checkpoints",
      "Validated incident lifecycle, append-only audit trail, Prometheus metrics, Alembic migrations, Docker Compose and integration tests",
    ],
    tech: ["Python", "FastAPI", "PostgreSQL", "Redis", "Celery", "Docker"],
    github: "https://github.com/EventfulLiasion/aegisopsflow-api",
  },
];
