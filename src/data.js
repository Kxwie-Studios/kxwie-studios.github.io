export const profile = {
  email: "lukas.seidl1304@icloud.com",
  githubUsername: "Kxwie-Studios",
  githubUrl: "https://github.com/Kxwie-Studios",
  kiwiTweaksUrl: "https://kiwitweaks.net"
};

export const kiwiScreens = [
  {
    id: "overview",
    label: "Overview",
    src: "./assets/kiwitweaks-preview.webp",
    alt: "KiwiTweaks desktop overview showing live telemetry, Drift Shield, stock backups, and presets",
    caption: "Main view with live hardware telemetry, Auto-Boost, Drift Shield, and local stock backups."
  },
  {
    id: "bios",
    label: "BIOS",
    src: "./assets/kiwitweaks-bios.webp",
    alt: "KiwiTweaks BIOS screen showing ASUS UEFI detection, Vanguard and FACEIT readiness, HWP/CPPC2 controls, and Reboot to UEFI",
    caption: "Reads AMI Aptio IV/V UEFI variables inside Windows and shows diffs before writing. Keeps Secure Boot and TPM 2.0 intact."
  },
  {
    id: "lab",
    label: "System Lab",
    src: "./assets/kiwitweaks-lab.webp",
    alt: "KiwiTweaks System Lab showing live sleep jitter, DPC/ISR load, 0.507ms global timer resolution, and hardware bottleneck scan",
    caption: "Live sleep jitter, DPC/ISR load, 0.507ms global timer check, and per-device PCIe MSI-X controls."
  }
];

export const kiwiTweaks = {
  id: "kiwi-tweaks",
  repoName: "kiwitweaks-releases",
  title: "KiwiTweaks",
  category: "Windows product",
  version: "v2.5.0",
  role: "Creator & maintainer",
  websiteUrl: "https://kiwitweaks.net",
  repoUrl: "https://github.com/Kxwie-Studios/kiwitweaks-releases",
  releaseUrl: "https://github.com/Kxwie-Studios/kiwitweaks-releases/releases/tag/v2.5.0",
  stack: "Rust, Tauri v2, Win32/UEFI, React 19, Next.js 16, Cloudflare Workers",
  summary: "Native Windows 10 and 11 optimizer with local SQLite and VSS rollback, live AMI Aptio BIOS tuning, and PCIe MSI-X controls.",
  quickCommand: null,
  details: [
    "All Registry, service, PowerCfg, Netsh, BCD, IFEO, and NVAPI DRS writes run natively from Rust (kiwi-engine) instead of shell scripts. Hardware detection hides Intel tweaks on AMD systems and laptop power profiles on desktops.",
    "On desktop AMI Aptio IV/V boards, the BIOS module reads live NVRAM variables directly inside Windows, previews the diff, and saves a local stock backup. Other boards get Universal Firmware Mode without breaking Secure Boot, TPM 2.0, or HVCI for Vanguard and FACEIT.",
    "System Lab measures timer jitter and DPC/ISR load, toggles per-device PCIe MSI-X, and pins IRQ affinity. Auto-Boost watches 38 game executables, locks the timer to 0.50ms on launch, and restores Windows defaults when you exit.",
    "Original values go into a local WAL SQLite journal plus a Windows VSS restore point (SRSetRestorePointW) before any write. The desktop build is hardened with kiwi-vm and kiwi-shield, and the web stack runs on Next.js 16, Cloudflare Workers (Hono, Drizzle, PostgreSQL), and a discord.js bot."
  ]
};

