export const profile = {
  name: "Lukas Seidl",
  location: "Salzburg, Austria",
  email: "lukas.seidl1304@icloud.com",
  githubUsername: "Kxwie-Studios",
  githubUrl: "https://github.com/Kxwie-Studios",
  kiwiTweaksUrl: "https://kiwitweaks.net",
  bio: "Systems, reverse engineering, and applied AI developer in Salzburg. Creator of KiwiTweaks (kiwitweaks.net) — a native Rust & Win32 Windows optimization suite — alongside open-source Java/JNI & Rust obfuscators, PE32+ analysis tooling, and LLM evaluation harnesses."
};

export const featuredProjects = [
  {
    id: "kiwi-tweaks",
    repoName: "kiwitweaks-releases",
    title: "KiwiTweaks",
    category: "Flagship Windows Suite",
    domain: "Rust / Win32",
    version: "v2.5.0",
    role: "Creator & Maintainer",
    flagship: true,
    logoSrc: "./assets/kiwi-logo.svg",
    previewSrc: "./assets/kiwitweaks-preview.webp",
    previewCaption: "Tauri v2 + Rust Desktop · Live telemetry & hardware-matched presets",
    websiteUrl: "https://kiwitweaks.net",
    repoUrl: "https://github.com/Kxwie-Studios/kiwitweaks-releases",
    releaseUrl: "https://github.com/Kxwie-Studios/kiwitweaks-releases/releases/tag/v2.5.0",
    quickCommand: null,
    summary: "Native Windows 10 & 11 optimization suite built with Rust, Tauri v2, React 19, Next.js 16, and Cloudflare Workers. Ships 358 hardware-filtered reversible tweaks, live AMI Aptio IV/V BIOS tuning, PCIe MSI-X & IRQ System Lab, 38 Auto Game-Launch profiles, and local SQLite + VSS rollback.",
    specs: [
      { v: "358 Tweaks", k: "134 Free · 224 Premium" },
      { v: "AMI Aptio BIOS", k: "Live NVRAM + Universal" },
      { v: "38 Game Profiles", k: "0.50ms Auto-Boost" },
      { v: "SQLite + VSS", k: "1-click stock rollback" }
    ],
    stack: ["Rust / Tauri v2", "Win32 / UEFI", "React 19", "Next.js 16", "Cloudflare Workers"],
    details: [
      "Native Win32 Rust engine (kiwi-engine) executes Registry, Service, PowerCfg, Netsh, BCD, IFEO, and NVAPI DRS changes with hardware-matched filtering across Intel hybrid, AMD X3D, NVIDIA/AMD GPUs, and Windows 10/11 builds.",
      "Live BIOS & UEFI Optimizer supports direct NVRAM diff & apply with automatic stock backups on AMI Aptio IV/V desktop boards plus Universal Firmware Mode on all PCs, keeping Secure Boot, TPM 2.0, and HVCI intact for Vanguard & FACEIT AC.",
      "Includes System Lab (per-device PCIe MSI-X enablement, CPU core IRQ affinity pinning, timer jitter sampling), Auto Game-Launch Boost across 38 competitive titles, Windows Update Drift Shield, 23 Windows repairs, 16 app optimizers, and native resvg before/after benchmark cards.",
      "Backed by a transactional WAL SQLite rollback journal + native VSS SRSetRestorePointW restore points, hardened in production with kiwi-vm & kiwi-shield, and powered by a Next.js 16 storefront + Cloudflare Workers (Hono/Drizzle/PostgreSQL) API & discord.js v14 bot."
    ]
  },
  {
    id: "pe-lens",
    repoName: "pe-lens",
    title: "pe-lens",
    category: "PE32+ Workstation & GUI",
    domain: "Analysis & AI",
    version: "v2.3.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/pe-lens",
    releaseUrl: "https://github.com/Kxwie-Studios/pe-lens/releases/tag/v2.3.0",
    quickCommand: "pe-lens ui sample.exe",
    summary: "Memory-safe Rust PE32+ reverse-engineering workstation with x86/x64/ARM64 EntryPoint disassembly + IAT symbol resolution, interactive SVG CFG graph, .NET CLR metadata inspection, live wildcard pattern search, batch triage, and YARA export.",
    stack: ["Rust", "PE32+ / .NET", "x86_64 / ARM64", "CFG SVG"],
    details: [
      "Decodes x86, x86_64, and ARM64 EntryPoint instructions with RIP-relative/absolute IAT resolution (IAT -> DLL!Func) and builds an interactive clickable EntryPoint Basic-Block CFG SVG inside the browser workstation.",
      "Parses .NET CLR BSJB metadata headers, stream tables, entry tokens, RSDS PDB GUID/age, VS_VERSION_INFO, RT_MANIFEST/UAC levels, LoadConfig/CET/REPRO, forwarded exports, Authenticode signers, and hidden pre-Authenticode overlays.",
      "Supports live wildcard hex, ASCII, and UTF-16LE/BE binary pattern search (GET /api/search), in-place full-file hex paging, per-session X-PE-Lens-Token CSRF protection, multi-file GUI drag-and-drop, and pe-lens batch triage.",
      "Generates copyable and downloadable YARA rules with $ep at pe.entry_point rel32 wildcards, computes Mandiant-compliant ordinal imphash, diffs PE-to-PE binaries, and ships a standalone Windows x86_64 binary on Releases."
    ]
  },
  {
    id: "kiwi-guard",
    repoName: "kiwi-guard",
    title: "Kiwi Guard",
    category: "Java Obfuscator",
    domain: "Java / JNI",
    version: "v2.4.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/kiwi-guard",
    releaseUrl: "https://github.com/Kxwie-Studios/kiwi-guard/releases/tag/v2.4.0",
    quickCommand: "java -jar kiwi-guard-2.4.0.jar --in=app.jar --out=app-obf.jar --preset=strong --verify",
    summary: "22-pass Java 17+ bytecode obfuscator on ASM 9 with lazy jrt:/ resolution, ConstantDynamic strings, state-machine CFF, position-dependent indy ciphers, Quilt/Fabric/NeoForge/Mixin protection, and ProGuard stack-trace retracing.",
    stack: ["Java 17+", "ASM 9", "Condy / MBA"],
    details: [
      "Uses O(1) indexed mappings and lazy jrt:/ JDK resolution (~5x faster startup) while preserving sealed classes, NestMembers, module-info, Multi-Release JARs, records, and Kotlin/parameter annotations.",
      "Includes salt-coupled ConstantDynamic strings, 32-bit position-dependent stream ciphers for ReferenceObfuscation, state-machine GOTO exit rewriting in ControlFlowFlattening, transitive BFS diamond-interface salting, and deterministic --seed runs.",
      "Auto-protects SpongePowered @Mixin, Fabric, Quilt (quilt.mod.json), Forge/NeoForge mods.toml, Java agents, SPI providers, and native/KiwiNativeLoader bridges — chaining cleanly into Kiwi Native v1.3.0.",
      "Ships ProGuard stack-trace retracing (--retrace --mapOut), ASM CheckClassAdapter verification (--verify), cross-OS CI on JDK 17/21/25, and a prebuilt shaded JAR on Releases."
    ]
  },
  {
    id: "kiwi-native",
    repoName: "kiwi-native",
    title: "Kiwi Native",
    category: "Java-to-Native Compiler",
    domain: "Java / JNI",
    version: "v1.3.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/kiwi-native",
    releaseUrl: "https://github.com/Kxwie-Studios/kiwi-native/releases/tag/v1.3.0",
    quickCommand: "java -jar kiwi-native-1.3.0.jar input.jar output.jar",
    summary: "Java-to-Native (JNI) compiler for JDK 17+ transpiling bytecode into parallel C11 translation units with atomic global JNI caches, loop frame compaction, indy/condy bridges, runtime-keyed CFG flattening, and tamper-checked loaders.",
    stack: ["Java 17+", "C11 / JNI", "Multi-TU"],
    details: [
      "Replaces racy JNI cache writes with cross-compiler atomic kn_ptr_load/cas/swap, releases global refs in JNI_OnUnload, and compacts JNI local frames on loop backedges (kn_compact_frame) so heavy loops never overflow HotSpot ref tables.",
      "Emits same-class private $kn_cd_*/$kn_id_* bridges for ConstantDynamic and non-concat INVOKEDYNAMIC, enabling end-to-end Kiwi Guard v2.4.0 --preset=strong -> Kiwi Native v1.3.0 chaining verified under -Xcheck:jni on JDK 17 and 21.",
      "Guards NEWARRAY/ANEWARRAY against negative sizes, interns LDC strings via kn_intern, couples metadata decryption and C switch dispatch to runtime kn_rt_key/kn_flow_mask, and extracts libraries with owner-only 0700 permissions.",
      "Splits generated C across parallel translation units (kn_unit_*.c) with MSVC /MT /MP, clang, gcc, or zig cc pinned to Linux glibc 2.17, and passes CI across Linux and Windows on JDK 17, 21 & 25."
    ]
  },
  {
    id: "kiwi-vm",
    repoName: "kiwi-vm",
    title: "kiwi-vm",
    category: "Rust Bytecode VM & Obfuscator",
    domain: "Rust / Win32",
    version: "v1.3.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/kiwi-vm",
    releaseUrl: "https://github.com/Kxwie-Studios/kiwi-vm/releases/tag/v1.3.0",
    quickCommand: "kiwi-vm = { git = \"https://github.com/Kxwie-Studios/kiwi-vm.git\", tag = \"v1.3.0\" }",
    summary: "Polymorphic Rust bytecode VM with 30-slot v2 policies, cryptographic key-release primitives, Dijkstra CFG step floors, build-secret ISA codegen, quadratic MBA, and silent ARX tamper diffusion.",
    stack: ["Rust", "BLAKE3", "Quadratic MBA"],
    details: [
      "KIWI_VM_BUILD_SECRET drives BLAKE3 build-time codegen for 128-bit rolling keystreams, odd multipliers, 256-byte S-boxes, opcode/register permutations, and 3-share masked domain keys.",
      "Upgrades policy execution to 30-slot v2 policies with key-release primitives (derive_release_key, seal_release_digest), Dijkstra shortest-path CFG step floors, and hardened x64 prologue scanning.",
      "Seals ExecutionProof records to ExecutionContext digests with in-loop bytecode MAC re-verification and a monotone sticky + ARX poison accumulator that silently diverges keys on tamper without error branches.",
      "Powers production runtime policy execution in KiwiTweaks, enforces KIWI_VM_REQUIRE_SECRET=1 in CI, zeroizes cryptographic contexts, and passes 28/28 tests in debug and release."
    ]
  },
  {
    id: "kiwi-shield",
    repoName: "kiwi-shield",
    title: "kiwi-shield",
    category: "Rust Obfuscator & Anti-Tamper",
    domain: "Rust / Win32",
    version: "v1.3.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/kiwi-shield",
    releaseUrl: "https://github.com/Kxwie-Studios/kiwi-shield/releases/tag/v1.3.0",
    quickCommand: "kiwi-shield = { git = \"https://github.com/Kxwie-Studios/kiwi-shield.git\", tag = \"v1.3.0\" }",
    summary: "Windows runtime anti-tamper and zero-unsafe AST CFG-flattening crate with LdrLockLoaderLock PEB pinning, Segment Heap guards, Zeroizing string macros, persistent KiwiVm attestation, Trailer v2, and TPM 2.0 DPoP.",
    stack: ["Rust", "Win32 / PE32+", "TPM 2.0"],
    details: [
      "Provides statement-level AST CFG flattening (#[kiwi_obf], #[kiwi_obf(heavy)]) with rolling data-flow state masks, zero unsafe code, plus Zeroizing obf_str!/obf_bytes!/obf_wstr!/obf_cstr! and opaque macros.",
      "Pins transient DLLs under LdrLockLoaderLock via LdrAddRefDll/LdrUnloadDll, verifies LDRP_PROCESS_ATTACH_CALLED, guards Segment Heap flags, and hashes PE/IAT/LoadConfig/ntdll.dll syscall stubs.",
      "Runs zero-syscall KUSER_SHARED_DATA checks, multi-thread DR0-DR3/DR7 scans, zero-IAT monitor_guard probes, and SuspendThread-resistant watchdog heartbeats.",
      "Pairs persistent KiwiVm attestation, Trailer v2, and X25519 + ChaCha20-Poly1305 VirtualLock envelopes with kiwi-vm v1.3.0 and CNG TPM 2.0 P-256 DPoP signing (42/42 tests green in debug & release)."
    ]
  },
  {
    id: "evalspec",
    repoName: "evalspec",
    title: "evalspec",
    category: "LLM & Agent Eval Harness",
    domain: "Analysis & AI",
    version: "v2.0.0",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/evalspec",
    releaseUrl: "https://github.com/Kxwie-Studios/evalspec/releases/tag/v2.0.0",
    quickCommand: "python evalspec-2.0.0.pyz run suite.json --trials 5 --cache eval.db --html report.html",
    summary: "Zero-dependency Python evaluation harness with native OpenAI/Anthropic/Gemini/Ollama adapters, multi-turn mock-tool agent loops, USD cost caps, WAL SQLite caching, JSONL/CSV datasets, and single-file HTML dashboards.",
    stack: ["Python 3.11+", "LLM Evals", "Multi-Turn Agents"],
    details: [
      "Runs native OpenAI-compatible, Anthropic Messages, Google Gemini, Ollama, and keyless localhost adapters with 429/5xx exponential backoff retries and per-trial error isolation.",
      "Supports multi-turn agent tool loops (max_turns, mock_tools), llm_judge rubric grading, JSONL/CSV external datasets with {{var}} templates, and strict bool-vs-int schema/path/tool graders.",
      "Tracks USD token costs (max_cost_usd budget caps), caches deterministic responses in thread-safe WAL SQLite (--cache), computes pass@k / pass^k / linear p50 & p95 across (case, trial) workers.",
      "Generates standalone interactive dark/light HTML Run and Diff dashboards (--html), GitHub Step Summaries (--github-summary), and ships a zero-dep evalspec-2.0.0.pyz executable on Releases."
    ]
  }
];

