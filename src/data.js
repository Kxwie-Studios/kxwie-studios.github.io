export const profile = {
  name: "Lukas Seidl",
  location: "Salzburg, Austria",
  email: "lukas.seidl1304@icloud.com",
  githubUsername: "Kxwie-Studios",
  githubUrl: "https://github.com/Kxwie-Studios",
  bio: "Systems and reverse engineering developer in Salzburg. Building Java and Rust obfuscators, Windows anti-tamper tooling, Kiwi Tweaks, and applied AI workflows."
};

export const featuredProjects = [
  {
    id: "kxwieguard",
    title: "KxwieGuard",
    category: "Java Obfuscator",
    version: "v2.0.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/kxwieguard",
    releaseUrl: "https://github.com/Kxwie-Studios/kxwieguard/releases/latest",
    summary: "20-pass Java 21+ bytecode obfuscator built on ASM 9 with string encryption, control-flow obfuscation, and built-in verification.",
    stack: ["Java 21+", "ASM 9", "JUnit 5"],
    details: [
      "Renames classes, fields, and methods across inheritance hierarchies while preserving LambdaMetafactory SAM names, Java records, and manifest/Fabric entrypoints.",
      "Encrypts strings with AES-256-CBC, XOR, and caller-bound polymorphic initializers alongside raw-bit long/float/double constant obfuscation.",
      "Applies control-flow flattening, basic-block shuffling, salt-seeded opaque predicates, and invokedynamic reference hiding.",
      "Verifies every exported class with ASM CheckClassAdapter (--verify), supports deterministic --seed builds, and emits ProGuard-compatible mappings."
    ]
  },
  {
    id: "kiwi-vm",
    title: "kiwi-vm",
    category: "Rust Bytecode VM & Obfuscator",
    version: "v1.1.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/kiwi-vm",
    releaseUrl: "https://github.com/Kxwie-Studios/kiwi-vm/releases/latest",
    summary: "Polymorphic Rust bytecode VM where build-secret codegen mutates the ISA and tampering silently corrupts derived keys.",
    stack: ["Rust", "BLAKE3", "MBA"],
    details: [
      "KIWI_VM_BUILD_SECRET drives BLAKE3 build-time codegen for keystream topologies, odd multipliers, 256-byte S-boxes, opcode/register permutations, and 3-share constants.",
      "Replaces linear arithmetic with polymorphic Mixed Boolean-Arithmetic (MBA), dual modular-inverse affine pairs, and exact power-of-two zero invariants mod 2^64.",
      "Failed checks never branch to a patchable exit; they fold build-unique poison into the BLAKE3 trace so downstream keys diverge silently.",
      "Executes shuffled dual policies with exact step-count integrity and x86_64 handler prologue verification."
    ]
  },
  {
    id: "kiwi-shield",
    title: "kiwi-shield",
    category: "Rust Obfuscator & Windows Anti-Tamper",
    version: "v1.1.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/kiwi-shield",
    releaseUrl: "https://github.com/Kxwie-Studios/kiwi-shield/releases/latest",
    summary: "Windows runtime anti-tamper and compile-time Rust obfuscation crate with PE integrity, anti-debug, and TPM attestation.",
    stack: ["Rust", "Win32 / PE32+", "TPM 2.0"],
    details: [
      "Bundles #[kiwi_obf] 12-state CFG flattening (shuffled arms, 3 state encodings, 6 opaque predicate families) and per-callsite 3-share obf_str! / obf_bytes! macros.",
      "Resolves Win32/NT APIs directly from the x64 PEB using build-generated polymorphic hashes, eliminating static security-API IAT imports.",
      "Verifies relocation- and IAT-normalized .text/.rdata BLAKE3 digests against disk, compares ntdll syscall stubs, and runs 25+ anti-debug, anti-RE, and ETW probes.",
      "Decrypts X25519 + ChaCha20-Poly1305 envelopes into VirtualLock'd memory bound to kiwi-vm proofs alongside CNG TPM 2.0 P-256 DPoP signing."
    ]
  },
  {
    id: "kiwi-tweaks",
    title: "Kiwi Tweaks",
    category: "Windows Optimization",
    version: "Active",
    role: "Owner & Maintainer",
    repoUrl: "https://github.com/Kxwie-Studios",
    releaseUrl: null,
    summary: "Reversible Windows latency, scheduler, and power-plan optimization tooling built around auditability and clean baselines.",
    stack: ["Windows Internals", "PowerShell", "System Tooling"],
    details: [
      "Targets measurable input-latency and frame-pacing improvements without breaking core OS stability or updates.",
      "Structured as transparent, reversible configuration presets so every adjustment can be inspected and reverted cleanly.",
      "Continuously maintained with diagnostic workflows and reproducible benchmark baselines."
    ]
  }
];

