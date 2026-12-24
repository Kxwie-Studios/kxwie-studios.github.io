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
    domain: "Java / JNI",
    version: "v2.3.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/kiwi-guard",
    releaseUrl: "https://github.com/Kxwie-Studios/kiwi-guard/releases/latest",
    quickCommand: "java -jar kiwi-guard-2.3.0.jar --in=app.jar --out=app-obf.jar --preset=strong --verify",
    summary: "22-pass Java 17+ bytecode obfuscator on ASM 9 with ConstantDynamic strings, bijective switches, nested/affine MBA, Mixin/Fabric/Quilt/NeoForge protection, and CLI presets.",
    stack: ["Java 17+", "ASM 9", "Condy / MBA"],
    details: [
      "Runs on JDK 17, 21, and 25 with Java 17+ sealed/NestMembers/module-info/Multi-Release compliance, serialization & record preservation, direct --in/--out CLI presets, and --init scaffolding.",
      "Adds Java 11+ ConstantDynamic string loading, salt-masked AES-256 key/IV reconstruction, bijective switch obfuscation, nested/affine MBA with IINC expansion, diverging live-local opaque predicates, and auto-internal invokedynamic hiding.",
      "Includes FrameworkGuard safeguarding SpongePowered @Mixin (plus inner classes), Fabric, Quilt, Forge/NeoForge mods.toml & MixinConfigs, Java agents (premain/agentmain), and SPI provider() entrypoints.",
      "Verifies every exported class via ASM CheckClassAdapter (--verify), supports deterministic --seed builds, and ships a prebuilt shaded JAR on Releases."
    ]
  },
  {
    id: "kiwi-native",
    title: "Kiwi Native",
    category: "Java-to-Native Compiler",
    domain: "Java / JNI",
    version: "v1.2.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/kiwi-native",
    releaseUrl: "https://github.com/Kxwie-Studios/kiwi-native/releases/latest",
    quickCommand: "java -jar kiwi-native-1.2.0.jar input.jar output.jar",
    summary: "Java-to-Native (JNI) compiler for JDK 17+ transpiling bytecode into C11 shared libraries with encrypted JNI metadata, C-level CFG flattening, and tamper-checked loaders.",
    stack: ["Java 17+", "C11 / JNI", "ASM 9"],
    details: [
      "Encrypts every JNI class/method/field literal in a SplitMix64 metadata pool decoded on stack with cached global handles — zero plaintext JNI symbols in the compiled .dll/.so/.dylib.",
      "Flattens translated C basic blocks behind a shuffled state-machine switch dispatcher while preserving JVM-exact StringConcatFactory, MULTIANEWARRAY, ordered try-catch-finally, and boolean/arithmetic semantics.",
      "Embeds loader layout, flags, and randomized payload path directly in ASM-patched bytecode with fail-closed SHA-256 verification, OS-level JNI_OnLoad debugger checks, reflection agent blocking, and POSIX unlink-after-load.",
      "Auto-detects zig cc (6-target cross-compile with portable jni_md.h), MSVC cl.exe, clang, or gcc with -fvisibility=hidden and passes strict HotSpot -Xcheck:jni verification on JDK 17 and 21."
    ]
  },
  {
    id: "kiwi-vm",
    title: "kiwi-vm",
    category: "Rust Bytecode VM & Obfuscator",
    domain: "Rust / Win32",
    version: "v1.2.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/kiwi-vm",
    releaseUrl: "https://github.com/Kxwie-Studios/kiwi-vm/releases/latest",
    quickCommand: "kiwi-vm = { git = \"https://github.com/Kxwie-Studios/kiwi-vm.git\", tag = \"v1.2.0\" }",
    summary: "Polymorphic Rust bytecode VM with build-secret ISA codegen, authenticated ExecutionProof sealing, virtualized control flow, and quadratic MBA.",
    stack: ["Rust", "BLAKE3", "Quadratic MBA"],
    details: [
      "KIWI_VM_BUILD_SECRET drives BLAKE3 build-time codegen for 128-bit rolling keystreams, odd multipliers, 256-byte S-boxes, opcode/register permutations, and 3-share masked domain keys.",
      "Supports control-flow virtualization (Label, Jmp, Jz, Jnz, Call, Ret on an encrypted 16-slot call stack), quadratic permutation polynomials mod 2^64, and dead-path chaff injection.",
      "Seals ExecutionProof records to ExecutionContext digests with in-loop bytecode MAC re-verification and a monotone sticky + ARX poison accumulator that silently diverges keys on tamper.",
      "Enforces KIWI_VM_REQUIRE_SECRET=1 in CI and zeroizes cryptographic contexts and intermediate buffers."
    ]
  },
  {
    id: "kiwi-shield",
    title: "kiwi-shield",
    category: "Rust Obfuscator & Anti-Tamper",
    domain: "Rust / Win32",
    version: "v1.2.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/kiwi-shield",
    releaseUrl: "https://github.com/Kxwie-Studios/kiwi-shield/releases/latest",
    quickCommand: "kiwi-shield = { git = \"https://github.com/Kxwie-Studios/kiwi-shield.git\", tag = \"v1.2.0\" }",
    summary: "Windows runtime anti-tamper and AST CFG-flattening crate with zero-unsafe macros, PE/IAT structural integrity, zero-IAT probes, and TPM attestation.",
    stack: ["Rust", "Win32 / PE32+", "TPM 2.0"],
    details: [
      "Statement-level AST CFG flattening (#[kiwi_obf], #[kiwi_obf(heavy)]) with rolling data-flow state masks, zero unsafe code, plus obf_str!, obf_bytes!, obf_wstr!, obf_cstr!, obf_u32!, obf_u64!, and opaque macros.",
      "Verifies PE structural digests, .text slack-caves, LoadConfig CFG pointers, Delay-Load & System32 PEB IAT targets, and tiered 24-byte ntdll.dll syscall stubs.",
      "Runs zero-syscall KUSER_SHARED_DATA & ProcessHeap checks, multi-thread DR0–DR3/DR7 scans, zero-IAT monitor_guard probes, and SuspendThread-resistant watchdog heartbeats.",
      "Pairs context-bound VM attestation and X25519 + ChaCha20-Poly1305 VirtualLock envelopes with kiwi-vm v1.2.0 and CNG TPM 2.0 P-256 DPoP signing."
    ]
  },
  {
    id: "pe-lens",
    title: "pe-lens",
    category: "PE32+ Analyzer & Desktop GUI",
    domain: "Analysis & AI",
    version: "v2.2.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/pe-lens",
    releaseUrl: "https://github.com/Kxwie-Studios/pe-lens/releases/latest",
    quickCommand: "pe-lens ui sample.exe",
    summary: "Memory-safe Rust PE32+ workstation with EntryPoint x86/x64 disassembly, crypto constant scanning, byte histogram/entropy curves, resources/manifest parsing, live hex paging, and YARA generation.",
    stack: ["Rust", "PE32+", "x86_64 / GUI"],
    details: [
      "Double-clicking pe-lens-windows-x86_64.exe launches a standalone desktop GUI with multi-file drag-and-drop, EntryPoint x86/x86_64 disassembly, live /api/hex full-file paging, Export HTML/JSON, and Quit.",
      "Scans for AES/SHA-256/SHA-512/BLAKE3/ChaCha20/MD5/Blowfish/CRC32 constants, plots sliding-window entropy curves + 256-bin byte histograms (Chi-Square), and graphs 10-bucket DLL-to-API capabilities.",
      "Verifies PE Optional Header CheckSums and Rich Header Rol32 checksums, parses DIR_RESOURCE (VS_VERSION_INFO, RT_MANIFEST, UAC level), LoadConfig/CET/REPRO, forwarded exports, Authenticode signers, and hidden pre-Authenticode overlays.",
      "Generates copyable and downloadable YARA rules (--yara or GUI tab), supports PE-to-PE binary diffing, and ships a standalone Windows x86_64 binary on Releases."
    ]
  },
  {
    id: "evalspec",
    title: "evalspec",
    category: "LLM & Agent Eval Harness",
    domain: "Analysis & AI",
    version: "v1.0.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/evalspec",
    releaseUrl: "https://github.com/Kxwie-Studios/evalspec/releases/latest",
    quickCommand: "python evalspec-1.0.0.pyz run suite.json --trials 5",
    summary: "Zero-dependency Python evaluation harness with structured JSON/tool-call graders, pass@k trials, Ollama/OpenAI adapters, and CI regression diffs.",
    stack: ["Python 3.11+", "LLM Evals", "Agents"],
    details: [
      "Grades model and agent runs deterministically across exact, regex, json_valid, json_schema, json_path, tool_calls (ordered/forbidden + args), latency, and token limits.",
      "Runs concurrent multi-trial evaluations to measure pass@k reliability and p50/p95 latencies across OpenAI-compatible APIs, local Ollama models, or offline mock suites.",
      "Compares baseline and candidate JSON reports via evalspec diff --fail-on-regression for automated CI gating.",
      "Ships a portable single-file evalspec-1.0.0.pyz executable on Releases plus a reverse-engineering triage benchmark built around pe-lens JSON outputs."
    ]
  },
  {
    id: "kiwi-tweaks",
    title: "Kiwi Tweaks",
    category: "Windows Optimization",
    domain: "Rust / Win32",
    version: "Active",
    role: "Owner & Maintainer",
    wide: true,
    repoUrl: "https://github.com/Kxwie-Studios",
    releaseUrl: null,
    quickCommand: null,
    summary: "Windows latency and performance optimization tool built around auditability, reversible presets, and reproducible benchmark baselines.",
    stack: ["Windows Internals", "PowerShell", "Performance"],
    details: [
      "Targets measurable input-latency and frame-pacing improvements without breaking core OS stability or Windows updates.",
      "Structured as transparent, reversible configuration presets so every system adjustment can be inspected and reverted cleanly.",
      "Continuously maintained with diagnostic workflows and reproducible benchmark baselines."
    ]
  }
];