export const workbenchTabs = [
  {
    id: "kiwitweaks",
    projectId: "kiwi-tweaks",
    label: "KiwiTweaks",
    title: "Full-Stack Native Windows Optimization Architecture",
    subtitle: "Monorepo spanning Rust Win32 crates, Tauri v2 desktop, Next.js 16 storefront & Cloudflare Workers",
    metrics: [
      { k: "Catalog", v: "358 tweaks (0 conflicts)" },
      { k: "Game Mode", v: "38 titles · 0.50ms" },
      { k: "BIOS Engine", v: "AMI Aptio + Universal" },
      { k: "Rollback", v: "WAL SQLite + VSS" }
    ],
    layers: [
      {
        stage: "Desktop UI · Tauri v2 + React 19",
        badge: "DESKTOP",
        state: "ok",
        detail: "Hardware telemetry, BIOS Current → Target diffs, System Lab MSI-X controls, Auto-Boost & Drift Shield."
      },
      {
        stage: "Native Engine · kiwi-engine + kiwi-bench",
        badge: "RUST / WIN32",
        state: "ok",
        detail: "Direct Win32 Registry/Service/PowerCfg/BCD/IFEO/NVAPI DRS executor, WAL SQLite rollback, VSS restore points & resvg PNG cards."
      },
      {
        stage: "Runtime Defense · kiwi-vm + kiwi-shield",
        badge: "HARDENED",
        state: "ok",
        detail: "Polymorphic bytecode VM policy proofs, Ed25519 .text integrity trailer, anti-debug & TPM 2.0 DPoP attestation."
      },
      {
        stage: "Web & Cloud · Next.js 16 + Cloudflare Workers",
        badge: "KIWITWEAKS.NET",
        state: "ok",
        detail: "Storefront, /b/[shortId] verified benchmark OG cards, Hono + Drizzle PostgreSQL/Hyperdrive API & discord.js v14 bot."
      }
    ]
  },
  {
    id: "pe-lens",
    projectId: "pe-lens",
    label: "pe-lens",
    title: "PE32+ EntryPoint Disassembly, CFG & YARA",
    subtitle: "Live snapshot from C:\\Windows\\System32\\notepad.exe — zero-unsafe Rust parser",
    metrics: [
      { k: "Architecture", v: "AMD64 (PE32+)" },
      { k: "Entry RVA", v: "0x00024600" },
      { k: "Sections", v: "7 (.text 6.32b)" },
      { k: "Imphash", v: "Mandiant ordinal" }
    ],
    subViews: {
      disasm: [
        "0x140024600  48 83 ec 28              sub   rsp, 0x28",
        "0x140024604  e8 3f 00 00 00           call  0x140024648        ; __security_init_cookie",
        "0x140024609  48 83 c4 28              add   rsp, 0x28",
        "0x14002460d  e9 8e fe ff ff           jmp   0x1400244a0        ; __scrt_common_main_seh",
        "0x140024648  48 8b 05 f1 a3 01 00     mov   rax, [rip+0x1a3f1] ; IAT -> KERNEL32.dll!GetSystemTimeAsFileTime",
        "0x14002464f  ff 15 e3 a3 01 00        call  [rip+0x1a3e3]      ; IAT -> KERNEL32.dll!GetCurrentProcessId"
      ],
      cfg: [
        "BB_0 [0x140024600..0x140024612]  size=18B  out -> [CALL 0x140024648, JMP 0x1400244a0]",
        "BB_1 [0x140024648..0x14002466a]  size=34B  out -> [RET]  calls: GetSystemTimeAsFileTime, GetCurrentProcessId",
        "BB_2 [0x1400244a0..0x1400244e2]  size=66B  out -> [JNE 0x140024510, FALL 0x1400244e2]",
        "BB_3 [0x140024510..0x14002454c]  size=60B  out -> [CALL __scrt_initialize_crt, JMP 0x140024580]"
      ],
      yara: [
        "import \"pe\"",
        "rule pe_lens_notepad_ep {",
        "  meta:",
        "    generator = \"pe-lens v2.3.0\"",
        "    imphash   = \"a93c74f1e2806d0c41e1b63b9e84a912\"",
        "  strings:",
        "    $ep  = { 48 83 EC 28 E8 ?? ?? ?? ?? 48 83 C4 28 E9 ?? ?? ?? ?? }",
        "    $pdb = \"notepad.pdb\" ascii nocase",
        "  condition:",
        "    uint16(0) == 0x5A4D and $ep at pe.entry_point and 1 of ($pdb*)",
        "}"
      ]
    },
    entropy: [
      { name: ".text", val: 6.32, flag: "RX" },
      { name: ".rdata", val: 5.18, flag: "R" },
      { name: ".data", val: 2.94, flag: "RW" },
      { name: ".rsrc", val: 7.41, flag: "R (Icons)" }
    ]
  },
  {
    id: "java-chain",
    projectId: "kiwi-native",
    label: "Guard → Native",
    title: "Dual-Layer JVM Bytecode → C11 JNI Pipeline",
    subtitle: "Verified end-to-end on JDK 17 & JDK 21 with HotSpot -Xcheck:jni",
    metrics: [
      { k: "Guard Passes", v: "22 in 101ms" },
      { k: "C11 Units", v: "5 parallel TUs" },
      { k: "Payload LZMA2", v: "184K → 71.3K" },
      { k: "JNI Check", v: "JDK 17 & 21 OK" }
    ],
    stages: [
      {
        label: "1. Kiwi Guard v2.4.0 Bytecode",
        code: [
          "LDC ConstantDynamic(\"a\", \"Ljava/lang/String;\", bsm=CondyDecrypt, salt=0x7a91)",
          "INVOKEDYNAMIC r0(String,int) -> bsm=RefCipher(stream=0x3f2c9a11)",
          "ILOAD 2 ; BIPUSH 13 ; IXOR ; ILOAD 2 ; BIPUSH 13 ; IAND ; ICONST_1 ; ISHL ; IADD",
          "TABLESWITCH (bijective state map -> flattened dispatcher)"
        ]
      },
      {
        label: "2. Kiwi Native v1.3.0 Generated C11",
        code: [
          "(*env)->PushLocalFrame(env, 64);",
          "for (;;) { switch (_st ^ _sk ^ kn_flow_mask) {",
          "  case 0x41d29e17U: /* atomic handle cache + loop compaction */",
          "    jclass c = kn_ptr_load(&kn_cls[3]);",
          "    kn_compact_frame(env, _locals, 0x0003u, 64);",
          "    _st = 0x8b14c02aU ^ _sk ^ kn_flow_mask; break;",
          "} }"
        ]
      }
    ]
  },
  {
    id: "rust-shield",
    projectId: "kiwi-shield",
    label: "vm ↔ shield",
    title: "Interactive Tamper Diffusion & Key-Release Pipeline",
    subtitle: "Toggle tamper simulation to inspect fail-closed ARX poison propagation",
    metrics: [
      { k: "VM Policy", v: "30-slot v2" },
      { k: "CFG Floor", v: "Dijkstra >= 32" },
      { k: "Macro Unsafe", v: "0 lines" },
      { k: "Test Suite", v: "70/70 green" }
    ],
    cleanSteps: [
      { stage: "PE / IAT / PEB Probe", state: "ok", detail: "LdrLockLoaderLock walk clean · .text digest matches · 0 DR0-DR3 hooks" },
      { stage: "kiwi-vm v1.3 Policy", state: "ok", detail: "30-slot v2 bytecode MAC verified · sticky poison = 0x0000000000000000" },
      { stage: "Key-Release Proof", state: "ok", detail: "derive_release_key -> 9c4f...e81a (matches ExecutionContext digest)" },
      { stage: "VirtualLock Envelope", state: "ok", detail: "X25519 + ChaCha20-Poly1305 unsealed · TPM 2.0 P-256 DPoP valid" }
    ],
    tamperedSteps: [
      { stage: "PE / IAT / PEB Probe", state: "warn", detail: "Inline JMP trampoline detected at ntdll prologue · poison bit OR'd silently" },
      { stage: "kiwi-vm v1.3 Policy", state: "warn", detail: "No error branch taken · ARX poison diffuses into rolling VM state (0x91e4...)" },
      { stage: "Key-Release Proof", state: "fail", detail: "derive_release_key -> 3a01...b7c2 (diverges silently from server key)" },
      { stage: "VirtualLock Envelope", state: "fail", detail: "ChaCha20-Poly1305 tag mismatch -> Err(DecryptionFailed) · key zeroized" }
    ]
  },
  {
    id: "evalspec",
    projectId: "evalspec",
    label: "evalspec",
    title: "Deterministic CI Regression Diff & Cost Gate",
    subtitle: "Baseline vs Candidate multi-turn tool-calling run (stdlib-only Python)",
    metrics: [
      { k: "Pass^5 Rate", v: "92.0% → 86.0%" },
      { k: "Latency p50", v: "640ms → 510ms" },
      { k: "Run Cost", v: "$0.0042 → $0.0031" },
      { k: "CI Gate", v: "FAIL (1 regr.)" }
    ],
    cases: [
      { id: "pe_triage_packed_upx", base: "5/5", cand: "5/5", delta: "0%", p50: "480ms", status: "pass" },
      { id: "yara_rule_valid_syntax", base: "5/5", cand: "5/5", delta: "0%", p50: "510ms", status: "pass" },
      { id: "agent_multi_turn_lookup", base: "5/5", cand: "3/5", delta: "-40%", p50: "690ms", status: "regr", trace: "AssertionError: tool_calls[1].name expected 'search_bytes', got 'dump_hex' (trial 2, 4)" },
      { id: "json_schema_strict_bool", base: "4/5", cand: "5/5", delta: "+20%", p50: "420ms", status: "improved" }
    ]
  }
];