export const focusAreas = [
  {
    title: "Reverse Engineering & Obfuscation",
    items: [
      "Java bytecode & ASM 9 transformations",
      "Rust proc-macro CFG flattening & MBA",
      "Polymorphic bytecode virtual machines",
      "PE32+ relocations, IAT & syscall analysis",
      "Static & dynamic decompilation resistance"
    ]
  },
  {
    title: "Systems & Windows Security",
    items: [
      "Rust & Java 21+ tooling",
      "Win32 internals, PEB walking & ETW",
      "TPM 2.0 CNG, DPAPI & Ed25519 / X25519",
      "Windows latency & scheduler tuning",
      "Deterministic CI & release engineering"
    ]
  },
  {
    title: "Applied AI Engineering",
    items: [
      "LLM tooling & agent orchestration",
      "Evaluation & verification pipelines",
      "Context & prompt engineering",
      "Python automation & scripting",
      "Local inference & model workflows"
    ]
  }
];

export const certificates = [
  {
    id: "cert-re",
    track: "Reverse Engineering",
    title: "Binary Analysis & Reverse Engineering",
    issuer: "",
    status: "in-progress",
    statusLabel: "In progress",
    date: "In progress",
    credentialUrl: null,
    notes: "Active certification track focused on x86_64 binary analysis, static/dynamic reverse engineering, and anti-tamper research."
  },
  {
    id: "cert-ai",
    track: "AI Engineering",
    title: "Applied AI & LLM Systems Engineering",
    issuer: "",
    status: "in-progress",
    statusLabel: "In progress",
    date: "In progress",
    credentialUrl: null,
    notes: "Active certification track covering LLM evaluation pipelines, agent systems, context engineering, and production deployment."
  },
  {
    id: "cert-sec",
    track: "Systems Security",
    title: "Windows Internals & Application Hardening",
    issuer: "",
    status: "planned",
    statusLabel: "Planned",
    date: "Planned",
    credentialUrl: null,
    notes: "Planned certification track focused on Windows security internals, memory protection, and runtime hardening."
  }
];

export const fallbackRepositories = [
  {
    name: "kxwieguard",
    full_name: "Kxwie-Studios/kxwieguard",
    html_url: "https://github.com/Kxwie-Studios/kxwieguard",
    description: "Java obfuscator for JDK 21+. 20-pass ASM 9 bytecode protection with string encryption, control-flow obfuscation, and built-in verification.",
    language: "Java",
    stargazers_count: 0,
    pushed_at: "2026-12-21T01:40:00Z",
    topics: ["java", "obfuscator", "asm", "bytecode"]
  },
  {
    name: "kiwi-vm",
    full_name: "Kxwie-Studios/kiwi-vm",
    html_url: "https://github.com/Kxwie-Studios/kiwi-vm",
    description: "Rust bytecode VM & obfuscator. Build-secret polymorphic ISA, MBA primitives, and silent tamper poison diffusion.",
    language: "Rust",
    stargazers_count: 0,
    pushed_at: "2026-12-21T01:41:00Z",
    topics: ["rust", "vm", "obfuscation", "mba"]
  },
  {
    name: "kiwi-shield",
    full_name: "Kxwie-Studios/kiwi-shield",
    html_url: "https://github.com/Kxwie-Studios/kiwi-shield",
    description: "Rust obfuscator & Windows anti-tamper crate. Compile-time CFG flattening, string encryption, PE integrity, anti-debug, and TPM attestation.",
    language: "Rust",
    stargazers_count: 0,
    pushed_at: "2026-12-21T01:42:00Z",
    topics: ["rust", "windows", "anti-tamper", "obfuscation"]
  }
];
