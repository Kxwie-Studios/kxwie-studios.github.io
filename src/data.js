export const profile = {
  name: "Lukas Seidl",
  location: "Salzburg, Austria",
  coordinates: "47.81° N, 13.06° E",
  timezone: "Europe/Vienna",
  email: "lukas.seidl1304@icloud.com",
  githubUsername: "Kxwie-Studios",
  githubUrl: "https://github.com/Kxwie-Studios",
  organizations: ["Kiwi Tweaks", "Kxwie Studios"],
  bio: "Systems developer and reverse engineer based in Salzburg. Owner and maintainer of Kiwi Tweaks and Kxwie Studios, focused on JVM bytecode tooling, low-level Windows optimization, and applied AI engineering."
};

export const featuredProjects = [
  {
    id: "kxwieguard",
    title: "KxwieGuard",
    category: "JVM Bytecode Obfuscator",
    version: "v2.0.0",
    role: "Author & Maintainer",
    repoName: "kxwieguard",
    repoUrl: "https://github.com/Kxwie-Studios/kxwieguard",
    summary: "Configurable 20-pass Java 21+ bytecode obfuscator built on ASM 9 with built-in bytecode verification and ProGuard mapping output.",
    highlights: [
      "AES-256-CBC, XOR, and polymorphic caller-bound string encryption plus raw-bit long/float/double obfuscation",
      "Salt-seeded number-theoretic opaque predicates, control-flow flattening, block shuffling, and invokedynamic reference hiding",
      "Self-verifying --verify ASM CheckClassAdapter pass and 21-test execution suite verified on JDK 21 and JDK 25"
    ],
    stack: ["Java 21+", "ASM 9", "JUnit 5", "Maven"],
    architecture: [
      "Hierarchy-aware class, field, and method remapping preserving LambdaMetafactory SAM names, Java records, and Fabric/Manifest entrypoints.",
      "Lossless 16-bit big-endian char[] AES-256-CBC initializer so arbitrary XOR-generated UTF-16 surrogates round-trip intact.",
      "Deterministic --seed builds, chunked SaltDispatcher initialization for large JARs, and ProGuard-compatible mapping export."
    ]
  },
  {
    id: "kiwi-vm",
    title: "Kiwi VM",
    category: "Polymorphic Bytecode VM",
    version: "v1.1.0",
    role: "Author & Maintainer",
    repoName: "kiwi-vm",
    repoUrl: "https://github.com/Kxwie-Studios/kiwi-vm",
    summary: "Indirect-threaded polymorphic bytecode virtual machine in Rust with private build-secret codegen, polymorphic MBA primitives, and silent cryptographic poison diffusion.",
    highlights: [
      "KIWI_VM_BUILD_SECRET codegen mutates keystream mixers, 3-share constant splits, 256-entry opcodes, masked register operands, and dispatch order per build",
      "Polymorphic modular-inverse MBA identities and Z/2^64Z number-theoretic zero invariants paired with exact executed op-count integrity",
      "Cross-platform Rust crate with independently shuffled dual precompiled policies, BLAKE3 trace proofs, and reproducible seeded builds"
    ],
    stack: ["Rust", "BLAKE3", "MBA", "Bytecode VM"],
    architecture: [
      "build.rs derives all keystream multipliers, shift triples, S-boxes, register permutations, and 3-share constant formulas via BLAKE3 from a private build secret.",
      "Violated assertions never branch to an exit; instead they mix random per-build poison tags into the trace so downstream derived keys diverge silently.",
      "Policy A and Policy B check invariants in shuffled orders with exact compiler-embedded step counts and x86_64 handler prologue checks."
    ]
  },
  {
    id: "kiwi-shield",
    title: "Kiwi Shield",
    category: "Windows Runtime Anti-Tamper",
    version: "v1.1.0",
    role: "Author & Maintainer",
    repoName: "kiwi-shield",
    repoUrl: "https://github.com/Kxwie-Studios/kiwi-shield",
    summary: "Native Windows runtime defense crate combining polymorphic PEB API resolution, normalized PE integrity, compile-time CFG flattening, TPM DPoP, and VM-bound envelopes.",
    highlights: [
      "Zero-IAT x64 PEB resolver with build-generated non-FNV hash primes/variants plus 25+ tiered anti-debug, anti-RE, and ETW monitor probes",
      "Relocation- and IAT-normalized .text/.rdata BLAKE3 hashing, ntdll syscall stub checks, and secret-derived PE section/trailer/vault markers",
      "Bundled #[kiwi_obf] flattener (shuffled arms, 3 state encodings, 6 predicate families), 3-share obf_str!, TPM 2.0 DPoP, and kiwi-vm v1.1.0 binding"
    ],
    stack: ["Rust", "Win32 / PE32+", "Ed25519", "TPM 2.0"],
    architecture: [
      "KIWI_SHIELD_BUILD_SECRET drives BLAKE3 codegen for API hash functions, string ciphers, CFF salts, and custom PE section/magic markers with zero static signatures.",
      "Decrypts X25519 + ChaCha20-Poly1305 envelopes in-place inside VirtualLock'd page-aligned memory bound to kiwi-vm ExecutionProof diffusion.",
      "Background watchdog thread hides from user-mode debuggers, chains monotonic heartbeats, and shuts down immediately on drop."
    ]
  },
  {
    id: "kiwi-tweaks",
    title: "Kiwi Tweaks",
    category: "Windows Systems & Tuning",
    version: "Active",
    role: "Owner & Maintainer",
    repoName: null,
    repoUrl: "https://github.com/Kxwie-Studios",
    summary: "System-level Windows performance tuning, latency reduction, and configuration tooling maintained under Kiwi Tweaks.",
    highlights: [
      "Reversible system, power-plan, service, and scheduler optimizations tailored for low-latency workloads",
      "Diagnostic and configuration workflow built around transparency rather than opaque black-box scripts",
      "Continuously maintained with community feedback and reproducible test baselines"
    ],
    stack: ["Windows Internals", "PowerShell", "System Tooling", "Performance"],
    architecture: [
      "Focused on measurable input-latency and frame-pacing improvements without stripping core OS stability.",
      "Modular configuration presets so users can audit, apply, and revert individual tweaks cleanly.",
      "Active roadmap for automated benchmarking and expanded tooling releases."
    ]
  }
];