export const focusAreas = [
  {
    index: "01",
    icon: "shield",
    title: "Reverse Engineering & Obfuscation",
    summary: "Hardening compiled binaries and dissecting executables from JVM bytecode and PE32+ structures down to x86_64 and ARM64 instructions.",
    skills: ["ASM 9", "C11 / JNI", "PE32+ / .NET", "Polymorphic VMs", "AST CFG Flatten", "Quadratic MBA"]
  },
  {
    index: "02",
    icon: "cpu",
    title: "Windows Systems & Full-Stack",
    summary: "Native Win32/UEFI performance engineering, PE/IAT memory integrity, TPM 2.0 attestation, Tauri v2 desktop apps, and edge cloud backends.",
    skills: ["Rust / Tauri v2", "Win32 / UEFI", "PCIe MSI-X", "TPM 2.0", "Next.js 16", "Cloudflare Workers"]
  },
  {
    index: "03",
    icon: "nodes",
    title: "Applied AI Engineering",
    summary: "Deterministic LLM evaluation pipelines, multi-turn agent tool-call grading, cost-capped CI regression gates, and local inference.",
    skills: ["Python", "LLM Evals", "Agent Loops", "JSON Schema", "SQLite WAL", "CI Gating"]
  }
];

export const rigorPractices = [
  {
    label: "Memory Safety",
    value: "Zero unsafe",
    detail: "pe-lens and kiwi-obf-macro enforce zero unsafe blocks with clippy -D warnings"
  },
  {
    label: "JNI Verification",
    value: "-Xcheck:jni",
    detail: "kiwi-native tested under strict HotSpot JNI checks across JDK 17, 21 & 25"
  },
  {
    label: "Red-Team Suites",
    value: "Debug + Release",
    detail: "kiwi-vm and kiwi-shield run adversarial tamper & DLL-race tests in --release"
  },
  {
    label: "Rollback Safety",
    value: "SQLite + VSS",
    detail: "KiwiTweaks snapshots every registry, service & BIOS value before writing"
  }
];

