export const profile = {
  email: "lukas.seidl1304@icloud.com",
  githubUsername: "Kxwie-Studios",
  githubUrl: "https://github.com/Kxwie-Studios",
  kiwiTweaksUrl: "https://kiwitweaks.net"
};

export const experience = [
  {
    company: "Red Bull",
    role: "IT (Incoming)",
    location: "2027 · Salzburg",
    summary: "Joining Red Bull IT in 2027."
  },
  {
    company: "Siconnex",
    role: "Software Engineering & Application Security",
    location: "Summer 2026 · Austria",
    summary: "Built their visitor management system from scratch (frontend and backend), shipped a custom internal AI agent grounded in company data to answer questions for sales staff, and worked on application security."
  }
];

export const kiwiScreens = [
  {
    id: "overview",
    label: "Overview",
    src: "./assets/kiwitweaks-preview.webp",
    alt: "KiwiTweaks desktop overview showing live telemetry, Drift Shield, stock backups, and presets",
    caption: "Live telemetry, Auto-Boost, Drift Shield, and stock rollback backups."
  },
  {
    id: "bios",
    label: "BIOS",
    src: "./assets/kiwitweaks-bios.webp",
    alt: "KiwiTweaks BIOS screen showing ASUS UEFI detection, Vanguard and FACEIT readiness, HWP/CPPC2 controls, and Reboot to UEFI",
    caption: "Reads AMI Aptio IV/V UEFI variables inside Windows and shows diffs before writing."
  },
  {
    id: "lab",
    label: "System Lab",
    src: "./assets/kiwitweaks-lab.webp",
    alt: "KiwiTweaks System Lab showing live sleep jitter, DPC/ISR load, 0.507ms global timer resolution, and hardware bottleneck scan",
    caption: "Live sleep jitter, DPC/ISR load, 0.507ms timer check, and PCIe MSI-X controls."
  }
];