export const focusAreas = [
  {
    index: "01",
    icon: "shield",
    title: "Reverse Engineering & Obfuscation",
    summary: "Hardening compiled binaries and dissecting executables from JVM bytecode and PE32+ structures down to x86_64 instructions.",
    skills: ["ASM 9", "C11 / JNI", "PE32+", "Polymorphic VMs", "AST CFG Flatten", "Quadratic MBA"]
  },
  {
    index: "02",
    icon: "cpu",
    title: "Systems & Windows Security",
    summary: "Low-level native tooling across Win32/NT internals, PE/IAT memory integrity, zero-IAT resolvers, and hardware attestation.",
    skills: ["Rust", "Java 17+", "Win32 / PEB", "TPM 2.0", "ntdll / ETW", "Windows Tuning"]
  },
  {
    index: "03",
    icon: "nodes",
    title: "Applied AI Engineering",
    summary: "Deterministic LLM evaluation pipelines, agent tool-call grading, structured outputs, and reproducible local inference.",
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

export const repoReleases = {
  "kiwi-guard": "v2.3.0",
  "kiwi-native": "v1.2.0",
  "kiwi-vm": "v1.2.0",
  "kiwi-shield": "v1.2.0",
  "pe-lens": "v2.2.0",
  "evalspec": "v1.0.0"
};

export const fallbackRepositories = [
  {
    name: "kiwi-guard",
    full_name: "Kxwie-Studios/kiwi-guard",
    html_url: "https://github.com/Kxwie-Studios/kiwi-guard",
    description: "Java obfuscator for JDK 17+. 22-pass ASM 9 protection with ConstantDynamic strings, bijective switches, nested/affine MBA, Mixin/Fabric/Quilt/NeoForge protection, and CLI presets.",
    language: "Java",
    stargazers_count: 0,
    pushed_at: "2026-12-24T12:42:00Z",
    topics: ["java", "obfuscator", "asm", "bytecode", "minecraft"]
  },
  {
    name: "kiwi-native",
    full_name: "Kxwie-Studios/kiwi-native",
    html_url: "https://github.com/Kxwie-Studios/kiwi-native",
    description: "Java-to-Native (JNI) obfuscator & compiler for JDK 17+. Encrypted JNI metadata pool, C-level CFG flattening, LZMA2 payloads, and OS/JVM anti-debug loaders.",
    language: "Java",
    stargazers_count: 0,
    pushed_at: "2026-12-24T12:42:00Z",
    topics: ["java", "jvm", "jni", "obfuscator", "compiler", "c", "asm"]
  },
  {
    name: "pe-lens",
    full_name: "Kxwie-Studios/pe-lens",
    html_url: "https://github.com/Kxwie-Studios/pe-lens",
    description: "PE32+ reverse-engineering workstation in pure safe Rust. EntryPoint x86/x64 disasm, crypto scanner, byte histogram/entropy curves, resources/manifests, live hex browser, and YARA generation.",
    language: "Rust",
    stargazers_count: 0,
    pushed_at: "2026-12-24T12:42:00Z",
    topics: ["rust", "pe32", "reverse-engineering", "gui", "binary-analysis"]
  },
  {
    name: "kiwi-vm",
    full_name: "Kxwie-Studios/kiwi-vm",
    html_url: "https://github.com/Kxwie-Studios/kiwi-vm",
    description: "Rust bytecode VM & obfuscator. Build-secret polymorphic ISA, MBA primitives, and silent tamper poison diffusion.",
    language: "Rust",
    stargazers_count: 0,
    pushed_at: "2026-12-23T20:35:00Z",
    topics: ["rust", "vm", "obfuscation", "mba"]
  },
  {
    name: "kiwi-shield",
    full_name: "Kxwie-Studios/kiwi-shield",
    html_url: "https://github.com/Kxwie-Studios/kiwi-shield",
    description: "Rust obfuscator & Windows anti-tamper crate. Compile-time CFG flattening, string encryption, PE integrity, anti-debug, and TPM attestation.",
    language: "Rust",
    stargazers_count: 0,
    pushed_at: "2026-12-24T01:44:00Z",
    topics: ["rust", "windows", "anti-tamper", "obfuscation"]
  },
  {
    name: "evalspec",
    full_name: "Kxwie-Studios/evalspec",
    html_url: "https://github.com/Kxwie-Studios/evalspec",
    description: "LLM & agent evaluation harness in Python. Deterministic JSON/schema/tool-call graders, pass@k trials, OpenAI/Ollama adapters, and CI regression diffs.",
    language: "Python",
    stargazers_count: 0,
    pushed_at: "2026-12-21T02:06:00Z",
    topics: ["python", "llm", "evals", "ai-engineering", "agents"]
  }
];