export const certificates = [
  {
    id: "cert-re",
    track: "Reverse Engineering",
    title: "Binary Analysis & Reverse Engineering",
    scope: "x86_64/ARM64 disassembly, PE32+ & .NET internals, packer entropy triage, and static/dynamic deobfuscation.",
    topics: ["x86_64 / ARM64", "PE32+", "Static RE"],
    issuer: "",
    status: "in-progress",
    statusLabel: "Active track",
    date: "2026",
    credentialUrl: null,
    notes: "Active specialization track paired with shipped work on pe-lens, Kiwi Guard, and Kiwi Native covering PE32+ loader internals, CFG reconstruction, and deobfuscation."
  },
  {
    id: "cert-ai",
    track: "AI Engineering",
    title: "Applied AI & LLM Systems",
    scope: "Deterministic evaluation harnesses, multi-turn agent trajectories, cost accounting, and local inference.",
    topics: ["LLM Evals", "Agents", "Python"],
    issuer: "",
    status: "in-progress",
    statusLabel: "Active track",
    date: "2026",
    credentialUrl: null,
    notes: "Active specialization track backed by evalspec v2.0 covering provider adapters, mock-tool agent loops, SQLite caching, and regression gating."
  },
  {
    id: "cert-sec",
    track: "Systems Security",
    title: "Windows Internals & Hardening",
    scope: "Win32/NT internals, PEB/IAT integrity, PCIe MSI-X & UEFI NVRAM, Segment Heap behavior, and TPM 2.0 attestation.",
    topics: ["Win32 / NT", "UEFI / BIOS", "TPM 2.0"],
    issuer: "",
    status: "planned",
    statusLabel: "Planned",
    date: "Upcoming",
    credentialUrl: null,
    notes: "Planned certification track aligned with KiwiTweaks, kiwi-shield, and kiwi-vm across Windows runtime defense, firmware safety, and cryptographic device identity."
  }
];