export const projectGroups = [
  {
    id: "jvm",
    label: "Java & JVM",
    projects: [
      {
        id: "kiwi-guard",
        repoName: "kiwi-guard",
        title: "Kiwi Guard",
        category: "Java obfuscator",
        version: "v2.4.0",
        language: "Java",
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-guard",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-guard/releases/tag/v2.4.0",
        stack: "Java 17+, ASM 9",
        quickCommand: "java -jar kiwi-guard-2.4.0.jar --in=app.jar --out=app-obf.jar --preset=strong --verify",
        blurb: "Bytecode obfuscator on ASM 9 for Java 17+. Most Java obfuscators break Minecraft mods because they rename @Mixin targets or strip mods.toml entrypoints. This one leaves Fabric, Quilt, NeoForge, and Mixin metadata alone, checks every emitted class through CheckClassAdapter, and ships a ProGuard map retracer so crash logs stay readable.",
        details: [
          "Reads JDK classes lazily over jrt:/ instead of scanning the whole runtime upfront, while keeping sealed classes, NestMembers, module-info, Multi-Release JARs, records, and Kotlin metadata intact.",
          "Runs 22 passes including salt-coupled ConstantDynamic strings, position-dependent stream ciphers for invokedynamic reference hiding, state-machine control-flow flattening, diamond-interface salting, and deterministic --seed builds.",
          "Detects SpongePowered @Mixin, Fabric, Quilt (quilt.mod.json), Forge/NeoForge mods.toml, Java agents, SPI providers, and KiwiNativeLoader hooks so output feeds cleanly into Kiwi Native.",
          "Verifies stack maps and descriptors with ASM CheckClassAdapter (--verify), retraces obfuscated stack traces (--retrace --mapOut), and runs CI across JDK 17, 21, and 25."
        ]
      },
      {
        id: "kiwi-native",
        repoName: "kiwi-native",
        title: "Kiwi Native",
        category: "Java-to-JNI compiler",
        version: "v1.3.0",
        language: "Java / C11",
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-native",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-native/releases/tag/v1.3.0",
        stack: "Java 17+, C11 / JNI",
        quickCommand: "java -jar kiwi-native-1.3.0.jar input.jar output.jar",
        blurb: "Compiles JVM bytecode to parallel C11 JNI translation units. HotSpot aborts fast if compiled loops leak local refs or touch ConstantDynamic directly from C, so it emits private $kn_cd_* and $kn_id_* bridge methods on the source class and compacts local frames on loop backedges. Tested under -Xcheck:jni on JDK 17 and 21.",
        details: [
          "Uses atomic kn_ptr_load/cas/swap caches for jclass and jmethodID handles, releases global refs in JNI_OnUnload, and runs kn_compact_frame on loop backedges so tight loops do not blow HotSpot's local ref table.",
          "Emits private $kn_cd_* and $kn_id_* bridges on the originating class for ConstantDynamic and non-concat invokedynamic, which is what allows Kiwi Guard --preset=strong JARs to compile straight through.",
          "Checks negative array sizes before allocation, interns LDC strings, couples metadata decryption and flattened C switches to runtime kn_rt_key and kn_flow_mask values, and extracts native binaries with 0700 permissions.",
          "Splits output across parallel C translation units (kn_unit_*.c) targeting MSVC /MT /MP, clang, gcc, or zig cc pinned to glibc 2.17."
        ]
      }
    ]
  },
  {
    id: "rust-win32",
    label: "Rust & Windows",
    projects: [
      {
        id: "kiwi-vm",
        repoName: "kiwi-vm",
        title: "kiwi-vm",
        category: "Rust bytecode VM",
        version: "v1.3.0",
        language: "Rust",
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-vm",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-vm/releases/tag/v1.3.0",
        stack: "Rust, BLAKE3, MBA",
        quickCommand: "kiwi-vm = { git = \"https://github.com/Kxwie-Studios/kiwi-vm.git\", tag = \"v1.3.0\" }",
        blurb: "Bytecode VM where opcodes, registers, and keystreams change per build from a secret. I stopped using plain if (tampered) return Err(...) checks because a debugger patches a branch in two seconds. Tamper flags fold into an ARX poison accumulator inside the loop so derived keys quietly come out wrong downstream.",
        details: [
          "Build-time codegen derives rolling 128-bit keystreams, odd multipliers, 256-byte S-boxes, opcode/register permutations, and masked domain keys from KIWI_VM_BUILD_SECRET via BLAKE3.",
          "Executes 30-slot v2 policies with derive_release_key and seal_release_digest, enforces Dijkstra shortest-path CFG step floors, and scans x64 prologues.",
          "Re-checks bytecode MACs inside the interpreter loop and mixes tamper flags into a monotone sticky ARX poison word instead of returning early on error branches.",
          "Ships inside KiwiTweaks and passes 28/28 debug and release tests with KIWI_VM_REQUIRE_SECRET=1."
        ]
      },
      {
        id: "kiwi-shield",
        repoName: "kiwi-shield",
        title: "kiwi-shield",
        category: "Windows anti-tamper",
        version: "v1.3.0",
        language: "Rust / Win32",
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-shield",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-shield/releases/tag/v1.3.0",
        stack: "Rust, Win32 / PE32+, TPM 2.0",
        quickCommand: "kiwi-shield = { git = \"https://github.com/Kxwie-Studios/kiwi-shield.git\", tag = \"v1.3.0\" }",
        blurb: "Windows anti-tamper crate and zero-unsafe AST control-flow flattener (#[kiwi_obf]). Walks the PEB under LdrLockLoaderLock with LdrAddRefDll pinning, hashes ntdll syscall stubs, checks Segment Heap flags, and signs device proofs over CNG TPM 2.0. Used in production inside KiwiTweaks.",
        details: [
          "Flattens Rust function bodies at the AST level (#[kiwi_obf], #[kiwi_obf(heavy)]) without generating any unsafe blocks, paired with Zeroizing obf_str!, obf_bytes!, obf_wstr!, and obf_cstr! macros.",
          "Locks LdrLockLoaderLock during PEB walks, skips modules without LDRP_PROCESS_ATTACH_CALLED, and ref-counts transient DLLs via LdrAddRefDll/LdrUnloadDll so worker threads cannot unmap a module mid-call.",
          "Checks KUSER_SHARED_DATA, scans DR0-DR3 and DR7 across threads, hashes PE/IAT/LoadConfig/ntdll syscall stubs, and inspects Segment Heap flags.",
          "Combines kiwi-vm attestation, Trailer v2, X25519 + ChaCha20-Poly1305 VirtualLock envelopes, and CNG TPM 2.0 P-256 DPoP signing (42/42 tests green in debug and release)."
        ]
      }
    ]
  },
  {
    id: "analysis-ai",
    label: "Analysis & AI",
    projects: [
      {
        id: "pe-lens",
        repoName: "pe-lens",
        title: "pe-lens",
        category: "PE32+ workstation",
        version: "v2.3.0",
        language: "Rust",
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/pe-lens",
        releaseUrl: "https://github.com/Kxwie-Studios/pe-lens/releases/tag/v2.3.0",
        stack: "Rust, PE32+ / .NET, x86_64 / ARM64",
        quickCommand: "pe-lens ui sample.exe",
        blurb: "PE32+ inspector and local web UI written with zero unsafe Rust. I got tired of opening a heavy disassembler just to check section entropy, inspect .NET CLR metadata, or grab an entry-point YARA pattern. Drop any .exe, .dll, or .sys into the browser window for x86/x64/ARM64 disasm, an entry-point CFG graph, and wildcard byte search.",
        details: [
          "Disassembles x86, x86_64, and ARM64 entry points with RIP-relative and absolute IAT symbol lookup, and draws a clickable basic-block CFG SVG right in the browser UI.",
          "Reads .NET CLR BSJB headers and streams, RSDS PDB GUID/age, VS_VERSION_INFO, RT_MANIFEST/UAC levels, LoadConfig/CET/REPRO, forwarded exports, Authenticode signers, and pre-Authenticode overlays.",
          "Runs live wildcard hex, ASCII, and UTF-16 search over /api/search, pages through full-file hex in place, protects local endpoints with a per-session X-PE-Lens-Token header, and handles batch CLI triage.",
          "Exports pe.entry_point YARA rules, computes Mandiant-compliant ordinal imphash, diffs two PE binaries, and ships as a standalone Windows x86_64 .exe."
        ]
      },
      {
        id: "evalspec",
        repoName: "evalspec",
        title: "evalspec",
        category: "LLM eval runner",
        version: "v2.0.0",
        language: "Python",
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/evalspec",
        releaseUrl: "https://github.com/Kxwie-Studios/evalspec/releases/tag/v2.0.0",
        stack: "Python 3.11+, stdlib only",
        quickCommand: "python evalspec-2.0.0.pyz run suite.json --trials 5 --cache eval.db --html report.html",
        blurb: "Stdlib-only Python runner for testing LLM and agent changes before they ship. Prompt edits always look good in chat until a tool call breaks on trial 3 of 5. Runs multi-turn mock tool loops across OpenAI, Anthropic, Gemini, and Ollama with SQLite caching, hard USD spend caps, and single-file HTML diff reports.",
        details: [
          "Talks natively to OpenAI-compatible endpoints, Anthropic Messages, Google Gemini, Ollama, and local servers with 429/5xx backoff retries and zero third-party packages.",
          "Runs multi-turn agent loops with mock_tools and max_turns, llm_judge rubrics, JSONL/CSV datasets with {{var}} templates, and strict bool-vs-int schema/path/tool checks.",
          "Stops runs at max_cost_usd, caches responses in WAL SQLite (--cache), and computes pass@k, pass^k, and p50/p95 latencies across parallel (case, trial) workers.",
          "Outputs standalone dark/light HTML Run and Diff reports (--html), GitHub Step Summaries (--github-summary), and packs into a single 111 KB .pyz file."
        ]
      }
    ]
  }
];