export const capabilities = [
  {
    index: "01",
    title: "Reverse Engineering",
    items: [
      "JVM bytecode & ASM 9 internals",
      "Static & control-flow analysis",
      "Decompilation resistance & salting",
      "Binary & runtime inspection",
      "StackMapTable & verifier constraints"
    ]
  },
  {
    index: "02",
    title: "Systems & Tooling",
    items: [
      "Java 21+ / JVM runtime engineering",
      "Windows internals & tuning",
      "CLI architecture & packaging",
      "Automated bytecode test harnesses",
      "Build & CI pipelines (Maven, GitHub Actions)"
    ]
  },
  {
    index: "03",
    title: "AI Engineering",
    items: [
      "Applied LLM workflows & tooling",
      "Agent orchestration & evaluation",
      "Context & prompt engineering",
      "Python scripting & automation",
      "Local inference & model pipelines"
    ]
  },
  {
    index: "04",
    title: "Web & Engineering Craft",
    items: [
      "HTML5, CSS architecture & ES modules",
      "API integration & static delivery",
      "Atomic Git history & review standards",
      "Technical documentation",
      "Reproducible release engineering"
    ]
  }
];

export const certificates = [
  {
    id: "cert-re-track",
    track: "Reverse Engineering",
    title: "Reverse Engineering & Binary Analysis",
    issuer: "Credential slot — ready to attach issuer & verification URL",
    status: "in-progress",
    statusLabel: "In Progress",
    date: "Upcoming",
    credentialUrl: null,
    notes: "Reserved for upcoming Reverse Engineering certification. Add issuer, date, credential ID, and verification link in src/data.js once completed."
  },
  {
    id: "cert-ai-track",
    track: "AI Engineering",
    title: "AI Engineering & Applied LLM Systems",
    issuer: "Credential slot — ready to attach issuer & verification URL",
    status: "in-progress",
    statusLabel: "In Progress",
    date: "Upcoming",
    credentialUrl: null,
    notes: "Reserved for upcoming AI Engineering certification covering model evaluation, agent pipelines, and production deployment."
  },
  {
    id: "cert-sys-track",
    track: "Systems & Security",
    title: "JVM Security & Application Hardening",
    issuer: "Credential slot — ready to attach issuer & verification URL",
    status: "planned",
    statusLabel: "Planned",
    date: "Upcoming",
    credentialUrl: null,
    notes: "Reserved for security and systems engineering credentials alongside ongoing work on KxwieGuard and Kiwi Tweaks."
  }
];

export const fallbackRepositories = [
  {
    name: "kiwi-shield",
    full_name: "Kxwie-Studios/kiwi-shield",
    html_url: "https://github.com/Kxwie-Studios/kiwi-shield",
    description: "Native Windows runtime anti-tamper, PE integrity, PEB hash API resolver, CFG flattening, TPM DPoP, and VM-bound envelope unwrapping in Rust.",
    language: "Rust",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-12-20T19:35:00Z",
    topics: ["rust", "windows", "anti-debug", "obfuscation", "reverse-engineering", "security"]
  },
  {
    name: "kiwi-vm",
    full_name: "Kxwie-Studios/kiwi-vm",
    html_url: "https://github.com/Kxwie-Studios/kiwi-vm",
    description: "Indirect-threaded polymorphic bytecode VM in Rust with build-time ISA mutation, non-linear MBA primitives, and silent cryptographic poison diffusion.",
    language: "Rust",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-12-20T19:25:00Z",
    topics: ["rust", "bytecode-vm", "obfuscation", "mba", "reverse-engineering", "security"]
  },
  {
    name: "kxwieguard",
    full_name: "Kxwie-Studios/kxwieguard",
    html_url: "https://github.com/Kxwie-Studios/kxwieguard",
    description: "Java 21+ bytecode obfuscator built on ASM 9 with 20 transformation passes, AES/XOR string encryption, opaque predicates, and built-in bytecode verification.",
    language: "Java",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-12-20T15:57:29Z",
    topics: ["java", "asm", "obfuscator", "bytecode"]
  }
];