export const kiwiTweaks = {
  id: "kiwi-tweaks",
  repoName: "kiwitweaks-releases",
  title: "KiwiTweaks",
  logo: "./assets/kiwi-logo.svg",
  category: "Windows product",
  version: "v2.5.9",
  role: "Creator & maintainer",
  websiteUrl: "https://kiwitweaks.net",
  repoUrl: "https://github.com/Kxwie-Studios/kiwitweaks-releases",
  releaseUrl: "https://github.com/Kxwie-Studios/kiwitweaks-releases/releases/tag/v2.5.9",
  stack: "Rust, Tauri v2, Win32/UEFI, React 19, Next.js 16, Cloudflare Workers",
  summary: "Native Windows 10 and 11 optimizer with local SQLite and VSS rollback, live AMI Aptio BIOS tuning, and PCIe MSI-X controls.",
  quickCommand: null,
  details: [
    "Registry, service, PowerCfg, Netsh, BCD, IFEO, and NVAPI DRS writes run from Rust (kiwi-engine) instead of batch files. Hardware detection hides Intel tweaks on AMD systems and laptop tweaks on desktops.",
    "On desktop AMI Aptio IV/V boards, the BIOS module matches 176+ vetted UEFI rules against live NVRAM variables inside Windows, previews diffs, and saves a local stock backup. Other PCs get Universal Firmware Mode with Secure Boot, TPM 2.0, and HVCI left intact for Vanguard and FACEIT.",
    "System Lab samples timer jitter and DPC/ISR load, toggles per-device PCIe MSI-X, and pins IRQ affinity. Auto-Boost watches active games alongside 38 dedicated game profiles, locks the timer to 0.507ms on launch, and reverts when you exit.",
    "Pre-write snapshots go into a local WAL SQLite journal plus a VSS restore point (SRSetRestorePointW). Hardened with kiwi-vm and kiwi-shield; web and licensing run on Next.js 16, Cloudflare Workers (Hono, Drizzle, PostgreSQL), and discord.js."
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
        logo: "./assets/logos/kiwi-guard.svg",
        category: "Java obfuscator",
        version: "v2.5.0",
        language: "Java",
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-guard",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-guard/releases/tag/v2.5.0",
        stack: "Java 17+, ASM 9",
        quickCommand: "java -jar kiwi-guard-2.5.0.jar --in=app.jar --out=app-obf.jar --preset=strong --verify",
        blurb: "22-pass ASM 9 obfuscator for Java 17+. Handles JPMS modules, Multi-Release JARs, and Fabric/Quilt/NeoForge/Bukkit metadata, checks every class with CheckClassAdapter, and retraces JDK 9+ stack traces.",
        details: [
          "Reads JDK classes lazily over jrt:/, preserves serialization hooks and serialPersistentFields in TrimTransformer, keeps JPMS modules under kg/internal/, and remaps Multi-Release META-INF/versions/*/*.class entries alongside root classes.",
          "Runs 22 deterministic (--seed) passes including salt-coupled ConstantDynamic strings, position-dependent stream ciphers for fail-closed invokedynamic reference hiding, state-machine control-flow flattening, and deterministic SaltDispatcher lookups.",
          "Detects SpongePowered @Mixin (including plugin classes), Fabric, Quilt (ModContainer), Forge/NeoForge mods.toml, Bukkit/Paper plugin descriptors, Java agents, and SPI providers so output feeds cleanly into Kiwi Native.",
          "Verifies stack maps and descriptors with ASM CheckClassAdapter (--verify), retraces JDK 9+ module/app stack traces (--retrace --mapOut), and passes 40 JUnit 5 tests across JDK 17, 21, and 25."
        ]
      },
      {
        id: "kiwi-native",
        repoName: "kiwi-native",
        title: "Kiwi Native",
        logo: "./assets/logos/kiwi-native.svg",
        category: "Java-to-JNI compiler",
        version: "v1.4.0",
        language: "Java / C11",
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-native",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-native/releases/tag/v1.4.0",
        stack: "Java 17+, C11 / JNI",
        quickCommand: "java -jar kiwi-native-1.4.0.jar input.jar output.jar",
        blurb: "Compiles JVM bytecode to parallel C11 JNI units. Relocates embedded loaders per build, caches app classes via weak global refs, blocks JDK 17+ debug agents, and passes -Xcheck:jni.",
        details: [
          "Uses atomic kn_ptr_load/cas/swap caches (with MSVC ARM64 acquire barriers), stores non-bootstrap classes as NewWeakGlobalRef so custom ClassLoaders unload cleanly into JNI_OnUnload, and runs OOM-safe kn_compact_frame compaction across loop and flattened edges.",
          "Relocates all 13 embedded loader classes into a per-build package via ASM ClassRemapper so multiple nativized JARs coexist on the same classpath, and emits private $kn_cd_* / $kn_id_* bridges for ConstantDynamic and invokedynamic.",
          "Reflects RuntimeMXBean.getInputArguments to block -javaagent/-agentlib:jdwp on JDK 17-25, prevents -O2 from folding JNI_OnLoad runtime key coupling, and mixes kn_rt_key into kn_str_dec callsites.",
          "Splits output across parallel C translation units (kn_unit_*.c) targeting MSVC cl.exe/vcvars (/MT /MP), clang, gcc, or zig cc pinned to glibc 2.17."
        ]
      }
    ]
  },
  {
    id: "native-prot",
    label: "Native protection",
    projects: [
      {
        id: "kiwi-llvm",
        repoName: "kiwi-llvm",
        title: "kiwi-llvm",
        logo: "./assets/logos/kiwi-llvm.svg",
        category: "LLVM obfuscator",
        version: "v1.1.0",
        language: "C++17 / LLVM",
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-llvm",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-llvm/releases/tag/v1.1.0",
        stack: "C++17, LLVM 18-23, Clang / Rust",
        quickCommand: "KIWI_LLVM_SEED=202604 KIWI_LLVM_PRESET=strong clang -O2 -fPIE -fpass-plugin=./libKiwiLlvmPass.so app.c -o app",
        blurb: "Modular LLVM 18-23 New Pass Manager obfuscation plugin for C, C++, and nightly Rust. Ten ordered IR passes with UTF-16/Rust string encryption, provenance-safe GEP and compare blinding, 4-family BCF, decoy CFF, indirect branches/calls, and quadratic polynomial MBA.",
        details: [
          "Runs ten ordered IR passes (str, split, bcf, cff, ibr, icall, gep, cmp, const, mba) via Clang -fpass-plugin=, opt -passes=kiwi-obf, or nightly Rust -Z llvm-plugins=, with light/balanced/strong presets, cross-directory deterministic seeds, -O0 optnone support, and multi-TU .jsonl reports.",
          "Encrypts C, UTF-16, and Rust non-NUL byte-array strings with 16-byte stack-aligned callsite decryption and volatile wipe, falling back to 3-state atomic cmpxchg llvm.global_ctors hooks while keeping all helper symbols InternalLinkage so zero keys leak into .dynsym.",
          "Adds provenance-safe GEP index blinding (kiwi-gep), affine/shifted compare rewriting (kiwi-cmp), and quadratic permutation polynomial MBA v2 over scalars and SIMD integer vectors alongside LoopInfo-throttled 4-family BCF and decoy-padded ARX CFF.",
          "Emits PIC/PIE-safe constant .data.rel.ro indirectbr and indirect call tables, preserves C++ invoke/landingpad exception handling, verifies double-run idempotency, and passes CI across Linux LLVM 18, 19, and 20."
        ]
      },
      {
        id: "kiwi-pack",
        repoName: "kiwi-pack",
        title: "kiwi-pack",
        logo: "./assets/logos/kiwi-pack.svg",
        category: "W^X PE32+ packer",
        version: "v1.2.0",
        language: "Rust / x86_64",
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-pack",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-pack/releases/tag/v1.2.0",
        stack: "Rust (zero-unsafe), x86_64, PE32+ / LZ4-HC + BCJ",
        quickCommand: "kiwi-pack ui sample.exe",
        preview: {
          src: "./assets/kiwi-pack-preview.webp",
          alt: "kiwi-pack v1.2 native desktop workbench showing SVG virtual address layout, LZ4-HC+BCJ section compression table, W^X output sections, live .kiwip1 x86_64 stub disassembly, and BLAKE3 integrity digests",
          caption: "kiwi-pack v1.2 desktop workbench: SVG virtual address ruler, LZ4-HC+BCJ section table, W^X output sections, and live .kiwip1 stub disassembly."
        },
        blurb: "Transparent zero-unsafe PE32+ executable packer and local desktop workbench. Combines adaptive x86_64 BCJ (E8/E9) filtering with LZ4-HC, strict W^X layout (.kiwip0/.kiwip1/.kiwipd/.kiwipr), static TLS bridging, live stub disassembly, and lossless BLAKE3 static unpack.",
        details: [
          "Packs PE32+ executables in pure safe Rust (#![forbid(unsafe_code)]) using an adaptive x86_64 BCJ (E8/E9 call/jmp) pre-filter + LZ4-HC or LZ4-Fast with stored-section bypass, optional per-section stream XOR masking (--encrypt), and an internal x86_64 assembler.",
          "Launches a loopback desktop workbench (kiwi-pack / kiwi-pack ui) guarded by Host allowlisting, X-Kiwi-Pack-Token CSRF headers, and CSP, with SVG virtual address layout maps, section/directory diffs, live .kiwip1 stub disassembly, and one-click round-trip BLAKE3 verification.",
          "Enforces strict W^X with zero RWX sections (.kiwip0 RW- BSS, .kiwip1 R-X KIWIPK01 + 1,197-byte PIC stub with in-place BCJ decoder, .kiwipd RW- stub IAT + static TLS template + compressed blobs, optional .kiwipr R-- preserving RT_ICON/RT_VERSION/RT_MANIFEST).",
          "Bridges static TLS templates (IMAGE_TLS_DIRECTORY64 + ASLR relocations) for multithreaded thread_local! binaries, tracks lossless header-gap and overlay diff patches for bit-for-bit kiwi-pack unpack, and pairs with kiwi-dump trace --mode oep."
        ]
      },
      {
        id: "kiwi-vm",
        repoName: "kiwi-vm",
        title: "kiwi-vm",
        logo: "./assets/logos/kiwi-vm.svg",
        category: "Rust bytecode VM",
        version: "v1.4.0",
        language: "Rust",
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-vm",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-vm/releases/tag/v1.4.0",
        stack: "Rust, BLAKE3, MBA",
        quickCommand: "kiwi-vm = { git = \"https://github.com/Kxwie-Studios/kiwi-vm.git\", tag = \"v1.4.0\" }",
        blurb: "Build-keyed polymorphic bytecode VM. Tamper bits fold into an ARX poison accumulator inside the loop so derived release keys silently diverge instead of hitting a patchable branch.",
        details: [
          "Build-time codegen derives rolling 128-bit keystreams, odd multipliers, 256-byte S-boxes, opcode/register permutations, high-nibble register chaff, masked LoadInput slots, and masked domain keys from KIWI_VM_BUILD_SECRET via BLAKE3.",
          "Executes 30-slot v2 policies with derive_release_key and seal_release_digest, allows converging forward exit labels after FinalizeProof, enforces Dijkstra shortest-path CFG step floors, and clamps unguarded x64/ARM64 prologue scans to page boundaries.",
          "Re-checks bytecode MACs inside the interpreter loop and mixes tamper flags into a monotone sticky ARX poison word instead of returning early on error branches.",
          "Ships inside KiwiTweaks and passes 29/29 debug and release tests with KIWI_VM_REQUIRE_SECRET=1."
        ]
      },
      {
        id: "kiwi-shield",
        repoName: "kiwi-shield",
        title: "kiwi-shield",
        logo: "./assets/logos/kiwi-shield.svg",
        category: "Windows anti-tamper",
        version: "v1.4.0",
        language: "Rust / Win32",
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-shield",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-shield/releases/tag/v1.4.0",
        stack: "Rust, Win32 / PE32+, TPM 2.0",
        quickCommand: "kiwi-shield = { git = \"https://github.com/Kxwie-Studios/kiwi-shield.git\", tag = \"v1.4.0\" }",
        blurb: "Windows anti-tamper crate and zero-unsafe AST flattener (#[kiwi_obf]). Resolves PEB.ApiSetMap v6 under LdrLockLoaderLock, checks ntdll stubs and Segment Heap flags, and enforces low-S TPM 2.0 DPoP.",
        details: [
          "Flattens Rust function bodies at the AST level (#[kiwi_obf], #[kiwi_obf(heavy)]) with zero unsafe code, handling explicit -> () returns, shadowed bindings, and mutable Copy parameters alongside Zeroizing obf_str!/obf_bytes! macros.",
          "Locks LdrLockLoaderLock during PEB walks, resolves Windows 10/11 PEB.ApiSetMap v6 forwarders, trusts System32/WinSxS/AppPatch64 modules, and pins transient DLLs via LdrAddRefDll/LdrUnloadDll.",
          "Separates hard tamper signals from soft EDR/overlay telemetry, handles MSVC 0x40 LoadConfig CFG normalization and multi-byte x64 NOP .text slack, blocks Trailer v2-to-v1 downgrade, and handles Modern Standby wake recovery in the watchdog.",
          "Combines kiwi-vm v1.4.0 attestation, fail-closed vault manifests, X25519 + ChaCha20-Poly1305 VirtualLock envelopes, and canonical low-S CNG TPM 2.0 P-256 DPoP signing (43/43 tests green in debug and release)."
        ]
      }
    ]
  },
  {
    id: "analysis-ai",
    label: "Analysis & AI",
    projects: [
      {
        id: "kiwi-dump",
        repoName: "kiwi-dump",
        title: "kiwi-dump",
        logo: "./assets/logos/kiwi-dump.svg",
        category: "PE32+ unpacker & scanner",
        version: "v1.2.0",
        language: "Rust / Win32",
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-dump",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-dump/releases/tag/v1.2.0",
        stack: "Rust, Win32 Debug API, PE32+",
        quickCommand: "kiwi-dump trace packed.exe --mode oep --out unpacked.exe --json",
        preview: {
          src: "./assets/kiwi-dump-preview.webp",
          alt: "kiwi-dump v1.2 native desktop workbench scanning powershell.exe as Clean 0/100 with CLR runtime profiling, process rail, single-line mitigation flags, and docked Hex plus symbol-annotated x86_64 disassembly",
          caption: "kiwi-dump v1.2 desktop workbench: runtime-aware scanning (CLR/V8/Chakra/ShaderJIT), zero false positives on Windows 11 processes, and docked live Hex + symbol-annotated Disasm."
        },
        blurb: "Defensive Windows x64 memory forensics workbench, Auto-OEP unpacker, and .kiwiiat rebuilder. Separates CLR/V8/Chakra/WARP JIT noise from real implants, resolves inline hook detour targets, masks DVRT v1/v2, exports YARA rules, and verifies output in pe-lens.",
        details: [
          "Profiles loaded runtimes (CLR, Chakra, V8, JVM, ShaderJIT, ATL, Native) so clean Windows 11 processes (powershell.exe, explorer.exe, SearchHost.exe, TextInputHost.exe) scan Clean 0/100 with JIT heaps and CLR write-barrier patches separated into INFO, while unbacked PEs, wiped headers, gs:[0x60] shellcode, and real detours alert HIGH.",
          "Decodes live inline hooks (E9/E8/EB/FF 25/mov rax+jmp/ret bypass) to resolve exact detour destination modules or unbacked addresses, masks delay-import, CFG dispatch pointers, and DVRT v1/v2 loader patches, and probes private pages across every module via QueryWorkingSetEx.",
          "Launches targets under DEBUG_ONLY_THIS_PROCESS (with --args and debugger event timelines) using VirtualProtect + VirtualAlloc + PAGE_GUARD to capture exact OEP, rebuilds .kiwiiat via 4-pass forwarder/api-ms-win-* resolution, and exports noise-free YARA rules.",
          "Refuses OS credential, defender, and kernel processes with post-OpenProcess path checks, and serves a dense 3-pane 127.0.0.1 desktop workbench with docked Hex + symbol-annotated Disasm, byte-level Hook Diff, and baseline snapshot diffing."
        ]
      },
      {
        id: "pe-lens",
        repoName: "pe-lens",
        title: "pe-lens",
        logo: "./assets/logos/pe-lens.svg",
        category: "PE32+ workstation",
        version: "v2.4.0",
        language: "Rust",
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/pe-lens",
        releaseUrl: "https://github.com/Kxwie-Studios/pe-lens/releases/tag/v2.4.0",
        stack: "Rust, PE32+ / .NET, x86_64 / ARM64",
        quickCommand: "pe-lens ui sample.exe",
        preview: {
          src: "./assets/pe-lens-preview.webp",
          alt: "pe-lens browser workstation inspecting pe-lens.exe with triage score, PE memory and section map, sliding-window entropy curve, and DLL to API capability graph",
          caption: "pe-lens inspecting a PE32+ binary: triage score, section map, sliding-window entropy, and DLL capability graph."
        },
        blurb: "PE32+ inspector and local browser UI with zero unsafe Rust. Drop any .exe, .dll, or .sys for .pdata/Export function exploration, on-demand x86/x64/ARM64 disasm + CFG SVG, .NET CLR metadata, and YARA export.",
        details: [
          "Extracts x64 and ARM64 .pdata function tables merged with Exports, TLS callbacks, and EntryPoint, with on-demand /api/disasm disassembly, exact IAT slot resolution, and color-coded basic-block CFG SVGs.",
          "Reads .NET CLR BSJB headers (including ENCMap and extra heap flags), RSDS PDB GUID/age, VS_VERSION_INFO, RT_MANIFEST/UAC levels, LoadConfig/CET/REPRO, Authenticode leaf signers, and pre-Authenticode overlays.",
          "Runs live wildcard hex, ASCII, and case-insensitive UTF-16 search over /api/search, streams bounded POST uploads, defends local endpoints with loopback Host allowlists and X-PE-Lens-Token CSRF checks, and handles batch CLI triage.",
          "Exports instruction-aware pe.entry_point YARA rules, computes Mandiant-compliant ws2_32/oleaut32 ordinal imphash, diffs two PE binaries, and ships as a standalone Windows x86_64 .exe."
        ]
      },
      {
        id: "evalspec",
        repoName: "evalspec",
        title: "evalspec",
        logo: "./assets/logos/evalspec.svg",
        category: "LLM eval runner",
        version: "v2.1.0",
        language: "Python",
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/evalspec",
        releaseUrl: "https://github.com/Kxwie-Studios/evalspec/releases/tag/v2.1.0",
        stack: "Python 3.11+, stdlib only",
        quickCommand: "python evalspec-2.1.0.pyz run suite.json --trials 5 --cache eval.db --html report.html",
        preview: {
          src: "./assets/evalspec-preview.webp",
          alt: "evalspec standalone HTML run report showing Pass^2 rate, p50 and p95 latency, token cost, case reliability bars, and filterable case table",
          caption: "evalspec standalone HTML report: pass^k rate, p50/p95 latency, USD cost tracking, and filterable case results."
        },
        blurb: "Zero-dependency Python runner for testing LLM and agent prompts before shipping. Multi-turn mock tool loops, model matrix Pareto charts, and CI gating across OpenAI, Anthropic, Gemini, and Ollama.",
        details: [
          "Talks natively to OpenAI Chat & Responses APIs, Anthropic Messages (with 529 jittered retries), Google Gemini (parallel tool turns and thought signatures), and Ollama with zero third-party packages.",
          "Loads JSON or stdlib TOML suites, scaffolds projects with evalspec init --ci, runs multi-turn mock_tools loops, recursive Draft 2020-12 JSON Schema checks, and cached cost-tracked llm_judge rubrics.",
          "Compares model/provider grids via evalspec matrix with a Pareto cost-vs-pass-rate SVG chart, computes pass@k, pass^k, p50/p95 latency, and exact McNemar p-values on evalspec diff.",
          "Outputs standalone HTML reports with a turn-by-turn trace timeline, JUnit XML, SARIF, and GitHub Step Summaries, packed into a single self-contained .pyz zipapp."
        ]
      }
    ]
  }
];