export const openSourceProjects = projectGroups.flatMap((g) => g.projects);
export const allProjects = [kiwiTweaks, ...openSourceProjects];

export const engineeringNotes = [
  {
    title: "Pinning DLLs during PEB walks",
    tags: "kiwi-shield · Win32",
    projectId: "kiwi-shield",
    paragraphs: [
      "Walking the PEB module list to hash exports and call FindWindowA worked fine in debug builds. Under parallel --release test runs, it started crashing randomly with 0xC0000005 inside RtlAllocateHeap.",
      "Catching the faulting stack showed the race: Windows CNG (NCryptOpenStorageProvider) transiently loads and unloads user32.dll on worker threads. If you resolve an export right as the module unloads without holding a loader reference, you jump into an unmapped page. The resolver now takes LdrLockLoaderLock, skips entries missing LDRP_PROCESS_ATTACH_CALLED, pins the DLL via LdrAddRefDll, and releases it with LdrUnloadDll in a drop guard."
    ]
  },
  {
    title: "Chaining bytecode obfuscation into C11 JNI",
    tags: "kiwi-guard → kiwi-native · JVM",
    projectId: "kiwi-native",
    paragraphs: [
      "Running a bytecode obfuscator in front of a Java-to-JNI compiler normally breaks on ConstantDynamic and custom invokedynamic bootstraps, because JNI cannot invoke bootstrap handles across class access checks. Tight compiled loops also leak local references until HotSpot aborts under -Xcheck:jni.",
      "Kiwi Native emits private $kn_cd_* and $kn_id_* bridge methods on the originating class, caches jclass and jmethodID pointers atomically (kn_ptr_load and CAS), and compacts local frames on loop backedges (kn_compact_frame). A JAR run through kiwi-guard --preset=strong compiles into parallel C11 units and matches baseline stdout under -Xcheck:jni on JDK 17 and 21."
    ]
  },
  {
    title: "Failing without a branch to patch",
    tags: "kiwi-vm · Rust",
    projectId: "kiwi-vm",
    paragraphs: [
      "Returning Err(Tampered) right after an anti-debug check is easy to write and takes seconds to bypass with a single flipped jump.",
      "In kiwi-vm, runtime check signals get OR'd into a monotone sticky word and mixed through an ARX accumulator inside the VM execution loop. Nothing logs an error and no branch changes direction. When derive_release_key finishes, the key simply comes out wrong and the ChaCha20-Poly1305 envelope fails decryption later on."
    ]
  }
];

