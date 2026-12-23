export const profile = {
  name: "Lukas Seidl",
  location: "Salzburg, Austria",
  email: "lukas.seidl1304@icloud.com",
  githubUsername: "Kxwie-Studios",
  githubUrl: "https://github.com/Kxwie-Studios",
  bio: "Systems, reverse engineering, and applied AI developer in Salzburg. Building Java/JNI and Rust obfuscators, visual PE32+ binary analysis tools, LLM evaluation harnesses, and Kiwi Tweaks."
};

export const featuredProjects = [
  {
    id: "kiwi-guard",
    title: "Kiwi Guard",
    category: "Java Obfuscator",
    version: "v2.1.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/kiwi-guard",
    releaseUrl: "https://github.com/Kxwie-Studios/kiwi-guard/releases/latest",
    summary: "21-pass Java 21+ bytecode obfuscator on ASM 9 with MBA arithmetic, AES/XOR strings, Mixin/Fabric/Forge protection, and ASM verification.",
    stack: ["Java 21+", "ASM 9", "MBA"],
    details: [
      "Rewrites int/long arithmetic into bit-exact Mixed Boolean-Arithmetic (MBA) alongside AES-256/XOR string encryption, number obfuscation, flattening, shuffling, opaque predicates, and invokedynamic reference hiding.",
      "Includes built-in FrameworkGuard protecting SpongePowered @Mixin / *.mixins.json, Fabric entrypoints, Forge/NeoForge @Mod & @SubscribeEvent, META-INF/services/* SPI providers, and MANIFEST.MF entry classes.",
      "Preserves LambdaMetafactory SAM names, Java records, NestHost package affinity, and ACC_ENUM constants by default.",
      "Self-verifies every emitted class via ASM CheckClassAdapter (--verify), supports fully deterministic --seed builds, and ships a prebuilt shaded JAR on Releases."
    ]
  },
  {
    id: "kiwi-native",
    title: "Kiwi Native",
    category: "Java-to-Native Compiler",
    version: "v1.0.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/kiwi-native",
    releaseUrl: "https://github.com/Kxwie-Studios/kiwi-native/releases/latest",
    summary: "Java-to-Native (JNI) obfuscator and compiler for JDK 17+ transpiling JVM bytecode into stripped C shared libraries with LZMA2 payloads.",
    stack: ["Java 17+", "C11 / JNI", "ASM 9"],
    details: [
      "Transpiles JVM bytecode methods to C11 JNI implementations with JVM-exact wraparound arithmetic, INT_MIN / -1 guards, NaN/saturation float conversions, boolean[]/byte[] dispatch, and ordered try-catch-finally handling.",
      "Auto-detects zig cc (6-target cross-compile), MSVC cl.exe, clang, or gcc, packages stripped .dll/.so/.dylib libraries into an LZMA2 payload, and strips bytecode bodies from protected methods.",
      "Encrypts UTF-16 string literals via per-string rolling XOR with stack scrubbing, adds opaque C flow guards, verifies SHA-256 native library digests before System.load, and blocks JVM debug agents.",
      "Binds RegisterNatives directly to the initializing jclass for custom URLClassLoader compatibility, protects Mixin classes automatically, and passes HotSpot -Xcheck:jni verification."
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
    id: "pe-lens",
    title: "pe-lens",
    category: "PE32+ Analyzer & Visual GUI",
    version: "v2.0.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/pe-lens",
    releaseUrl: "https://github.com/Kxwie-Studios/pe-lens/releases/latest",
    summary: "Memory-safe Rust PE32+ analyzer with an interactive visual workstation GUI, entropy curves, DLL-to-API graphs, hex viewer, and binary diffing.",
    stack: ["Rust", "PE32+", "Visual GUI"],
    details: [
      "Launches a zero-dependency local web GUI workstation (pe-lens ui) with drag-and-drop binary inspection, multi-sample switcher, and offline --html report export.",
      "Plots hoverable 160-point sliding-window entropy curves, proportional PE section memory maps, interactive DLL-to-Capability-to-API SVG graphs, and entrypoint/section hex dumps.",
      "Decodes MSVC Rich header toolsets, standard & delay-load imports, base relocations, TLS callbacks, RSDS PDB paths, imphash, and 9 Win32/NT API capability buckets.",
      "Supports PE-to-PE binary diffing (pe-lens diff), terminal Unicode entropy sparklines (--graph), and ships as a standalone Windows x86_64 binary on Releases."
    ]
  },
  {
    id: "evalspec",
    title: "evalspec",
    category: "LLM & Agent Eval Harness",
    version: "v1.0.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/evalspec",
    releaseUrl: "https://github.com/Kxwie-Studios/evalspec/releases/latest",
    summary: "Zero-dependency Python evaluation harness with structured JSON/tool-call graders, pass@k trials, Ollama/OpenAI adapters, and regression diffs.",
    stack: ["Python 3.11+", "LLM Evals", "Agents"],
    details: [
      "Grades model and agent runs deterministically across exact, regex, json_valid, json_schema, json_path, tool_calls (ordered/forbidden + args), latency, and token limits.",
      "Runs concurrent multi-trial evaluations to measure pass@k reliability and p50/p95 latencies across OpenAI-compatible APIs, local Ollama models, or offline mock suites.",
      "Compares baseline and candidate JSON reports via evalspec diff --fail-on-regression for automated CI gating.",
      "Ships with an example reverse-engineering triage benchmark suite built around pe-lens JSON outputs."
    ]
  },
  {
    id: "kiwi-tweaks",
    title: "Kiwi Tweaks",
    category: "Windows Optimization",
    version: "Active",
    role: "Owner & Maintainer",
    wide: true,
    repoUrl: "https://github.com/Kxwie-Studios",
    releaseUrl: null,
    summary: "Windows latency and performance optimization tool built around auditability and clean baselines.",
    stack: ["Windows Internals", "PowerShell", "Performance"],
    details: [
      "Targets measurable input-latency and frame-pacing improvements without breaking core OS stability or updates.",
      "Structured as transparent, reversible configuration presets so every adjustment can be inspected and reverted cleanly.",
      "Continuously maintained with diagnostic workflows and reproducible benchmark baselines."
    ]
  }
];

export const focusAreas = [
  {
    icon: "shield",
    title: "Reverse Engineering & Obfuscation",
    summary: "Hardening compiled code and dissecting binaries from bytecode and PE32+ structures up.",
    skills: ["ASM 9", "JNI", "PE32+", "Polymorphic VMs", "CFG Flattening", "MBA"]
  },
  {
    icon: "cpu",
    title: "Systems & Windows Security",
    summary: "Low-level native tooling across Win32 internals, memory integrity, and hardware attestation.",
    skills: ["Rust", "Java 21+", "Win32 / PEB", "TPM 2.0", "ETW", "Windows Tuning"]
  },
  {
    icon: "nodes",
    title: "Applied AI Engineering",
    summary: "Deterministic LLM evaluation pipelines, tool-calling agents, and reproducible local inference.",
    skills: ["Python", "LLM Evals", "Agents", "JSON Schema", "Ollama", "CI Gating"]
  }
];

export const certificates = [
  {
    id: "cert-re",
    track: "Reverse Engineering",
    title: "Binary Analysis & Reverse Engineering",
    scope: "x86_64 disassembly, PE32+ internals, packer entropy triage, and static/dynamic deobfuscation.",
    topics: ["x86_64", "PE32+", "Static RE"],
    issuer: "",
    status: "in-progress",
    statusLabel: "In progress",
    date: "2026",
    credentialUrl: null,
    notes: "Active specialization track covering x86_64 assembly, PE32+ loader internals, anti-debug analysis, and bytecode/binary reverse engineering."
  },
  {
    id: "cert-ai",
    track: "AI Engineering",
    title: "Applied AI & LLM Systems",
    scope: "Deterministic evaluation harnesses, structured generation, agent tool trajectories, and local inference.",
    topics: ["LLM Evals", "Agents", "Python"],
    issuer: "",
    status: "in-progress",
    statusLabel: "In progress",
    date: "2026",
    credentialUrl: null,
    notes: "Active specialization track focused on LLM evaluation pipelines, context engineering, agent orchestration, and reliable model deployment."
  },
  {
    id: "cert-sec",
    track: "Systems Security",
    title: "Windows Internals & Hardening",
    scope: "Win32/NT internals, PE section integrity, syscall verification, and CNG TPM 2.0 attestation.",
    topics: ["Win32 / NT", "Memory", "TPM 2.0"],
    issuer: "",
    status: "planned",
    statusLabel: "Planned",
    date: "Upcoming",
    credentialUrl: null,
    notes: "Planned certification track aligned with native Windows runtime defense, process mitigations, and cryptographic device identity."
  }
];

export const fallbackRepositories = [
  {
    name: "kiwi-guard",
    full_name: "Kxwie-Studios/kiwi-guard",
    html_url: "https://github.com/Kxwie-Studios/kiwi-guard",
    description: "Java obfuscator for JDK 21+. 21-pass ASM 9 bytecode protection with MBA arithmetic, string encryption, Mixin/Fabric/Forge protection, and verification.",
    language: "Java",
    stargazers_count: 0,
    pushed_at: "2026-12-21T13:18:00Z",
    topics: ["java", "obfuscator", "asm", "bytecode", "minecraft"]
  },
  {
    name: "kiwi-native",
    full_name: "Kxwie-Studios/kiwi-native",
    html_url: "https://github.com/Kxwie-Studios/kiwi-native",
    description: "Java-to-Native (JNI) obfuscator & compiler for JDK 17+. Transpiles JVM bytecode to C shared libraries with LZMA2 payloads, string encryption, and SHA-256 integrity.",
    language: "Java",
    stargazers_count: 0,
    pushed_at: "2026-12-23T20:22:00Z",
    topics: ["java", "jvm", "jni", "obfuscator", "compiler", "c", "asm"]
  },
  {
    name: "pe-lens",
    full_name: "Kxwie-Studios/pe-lens",
    html_url: "https://github.com/Kxwie-Studios/pe-lens",
    description: "PE32+ binary analyzer & visual GUI workstation in Rust. Entropy curves, interactive DLL-to-API graphs, hex viewer, Rich headers, imphash, and diffing.",
    language: "Rust",
    stargazers_count: 0,
    pushed_at: "2026-12-21T13:20:00Z",
    topics: ["rust", "pe32", "reverse-engineering", "gui", "binary-analysis"]
  },
  {
    name: "kiwi-vm",
    full_name: "Kxwie-Studios/kiwi-vm",
    html_url: "https://github.com/Kxwie-Studios/kiwi-vm",
    description: "Rust bytecode VM & obfuscator. Build-secret polymorphic ISA, MBA primitives, and silent tamper poison diffusion.",
    language: "Rust",
    stargazers_count: 0,
    pushed_at: "2026-12-21T01:48:00Z",
    topics: ["rust", "vm", "obfuscation", "mba"]
  },
  {
    name: "kiwi-shield",
    full_name: "Kxwie-Studios/kiwi-shield",
    html_url: "https://github.com/Kxwie-Studios/kiwi-shield",
    description: "Rust obfuscator & Windows anti-tamper crate. Compile-time CFG flattening, string encryption, PE integrity, anti-debug, and TPM attestation.",
    language: "Rust",
    stargazers_count: 0,
    pushed_at: "2026-12-21T01:48:00Z",
    topics: ["rust", "windows", "anti-tamper", "obfuscation"]
  },
  {
    name: "evalspec",
    full_name: "Kxwie-Studios/evalspec",
    html_url: "https://github.com/Kxwie-Studios/evalspec",
    description: "LLM & agent evaluation harness in Python. Deterministic JSON/schema/tool-call graders, pass@k trials, OpenAI/Ollama adapters, and CI regression diffs.",
    language: "Python",
    stargazers_count: 0,
    pushed_at: "2026-12-21T02:04:00Z",
    topics: ["python", "llm", "evals", "ai-engineering", "agents"]
  }
];