export const fallbackRepositories = [
  {
    name: "pe-lens",
    full_name: "Kxwie-Studios/pe-lens",
    html_url: "https://github.com/Kxwie-Studios/pe-lens",
    description: "PE32+ reverse-engineering workstation in pure safe Rust. EntryPoint x86/x64/ARM64 disasm + CFG SVG, .NET CLR metadata, live pattern search, and YARA export.",
    language: "Rust",
    stargazers_count: 0,
    pushed_at: "2026-12-24T19:04:22Z",
    topics: ["rust", "pe32", "reverse-engineering", "gui", "binary-analysis"],
    latest_release: {
      tag: "v2.3.0",
      url: "https://github.com/Kxwie-Studios/pe-lens/releases/tag/v2.3.0",
      asset_name: "pe-lens-windows-x86_64.exe",
      asset_url: "https://github.com/Kxwie-Studios/pe-lens/releases/download/v2.3.0/pe-lens-windows-x86_64.exe",
      asset_size: 1317888,
      downloads: 1
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/pe-lens/actions" }
  },
  {
    name: "kiwi-guard",
    full_name: "Kxwie-Studios/kiwi-guard",
    html_url: "https://github.com/Kxwie-Studios/kiwi-guard",
    description: "Java obfuscator for JDK 17+. 22-pass ASM 9 protection with Condy strings, bijective switches, MBA, Quilt/Fabric/NeoForge/Mixin guards, and ProGuard retrace.",
    language: "Java",
    stargazers_count: 0,
    pushed_at: "2026-12-24T19:15:03Z",
    topics: ["java", "obfuscator", "asm", "bytecode", "minecraft"],
    latest_release: {
      tag: "v2.4.0",
      url: "https://github.com/Kxwie-Studios/kiwi-guard/releases/tag/v2.4.0",
      asset_name: "kiwi-guard-2.4.0.jar",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-guard/releases/download/v2.4.0/kiwi-guard-2.4.0.jar",
      asset_size: 1038992,
      downloads: 0
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-guard/actions" }
  },
  {
    name: "kiwi-native",
    full_name: "Kxwie-Studios/kiwi-native",
    html_url: "https://github.com/Kxwie-Studios/kiwi-native",
    description: "Java-to-Native (JNI) compiler for JDK 17+. Atomic JNI handle pool, loop frame compaction, indy/condy bridges, C CFG flattening, and multi-TU native builds.",
    language: "Java",
    stargazers_count: 0,
    pushed_at: "2026-12-24T19:24:46Z",
    topics: ["java", "jvm", "jni", "obfuscator", "compiler", "c", "asm"],
    latest_release: {
      tag: "v1.3.0",
      url: "https://github.com/Kxwie-Studios/kiwi-native/releases/tag/v1.3.0",
      asset_name: "kiwi-native-1.3.0.jar",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-native/releases/download/v1.3.0/kiwi-native-1.3.0.jar",
      asset_size: 499974,
      downloads: 0
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-native/actions" }
  },
  {
    name: "kiwi-vm",
    full_name: "Kxwie-Studios/kiwi-vm",
    html_url: "https://github.com/Kxwie-Studios/kiwi-vm",
    description: "Rust bytecode VM & obfuscator. Build-secret polymorphic ISA, 30-slot v2 policies, key-release proofs, Dijkstra CFG floor, and silent tamper diffusion.",
    language: "Rust",
    stargazers_count: 0,
    pushed_at: "2026-12-24T18:45:18Z",
    topics: ["rust", "vm", "obfuscation", "mba"],
    latest_release: {
      tag: "v1.3.0",
      url: "https://github.com/Kxwie-Studios/kiwi-vm/releases/tag/v1.3.0",
      asset_name: null,
      asset_url: null,
      asset_size: 0,
      downloads: 0
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-vm/actions" }
  },
  {
    name: "kiwi-shield",
    full_name: "Kxwie-Studios/kiwi-shield",
    html_url: "https://github.com/Kxwie-Studios/kiwi-shield",
    description: "Rust obfuscator & Windows anti-tamper crate. Zero-unsafe AST CFG flattening, PE/IAT/PEB integrity, Segment Heap & syscall checks, and TPM 2.0 attestation.",
    language: "Rust",
    stargazers_count: 0,
    pushed_at: "2026-12-24T19:33:00Z",
    topics: ["rust", "windows", "anti-tamper", "obfuscation"],
    latest_release: {
      tag: "v1.3.0",
      url: "https://github.com/Kxwie-Studios/kiwi-shield/releases/tag/v1.3.0",
      asset_name: null,
      asset_url: null,
      asset_size: 0,
      downloads: 0
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-shield/actions" }
  },
  {
    name: "evalspec",
    full_name: "Kxwie-Studios/evalspec",
    html_url: "https://github.com/Kxwie-Studios/evalspec",
    description: "Zero-dependency Python LLM & agent evaluation harness. OpenAI/Anthropic/Gemini/Ollama adapters, multi-turn tool loops, USD cost caps, SQLite cache, and HTML dashboards.",
    language: "Python",
    stargazers_count: 0,
    pushed_at: "2026-12-24T19:10:04Z",
    topics: ["python", "llm", "evals", "ai-engineering", "agents"],
    latest_release: {
      tag: "v2.0.0",
      url: "https://github.com/Kxwie-Studios/evalspec/releases/tag/v2.0.0",
      asset_name: "evalspec-2.0.0.pyz",
      asset_url: "https://github.com/Kxwie-Studios/evalspec/releases/download/v2.0.0/evalspec-2.0.0.pyz",
      asset_size: 113347,
      downloads: 0
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/evalspec/actions" }
  },
  {
    name: "kiwitweaks-releases",
    full_name: "Kxwie-Studios/kiwitweaks-releases",
    html_url: "https://github.com/Kxwie-Studios/kiwitweaks-releases",
    description: "Official compiled Windows installers and SHA-256 checksums for KiwiTweaks (kiwitweaks.net).",
    language: "Other",
    stargazers_count: 0,
    pushed_at: "2026-12-24T19:02:55Z",
    topics: ["windows", "optimization", "kiwitweaks"],
    latest_release: {
      tag: "v2.5.0",
      url: "https://github.com/Kxwie-Studios/kiwitweaks-releases/releases/tag/v2.5.0",
      asset_name: "KiwiTweaks-v2.5.0-Setup.exe",
      asset_url: "https://github.com/Kxwie-Studios/kiwitweaks-releases/releases/download/v2.5.0/KiwiTweaks-v2.5.0-Setup.exe",
      asset_size: 7196739,
      downloads: 1
    },
    ci: null
  }
];