export const openSourceProjects = projectGroups.flatMap((g) => g.projects);
export const allProjects = [kiwiTweaks, ...openSourceProjects];

export const fallbackRepositories = [
  {
    name: "kiwi-llvm",
    full_name: "Kxwie-Studios/kiwi-llvm",
    html_url: "https://github.com/Kxwie-Studios/kiwi-llvm",
    language: "C++",
    pushed_at: "2026-12-28T19:20:00Z",
    latest_release: {
      tag: "v1.1.0",
      url: "https://github.com/Kxwie-Studios/kiwi-llvm/releases/tag/v1.1.0",
      asset_name: "libKiwiLlvmPass-linux-x86_64-llvm20.so",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-llvm/releases/download/v1.1.0/libKiwiLlvmPass-linux-x86_64-llvm20.so",
      asset_size: 215000
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-llvm/actions" }
  },
  {
    name: "kiwi-pack",
    full_name: "Kxwie-Studios/kiwi-pack",
    html_url: "https://github.com/Kxwie-Studios/kiwi-pack",
    language: "Rust",
    pushed_at: "2026-12-28T22:10:00Z",
    latest_release: {
      tag: "v1.2.0",
      url: "https://github.com/Kxwie-Studios/kiwi-pack/releases/tag/v1.2.0",
      asset_name: "kiwi-pack-windows-x86_64.exe",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-pack/releases/download/v1.2.0/kiwi-pack-windows-x86_64.exe",
      asset_size: 1050000
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-pack/actions" }
  },
  {
    name: "kiwi-dump",
    full_name: "Kxwie-Studios/kiwi-dump",
    html_url: "https://github.com/Kxwie-Studios/kiwi-dump",
    language: "Rust",
    pushed_at: "2026-12-28T22:10:00Z",
    latest_release: {
      tag: "v1.2.0",
      url: "https://github.com/Kxwie-Studios/kiwi-dump/releases/tag/v1.2.0",
      asset_name: "kiwi-dump-windows-x86_64.exe",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-dump/releases/download/v1.2.0/kiwi-dump-windows-x86_64.exe",
      asset_size: 1550000
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-dump/actions" }
  },
  {
    name: "pe-lens",
    full_name: "Kxwie-Studios/pe-lens",
    html_url: "https://github.com/Kxwie-Studios/pe-lens",
    language: "Rust",
    pushed_at: "2026-12-28T17:16:00Z",
    latest_release: {
      tag: "v2.4.0",
      url: "https://github.com/Kxwie-Studios/pe-lens/releases/tag/v2.4.0",
      asset_name: "pe-lens-windows-x86_64.exe",
      asset_url: "https://github.com/Kxwie-Studios/pe-lens/releases/download/v2.4.0/pe-lens-windows-x86_64.exe",
      asset_size: 1383936
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/pe-lens/actions" }
  },
  {
    name: "kiwi-guard",
    full_name: "Kxwie-Studios/kiwi-guard",
    html_url: "https://github.com/Kxwie-Studios/kiwi-guard",
    language: "Java",
    pushed_at: "2026-12-28T17:16:00Z",
    latest_release: {
      tag: "v2.5.0",
      url: "https://github.com/Kxwie-Studios/kiwi-guard/releases/tag/v2.5.0",
      asset_name: "kiwi-guard-2.5.0.jar",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-guard/releases/download/v2.5.0/kiwi-guard-2.5.0.jar",
      asset_size: 1042985
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-guard/actions" }
  },
  {
    name: "kiwi-native",
    full_name: "Kxwie-Studios/kiwi-native",
    html_url: "https://github.com/Kxwie-Studios/kiwi-native",
    language: "Java",
    pushed_at: "2026-12-28T17:16:00Z",
    latest_release: {
      tag: "v1.4.0",
      url: "https://github.com/Kxwie-Studios/kiwi-native/releases/tag/v1.4.0",
      asset_name: "kiwi-native-1.4.0.jar",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-native/releases/download/v1.4.0/kiwi-native-1.4.0.jar",
      asset_size: 577498
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-native/actions" }
  },
  {
    name: "kiwi-vm",
    full_name: "Kxwie-Studios/kiwi-vm",
    html_url: "https://github.com/Kxwie-Studios/kiwi-vm",
    language: "Rust",
    pushed_at: "2026-12-28T17:16:00Z",
    latest_release: {
      tag: "v1.4.0",
      url: "https://github.com/Kxwie-Studios/kiwi-vm/releases/tag/v1.4.0",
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
    pushed_at: "2026-12-28T17:16:55Z",
    latest_release: {
      tag: "v1.4.0",
      url: "https://github.com/Kxwie-Studios/kiwi-shield/releases/tag/v1.4.0",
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
    pushed_at: "2026-12-28T17:16:00Z",
    latest_release: {
      tag: "v2.1.0",
      url: "https://github.com/Kxwie-Studios/evalspec/releases/tag/v2.1.0",
      asset_name: "evalspec-2.1.0.pyz",
      asset_url: "https://github.com/Kxwie-Studios/evalspec/releases/download/v2.1.0/evalspec-2.1.0.pyz",
      asset_size: 162474
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/evalspec/actions" }
  },
  {
    name: "kiwitweaks-releases",
    full_name: "Kxwie-Studios/kiwitweaks-releases",
    html_url: "https://github.com/Kxwie-Studios/kiwitweaks-releases",
    language: "Other",
    pushed_at: "2026-12-28T18:42:42Z",
    latest_release: {
      tag: "v2.5.9",
      url: "https://github.com/Kxwie-Studios/kiwitweaks-releases/releases/tag/v2.5.9",
      asset_name: "KiwiTweaks-v2.5.9-Setup.exe",
      asset_url: "https://github.com/Kxwie-Studios/kiwitweaks-releases/releases/download/v2.5.9/KiwiTweaks-v2.5.9-Setup.exe",
      asset_size: 7425329
    },
    ci: null
  }
];