export const fallbackRepositories = [
  {
    name: "pe-lens",
    full_name: "Kxwie-Studios/pe-lens",
    html_url: "https://github.com/Kxwie-Studios/pe-lens",
    language: "Rust",
    pushed_at: "2026-12-24T19:04:22Z",
    latest_release: {
      tag: "v2.3.0",
      url: "https://github.com/Kxwie-Studios/pe-lens/releases/tag/v2.3.0",
      asset_name: "pe-lens-windows-x86_64.exe",
      asset_url: "https://github.com/Kxwie-Studios/pe-lens/releases/download/v2.3.0/pe-lens-windows-x86_64.exe",
      asset_size: 1317888
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/pe-lens/actions" }
  },
  {
    name: "kiwi-guard",
    full_name: "Kxwie-Studios/kiwi-guard",
    html_url: "https://github.com/Kxwie-Studios/kiwi-guard",
    language: "Java",
    pushed_at: "2026-12-24T19:15:03Z",
    latest_release: {
      tag: "v2.4.0",
      url: "https://github.com/Kxwie-Studios/kiwi-guard/releases/tag/v2.4.0",
      asset_name: "kiwi-guard-2.4.0.jar",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-guard/releases/download/v2.4.0/kiwi-guard-2.4.0.jar",
      asset_size: 1038992
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-guard/actions" }
  },
  {
    name: "kiwi-native",
    full_name: "Kxwie-Studios/kiwi-native",
    html_url: "https://github.com/Kxwie-Studios/kiwi-native",
    language: "Java",
    pushed_at: "2026-12-24T19:24:46Z",
    latest_release: {
      tag: "v1.3.0",
      url: "https://github.com/Kxwie-Studios/kiwi-native/releases/tag/v1.3.0",
      asset_name: "kiwi-native-1.3.0.jar",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-native/releases/download/v1.3.0/kiwi-native-1.3.0.jar",
      asset_size: 499974
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-native/actions" }
  },
  {
    name: "kiwi-vm",
    full_name: "Kxwie-Studios/kiwi-vm",
    html_url: "https://github.com/Kxwie-Studios/kiwi-vm",
    language: "Rust",
    pushed_at: "2026-12-24T18:45:18Z",
    latest_release: {
      tag: "v1.3.0",
      url: "https://github.com/Kxwie-Studios/kiwi-vm/releases/tag/v1.3.0",
      asset_name: null,
      asset_url: null,
      asset_size: 0
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-vm/actions" }
  },
  {
    name: "kiwi-shield",
    full_name: "Kxwie-Studios/kiwi-shield",
    html_url: "https://github.com/Kxwie-Studios/kiwi-shield",
    language: "Rust",
    pushed_at: "2026-12-24T19:33:00Z",
    latest_release: {
      tag: "v1.3.0",
      url: "https://github.com/Kxwie-Studios/kiwi-shield/releases/tag/v1.3.0",
      asset_name: null,
      asset_url: null,
      asset_size: 0
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-shield/actions" }
  },
  {
    name: "evalspec",
    full_name: "Kxwie-Studios/evalspec",
    html_url: "https://github.com/Kxwie-Studios/evalspec",
    language: "Python",
    pushed_at: "2026-12-24T19:10:04Z",
    latest_release: {
      tag: "v2.0.0",
      url: "https://github.com/Kxwie-Studios/evalspec/releases/tag/v2.0.0",
      asset_name: "evalspec-2.0.0.pyz",
      asset_url: "https://github.com/Kxwie-Studios/evalspec/releases/download/v2.0.0/evalspec-2.0.0.pyz",
      asset_size: 113347
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/evalspec/actions" }
  },
  {
    name: "kiwitweaks-releases",
    full_name: "Kxwie-Studios/kiwitweaks-releases",
    html_url: "https://github.com/Kxwie-Studios/kiwitweaks-releases",
    language: "Other",
    pushed_at: "2026-12-24T19:02:55Z",
    latest_release: {
      tag: "v2.5.0",
      url: "https://github.com/Kxwie-Studios/kiwitweaks-releases/releases/tag/v2.5.0",
      asset_name: "KiwiTweaks-v2.5.0-Setup.exe",
      asset_url: "https://github.com/Kxwie-Studios/kiwitweaks-releases/releases/download/v2.5.0/KiwiTweaks-v2.5.0-Setup.exe",
      asset_size: 7196739
    },
    ci: null
  }
];
