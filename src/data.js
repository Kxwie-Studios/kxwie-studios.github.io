export const profile = {
  email: "lukas.seidl1304@icloud.com",
  githubUsername: "Kxwie-Studios",
  githubUrl: "https://github.com/Kxwie-Studios",
  kiwiTweaksUrl: "https://kiwitweaks.net"
};

export const experience = [
  {
    company: "Red Bull",
    role: "IT",
    location: "Incoming · 2027 · Salzburg",
    summary: "Starting in Red Bull IT in Salzburg in 2027."
  },
  {
    company: "Siconnex",
    role: "Software Engineering & Application Security",
    location: "Summer 2026 · Austria",
    summary: "Built their visitor management system from scratch (frontend and backend), shipped a custom internal AI agent grounded in company data for the sales team, and worked on application security."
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
    alt: "KiwiTweaks BIOS screen showing ASUS UEFI detection, Vanguard and FACEIT readiness, Universal Firmware controls, and Reboot to UEFI",
    caption: "Universal Firmware Mode with Secure Boot/TPM 2.0/HVCI intact, plus AMI Aptio IV/V NVRAM diffing on desktop boards."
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
  version: "v2.5.11",
  role: "Creator & maintainer",
  websiteUrl: "https://kiwitweaks.net",
  repoUrl: "https://github.com/Kxwie-Studios/kiwitweaks-releases",
  releaseUrl: "https://github.com/Kxwie-Studios/kiwitweaks-releases/releases/tag/v2.5.11",
  stack: "Rust, Tauri v2, Win32/UEFI, React 19, Next.js 16, Cloudflare Workers",
  summary: "Native Windows 10 and 11 optimizer with local SQLite and VSS rollback, live AMI Aptio BIOS tuning, and PCIe MSI-X controls.",
  quickCommand: null,
  details: [
    "Registry, service, PowerCfg, Netsh, BCD, IFEO, and NVAPI DRS writes run from Rust (`kiwi-engine`) instead of batch files. Hardware detection filters the 360-item catalog to the machine so Intel tweaks stay hidden on AMD builds and laptop rules stay off desktops.",
    "On desktop AMI Aptio IV/V boards, the BIOS module matches 176+ vetted UEFI rules against live NVRAM variables inside Windows, previews diffs, and saves a local stock backup. Other PCs run Universal Firmware Mode with Secure Boot, TPM 2.0, and HVCI left intact for Vanguard and FACEIT.",
    "System Lab samples timer jitter and DPC/ISR load, toggles per-device PCIe MSI-X, and pins IRQ affinity. Auto-Boost watches active games across 38 profiles, locks the timer to 0.507ms on launch, and reverts when you exit.",
    "Pre-write snapshots go into a local WAL SQLite journal plus a VSS restore point (`SRSetRestorePointW`). Runtime hardening uses `kiwi-vm` and `kiwi-shield`; web and licensing run on Next.js 16, Cloudflare Workers (Hono, Drizzle, PostgreSQL), and discord.js."
  ]
};

export const projectFilters = [
  { id: "all", label: "All" },
  { id: "rust", label: "Rust" },
  { id: "java", label: "Java / JNI" },
  { id: "llvm", label: "C++ / LLVM" },
  { id: "python", label: "Python" },
  { id: "workbench", label: "Workbenches" }
];

export const ecosystemGraph = {
  lanes: [
    { id: "protect", label: "BUILD & PROTECT", x: 18, w: 280 },
    { id: "ship", label: "RUNTIME & PACK", x: 320, w: 280 },
    { id: "analyze", label: "ANALYZE & VERIFY", x: 622, w: 280 }
  ],
  nodes: [
    { id: "kiwi-guard", title: "Kiwi Guard", sub: "ASM 9 bytecode", x: 32, y: 46, w: 252, h: 48, accent: "#10b981" },
    { id: "kiwi-llvm", title: "kiwi-llvm", sub: "LLVM 18-23 IR passes", x: 32, y: 112, w: 252, h: 48, accent: "#7c3aed" },
    { id: "kiwi-vm", title: "kiwi-vm", sub: "Polymorphic bytecode VM", x: 32, y: 178, w: 252, h: 48, accent: "#d46336" },

    { id: "kiwi-native", title: "Kiwi Native", sub: "Bytecode -> C11 JNI", x: 334, y: 46, w: 252, h: 48, accent: "#0d9488" },
    { id: "kiwi-pack", title: "kiwi-pack", sub: "W^X EXE/DLL packer", x: 334, y: 112, w: 252, h: 48, accent: "#0284c7" },
    { id: "kiwi-shield", title: "kiwi-shield", sub: "Win32 anti-tamper + sealer", x: 334, y: 178, w: 252, h: 48, accent: "#c43b3b" },

    { id: "kiwi-dump", title: "kiwi-dump", sub: "OEP unpacker & scanner", x: 636, y: 46, w: 252, h: 48, accent: "#4f46e5" },
    { id: "pe-lens", title: "pe-lens", sub: "Static PE32+ workbench", x: 636, y: 112, w: 252, h: 48, accent: "#3b82f6" },
    { id: "evalspec", title: "evalspec", sub: "LLM & agent eval suite", x: 636, y: 178, w: 252, h: 48, accent: "#64748b" }
  ],
  edges: [
    { from: "kiwi-guard", to: "kiwi-native", label: "obf JAR" },
    { from: "kiwi-llvm", to: "kiwi-native", label: "--llvm-plugin" },
    { from: "kiwi-llvm", to: "kiwi-pack", label: "native PE" },
    { from: "kiwi-vm", to: "kiwi-shield", label: "proof key" },
    { from: "kiwi-pack", to: "kiwi-dump", label: "OEP trace" },
    { from: "kiwi-dump", to: "pe-lens", label: "rebuilt PE" },
    { from: "kiwi-pack", to: "pe-lens", label: "static audit" },
    { from: "kiwi-shield", to: "pe-lens", label: ".kwsec / v2" }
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
        version: "v2.6.0",
        language: "Java",
        tags: ["java"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-guard",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-guard/releases/tag/v2.6.0",
        stack: "Java 17+, ASM 9",
        quickCommand: "java -jar kiwi-guard-2.6.0.jar --in=app.jar --out=app-obf.jar --preset=strong --verify",
        sample: {
          title: "JDK 21 benchmark (scripts/benchmark.py)",
          output: `preset     jar_bytes   ns/op   overhead  checksum
baseline        1482    2.81      1.00x  -113446113772718
mod             5684    5.86      2.09x  -113446113772718
standard       14229    9.07      3.23x  -113446113772718
strong         16107   10.02      3.57x  -113446113772718`
        },
        blurb: "22-pass ASM 9 obfuscator for Java 17+. Handles JPMS modules, Multi-Release JARs, and Fabric/Quilt/NeoForge/Bukkit metadata, checks every class with `CheckClassAdapter`, and disambiguates overloaded retraces by line range.",
        details: [
          "Reads JDK classes lazily over `jrt:/`, isolates `Mappings` and `Exclusions` state per thread, keeps JPMS modules under `kg/internal/`, and remaps Multi-Release `META-INF/versions/*/*.class` entries alongside root classes.",
          "Runs 22 deterministic (`--seed`) passes including salt-coupled `ConstantDynamic` strings, position-dependent stream ciphers for fail-closed `invokedynamic` reference hiding, state-machine control-flow flattening, and `SaltDispatcher` lookups.",
          "Detects SpongePowered `@Mixin` (plus plugin classes), Fabric, Quilt, Forge/NeoForge `mods.toml`, Bukkit/Paper descriptors, Java agents, SPI providers, and relocated `Kiwi Native` loaders (`rt_*`).",
          "Emits ProGuard `start:end:` line ranges so `ProguardRetracer` resolves `aggressiveOverload` stack frames without ambiguity, verifies every class via `CheckClassAdapter` (`--verify`), and passes 44 JUnit 5 tests across JDK 17, 21, and 25."
        ]
      },
      {
        id: "kiwi-native",
        repoName: "kiwi-native",
        title: "Kiwi Native",
        logo: "./assets/logos/kiwi-native.svg",
        category: "Java-to-JNI compiler",
        version: "v1.5.0",
        language: "Java / C11",
        tags: ["java"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-native",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-native/releases/tag/v1.5.0",
        stack: "Java 17+, C11 / JNI",
        quickCommand: "java -jar kiwi-native-1.5.0.jar input.jar output.jar --llvm-plugin=libKiwiLlvmPass.so",
        sample: {
          title: "E2E MSVC build + -Xcheck:jni test output",
          output: `INFO: Kiwi Native v1.5.0
INFO: Generated 5 C translation unit(s) (232.3 KiB) for 34 method(s) across 4 class(es)
INFO: Compiling native library for WINDOWS_X86_64 using MSVC_VCVARS
INFO: Compressed native payload: 177.5 KiB -> 69.8 KiB (39.3%)
Tests run: 9, Failures: 0, Errors: 0  (-Xcheck:jni)`
        },
        blurb: "Compiles JVM bytecode to parallel C11 JNI units. Evicts dead weak class refs, wraps `GlobalRef` returns before `PopLocalFrame`, splits `JNI_OnLoad` keys across volatile shares, and chains into `kiwi-llvm` via `--llvm-plugin`.",
        details: [
          "Uses lock-free `kn_ptr_load` / CAS caches, evicts collected `jweak` slots via `IsSameObject`, skips global `jmethodID`/`jfieldID` caching on unloadable non-bootstrap classes, and wraps non-local returns through `kn_pop_ret` before `PopLocalFrame`.",
          "Relocates all 13 embedded loader classes per build, extracts POSIX shared libraries with owner-only `0700` temp dirs (`Files.createTempDirectory`), and emits private `$kn_cd_*` / `$kn_id_*` bridges verified with `ConstantDynamic` + custom `invokedynamic` E2E tests.",
          "Splits `runtimeXor` and `flowMask` across three volatile arithmetic/XOR shares in `JNI_OnLoad` and blocks `-javaagent`/`-agentlib:jdwp` on JDK 17-25 via `RuntimeMXBean`.",
          "Supports `--llvm-plugin=<path>` / `<llvmPlugin>` to pass `-fpass-plugin` to Clang or Zig (pinned to glibc 2.17) alongside MSVC `/MT /MP` and GCC backends."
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
        version: "v1.2.0",
        language: "C++17 / LLVM",
        tags: ["llvm"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-llvm",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-llvm/releases/tag/v1.2.0",
        stack: "C++17, LLVM 18-23, Clang / Rust",
        quickCommand: "KIWI_LLVM_SEED=202604 KIWI_LLVM_PRESET=strong clang -O2 -fPIE -fpass-plugin=./libKiwiLlvmPass-linux-x86_64-llvm20.so app.c -o app",
        sample: {
          title: "Ubuntu 24.04 Clang 20 benchmark (scripts/benchmark.sh)",
          output: `preset      bytes   ratio   inst_delta   ns/op  slowdown  leaks
baseline    16816   1.00x            -    9.35     1.00x    yes
light       33648   2.00x    680->3862   19.79     2.12x    yes
balanced    58656   3.49x   836->10123   18.29     1.96x     no
standard    70944   4.22x   836->12704   19.29     2.06x     no
strong      95520   5.68x   836->18918   25.63     2.74x     no`
        },
        blurb: "Modular LLVM 18-23 New Pass Manager plugin for C, C++, and nightly Rust. Ten ordered IR passes with priority-100 runtime key ctors, randomized string ciphers, SIMD MBA barriers, and Full/Thin LTO support.",
        details: [
          "Initializes internal key globals to random `.data` noise and derives the live keys at startup inside a priority-100 atomic `llvm.global_ctors` schedule (`__kiwi_key_init_*`) using 3-share rotate/affine formulas behind opaque barriers.",
          "Randomizes string stream-cipher topologies, shifts, multipliers, index mixing, and round counts per module, encrypts C, UTF-16, and Rust non-NUL strings, and feeds generated decryptor helpers into downstream `bcf`/`cff`/`const`/`mba` passes.",
          "Adds provenance-safe GEP offset blinding (`kiwi-gep`), affine compare rewriting (`kiwi-cmp`), and quadratic polynomial MBA v2 over scalars (`=r,0`) and 64/128-bit SIMD integer vectors (`=x,0` on x86_64, `=w,0` on AArch64).",
          "Guards automatic `-flto` / `-flto=thin` runs with `kiwi.llvm.done` metadata to prevent PreLink/PostLink double-obfuscation, emits PIC/PIE `.data.rel.ro` tables, and passes CI on Linux LLVM 18, 19, and 20."
        ]
      },
      {
        id: "kiwi-pack",
        repoName: "kiwi-pack",
        title: "kiwi-pack",
        logo: "./assets/logos/kiwi-pack.svg",
        category: "W^X PE32+ packer",
        version: "v1.3.0",
        language: "Rust / x86_64",
        tags: ["rust", "workbench"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-pack",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-pack/releases/tag/v1.3.0",
        stack: "Rust (zero-unsafe), x86_64, PE32+ EXE/DLL, LZ4-HC + BCJ+Jcc",
        quickCommand: "kiwi-pack pack app.exe --out app.packed.exe --cipher arx --wipe-packed --verify",
        sample: {
          title: "4-preset benchmark on kiwi-pack.exe (1,423,872 B)",
          output: `Preset                 Packed   Ratio  Pack ms Verify ms    Ent.
fast                   742400   52.1%     39.4       4.2   7.165
hc                     652800   45.8%     56.6       3.8   7.324
hc+bcj                 633344   44.5%     97.3       4.7   7.317
hc+bcj+arx+wipe        633344   44.5%     95.0       5.2   7.998`
        },
        preview: {
          src: "./assets/kiwi-pack-preview.webp",
          alt: "kiwi-pack v1.3 native desktop workbench showing SVG virtual address layout, LZ4-HC+BCJ+Jcc section compression table, SplitMix64-ARX and FNV-1a64 controls, W^X output sections, and live .kiwip1 x86_64 stub disassembly",
          caption: "kiwi-pack v1.3 desktop workbench: PE32+ EXE/DLL packing, SVG virtual address ruler, LZ4-HC+BCJ+Jcc table, 4-preset benchmarks, and live .kiwip1 stub disassembly."
        },
        blurb: "Zero-unsafe PE32+ EXE and DLL packer with a local desktop workbench. Adaptive x86_64 BCJ+Jcc + LZ4-HC, SplitMix64-ARX stream masking, runtime FNV-1a64 integrity, post-unpack `.kiwipd` wiping, and lossless BLAKE3 static unpack.",
        details: [
          "Packs both PE32+ `.exe` and `.dll` targets in pure safe Rust (`#![forbid(unsafe_code)]`). Packed DLLs preserve `(hinstDLL, fdwReason, lpvReserved)`, guard first-attach unpacking via an atomic `lock cmpxchg` flag in `.kiwipd`, and return `FALSE` from `DllMain` on tamper instead of terminating the host.",
          "Expands adaptive x86_64 BCJ filtering to handle both `E8`/`E9` calls/jumps and `0F 80..8F` near conditional `Jcc rel32`, automatically picking whichever of `BCJ+Jcc`, `BCJ`, plain LZ4-HC, or stored bypass yields the smallest section.",
          "Adds a 64-bit SplitMix64-ARX nonlinear stream cipher (`--cipher arx|lcg`), verifies a runtime 64-bit FNV-1a digest over unpacked sections inside the 1,772-byte `.kiwip1` stub before OEP, and optionally zeroes `.kiwipd` compressed blobs via `rep stosb` (`--wipe-packed`).",
          "Ships `kiwi-pack bench` and a CSRF-hardened loopback desktop workbench (`kiwi-pack ui`) with SVG virtual address maps, section/directory diffs, 4-preset benchmarks, live `.kiwip1` disassembly, `.kiwipr` resource preservation, and static TLS bridging."
        ]
      },
      {
        id: "kiwi-vm",
        repoName: "kiwi-vm",
        title: "kiwi-vm",
        logo: "./assets/logos/kiwi-vm.svg",
        category: "Rust bytecode VM",
        version: "v1.5.0",
        language: "Rust",
        tags: ["rust"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-vm",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-vm/releases/tag/v1.5.0",
        stack: "Rust, BLAKE3, MBA",
        quickCommand: "kiwi-vm = { git = \"https://github.com/Kxwie-Studios/kiwi-vm.git\", tag = \"v1.5.0\" }",
        sample: {
          title: "Release v2 benchmark (cargo run --release --example bench)",
          output: `kiwi-vm v2 benchmark (ir_ops=109, bytecode=818B):
  single v2 policy:  49.40 us/exec (2.21 M VM ops/sec)
  dual v2 + release: 102.83 us/attestation`
        },
        blurb: "Build-keyed polymorphic bytecode VM with declarative `kiwi_vm_policy!` macro and private sealed `ExecutionProof`. Tamper bits fold into a sticky ARX poison word so derived release keys diverge without a patchable branch.",
        details: [
          "Build-time codegen derives rolling 128-bit keystreams, odd multipliers, 256-byte S-boxes, opcode/register permutations, masked `LoadInput` slots, and `.rodata`-backed 3-share `#[inline(never)]` domain keys from `KIWI_VM_BUILD_SECRET` via BLAKE3.",
          "Keeps `ExecutionProof` key and poison fields private behind `key()` / `poison_accumulator()`, executes 30-slot v2 policies with `derive_release_key`, and provides the `kiwi_vm_policy!` macro for inline encrypted policy construction.",
          "Hardens `inspect_code_target` to scan short page-tail windows (`< 5 B`), treat in-body PIC `FF 25` jumps as tail-call terminators while still flagging entry and post-`endbr64` detours, and re-verify bytecode MACs inside the interpreter loop.",
          "Ships inside KiwiTweaks and passes 32/32 debug and release tests with `KIWI_VM_REQUIRE_SECRET=1`."
        ]
      },
      {
        id: "kiwi-shield",
        repoName: "kiwi-shield",
        title: "kiwi-shield",
        logo: "./assets/logos/kiwi-shield.svg",
        category: "Windows anti-tamper",
        version: "v1.5.0",
        language: "Rust / Win32",
        tags: ["rust"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-shield",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-shield/releases/tag/v1.5.0",
        stack: "Rust, Win32 / PE32+, Indirect Syscalls, TPM 2.0",
        quickCommand: "kiwi-shield-seal seal app.exe --out app-sealed.exe --key-file release.sk.hex",
        sample: {
          title: "Live spawned sealed-EXE self-probe (v1.5.0)",
          output: `{
  "trailer_verified": true,
  "vault_verified": true,
  "tamper_mask": 0,
  "ntdll_clean": true,
  "iat_clean": true
}`
        },
        blurb: "Windows anti-tamper crate, zero-unsafe AST flattener (`#[kiwi_obf]`), and `kiwi-shield-seal` PE sealer CLI. Runs Tier-1 NT checks via indirect x64 syscalls, works inside both EXEs and DLLs, and enforces low-S TPM 2.0 DPoP.",
        details: [
          "Extracts clean SSNs from on-disk `System32\\ntdll.dll` and invokes `NtQueryInformationProcess`, `NtSetInformationThread`, and `NtQueryInformationThread` through a verified `syscall; ret` gadget inside mapped `ntdll.dll`.",
          "Unifies module discovery on `VirtualQuery(own_module_base)` and `GetModuleFileNameW` so PE, `.kwsec` vault, and trailer checks run identically inside both `.exe` and `.dll` targets.",
          "Ships `pe_sealer` and the standalone `kiwi-shield-seal` CLI (`seal`, `verify`, `keygen`, `self-probe`) backed by a spawned-EXE E2E test confirming live `.rdata`, `.kwsec`, `.text`, and trailer tamper detection.",
          "Flattens Rust function bodies at the AST level (`#[kiwi_obf]`, zero unsafe), resolves `PEB.ApiSetMap` v6 under `LdrLockLoaderLock`, binds `kiwi-vm` v1.5.0 proofs into `VirtualLock` X25519 envelopes, and passes 45/45 debug and release tests."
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
        tags: ["rust", "workbench"],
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
        blurb: "Defensive Windows x64 memory forensics workbench, Auto-OEP unpacker, and `.kiwiiat` rebuilder. Separates CLR/V8/Chakra/WARP JIT noise from real implants, resolves inline hook detours, masks DVRT v1/v2, and verifies output in `pe-lens`.",
        details: [
          "Profiles loaded runtimes (CLR, Chakra, V8, JVM, ShaderJIT, ATL, Native) so clean Windows 11 processes (`powershell.exe`, `explorer.exe`, `SearchHost.exe`) scan Clean 0/100 with JIT heaps and CLR write-barriers separated into INFO, while unbacked PEs, wiped headers, `gs:[0x60]` shellcode, and real detours alert HIGH.",
          "Decodes live inline hooks (`E9`/`E8`/`EB`/`FF 25`/`mov rax+jmp`/`ret` bypass) to resolve exact detour destination modules or unbacked addresses, masks delay-import, CFG dispatch pointers, and DVRT v1/v2 loader patches, and probes private pages via `QueryWorkingSetEx`.",
          "Launches targets under `DEBUG_ONLY_THIS_PROCESS` using `VirtualProtect` + `VirtualAlloc` + `PAGE_GUARD` to capture exact OEP, rebuilds `.kiwiiat` via 4-pass forwarder/`api-ms-win-*` resolution, and exports noise-free YARA rules.",
          "Refuses OS credential, defender, and kernel processes with post-`OpenProcess` path checks, and serves a dense 3-pane `127.0.0.1` desktop workbench with docked Hex + symbol-annotated Disasm, byte-level Hook Diff, and baseline snapshot diffing."
        ]
      },
      {
        id: "pe-lens",
        repoName: "pe-lens",
        title: "pe-lens",
        logo: "./assets/logos/pe-lens.svg",
        category: "PE32+ workstation",
        version: "v2.5.0",
        language: "Rust",
        tags: ["rust", "workbench"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/pe-lens",
        releaseUrl: "https://github.com/Kxwie-Studios/pe-lens/releases/tag/v2.5.0",
        stack: "Rust, PE32+ / .NET, x86_64 / ARM64",
        quickCommand: "pe-lens ui sample.exe",
        preview: {
          src: "./assets/pe-lens-preview.webp",
          alt: "pe-lens v2.5 flat 3-pane desktop workbench inspecting pe-lens.exe (Clean 8/100, Rust/MSVC) with function rail, split x86_64 disassembly and CFG graph, and bottom hex/search/xrefs dock",
          caption: "pe-lens v2.5 desktop workbench: 3-pane flat layout with .pdata function rail, split x86_64 disasm + CFG SVG, Authentihash, and docked Hex/Search/Xrefs."
        },
        blurb: "Zero-unsafe PE32+ desktop workbench and static triage engine. Computes SHA-256 Authentihash, resolves x86/x64/ARM64 cross-references (`/api/xrefs`) and server-backed PE diffs (`/api/diff`), decodes SSE2/AES-NI/ARM64 PAC, and exports YARA rules.",
        details: [
          "Rebuilt into a dense 3-pane `100vh` flat desktop workbench with paginated `.pdata`/Export/TLS/EntryPoint function rail, split Disasm + basic-block CFG SVG, cached IAT/string/crypto annotations, and docked Hex/Search/Xrefs tabs.",
          "Computes SHA-256 Authentihash alongside Mandiant-compliant `imphash`, tracks both pre-Authenticode and post-signature EOF overlays, and exposes `/api/xrefs` (call/jump/RIP-relative) and `/api/diff` (mitigations, Rich/Authentihash, EntryPoint disasm LCS, section byte hunks).",
          "Expands x86/x64 decoding (`rep*`, SSE/SSE2, `bt`/`bsf`/`bsr`/`tzcnt`/`lzcnt`, `lock cmpxchg`/`xadd`, `crc32`, AES-NI) and ARM64 decoding (`pacibsp`/`autibsp`/`bti`, `tbz`/`tbnz`, literal and pre/post-indexed `ldr`/`str`) with zero self-false-positives.",
          "Reads `.NET` CLR BSJB headers, `RSDS` PDB GUID/age, `VS_VERSION_INFO`, `RT_MANIFEST`, LoadConfig/CET, and exports `pe.entry_point` YARA rules; ships prebuilt Windows and Linux binaries on Releases."
        ]
      },
      {
        id: "evalspec",
        repoName: "evalspec",
        title: "evalspec",
        logo: "./assets/logos/evalspec.svg",
        category: "LLM eval runner",
        version: "v2.2.0",
        language: "Python",
        tags: ["python", "workbench"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/evalspec",
        releaseUrl: "https://github.com/Kxwie-Studios/evalspec/releases/tag/v2.2.0",
        stack: "Python 3.11+, stdlib only",
        quickCommand: "python evalspec-2.2.0.pyz run suite.json --trials 5 --record cassettes.jsonl --html report.html",
        preview: {
          src: "./assets/evalspec-preview.webp",
          alt: "evalspec v2.2 flat desktop HTML workbench showing Pass^3 100%, p50/p95 latency, USD cost, case reliability bars, and per-trial grader verdicts",
          caption: "evalspec v2.2 offline HTML workbench: per-trial pass/fail heatmap, case latency bars, turn waterfall, and exact grader details."
        },
        blurb: "Zero-dependency Python runner for testing LLM and agent prompts before shipping. Deterministic record/replay cassettes, paired bootstrap CIs, stateful `mock_tools`, prompt-cached billing, and flat desktop HTML workbenches.",
        details: [
          "Records live OpenAI, Anthropic, Gemini, and Ollama traffic into replayable JSONL cassettes (`--record` / `--provider replay --cassette`) with `--max-rpm` token-bucket pacing, `--checkpoint` resume, and `--watch` live re-runs.",
          "Tracks accurate Anthropic (`0.10x` read, `1.25x` creation) and OpenAI (`0.50x`) prompt-cache billing, folds `reasoning_tokens` into `total_tokens` and `max_tokens` budgets, and supports `matrix --system-file` prompt sweeps.",
          "Upgrades graders (`arg_schemas`, `min_calls`/`max_calls`, `strict_order`, `max_turns`, `any_of`/`all_of`, timeout-bounded `command`) and stateful argument-matched `mock_tools`, with paired bootstrap 95% CIs and per-grader regression attribution on `evalspec diff`.",
          "Renders standalone flat desktop HTML workbenches (Run master-detail + turn waterfall, Diff inline line/tool diffs, Matrix Pareto + clickable heatmap), plus JUnit XML, SARIF, and a single self-contained `.pyz` zipapp."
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
    pushed_at: "2026-12-29T13:35:00Z",
    latest_release: {
      tag: "v1.2.0",
      url: "https://github.com/Kxwie-Studios/kiwi-llvm/releases/tag/v1.2.0",
      asset_name: "libKiwiLlvmPass-linux-x86_64-llvm20.so",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-llvm/releases/download/v1.2.0/libKiwiLlvmPass-linux-x86_64-llvm20.so",
      asset_size: 225000
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-llvm/actions" }
  },
  {
    name: "kiwi-pack",
    full_name: "Kxwie-Studios/kiwi-pack",
    html_url: "https://github.com/Kxwie-Studios/kiwi-pack",
    language: "Rust",
    pushed_at: "2026-12-29T14:00:00Z",
    latest_release: {
      tag: "v1.3.0",
      url: "https://github.com/Kxwie-Studios/kiwi-pack/releases/tag/v1.3.0",
      asset_name: "kiwi-pack-windows-x86_64.exe",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-pack/releases/download/v1.3.0/kiwi-pack-windows-x86_64.exe",
      asset_size: 1423872
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-pack/actions" }
  },
  {
    name: "kiwi-dump",
    full_name: "Kxwie-Studios/kiwi-dump",
    html_url: "https://github.com/Kxwie-Studios/kiwi-dump",
    language: "Rust",
    pushed_at: "2026-12-29T13:35:00Z",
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
    pushed_at: "2026-12-29T13:30:00Z",
    latest_release: {
      tag: "v2.5.0",
      url: "https://github.com/Kxwie-Studios/pe-lens/releases/tag/v2.5.0",
      asset_name: "pe-lens-windows-x86_64.exe",
      asset_url: "https://github.com/Kxwie-Studios/pe-lens/releases/download/v2.5.0/pe-lens-windows-x86_64.exe",
      asset_size: 1550000
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/pe-lens/actions" }
  },
  {
    name: "kiwi-guard",
    full_name: "Kxwie-Studios/kiwi-guard",
    html_url: "https://github.com/Kxwie-Studios/kiwi-guard",
    language: "Java",
    pushed_at: "2026-12-29T13:10:00Z",
    latest_release: {
      tag: "v2.6.0",
      url: "https://github.com/Kxwie-Studios/kiwi-guard/releases/tag/v2.6.0",
      asset_name: "kiwi-guard-2.6.0.jar",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-guard/releases/download/v2.6.0/kiwi-guard-2.6.0.jar",
      asset_size: 1045000
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-guard/actions" }
  },
  {
    name: "kiwi-native",
    full_name: "Kxwie-Studios/kiwi-native",
    html_url: "https://github.com/Kxwie-Studios/kiwi-native",
    language: "Java",
    pushed_at: "2026-12-29T13:18:00Z",
    latest_release: {
      tag: "v1.5.0",
      url: "https://github.com/Kxwie-Studios/kiwi-native/releases/tag/v1.5.0",
      asset_name: "kiwi-native-1.5.0.jar",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-native/releases/download/v1.5.0/kiwi-native-1.5.0.jar",
      asset_size: 582000
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-native/actions" }
  },
  {
    name: "kiwi-vm",
    full_name: "Kxwie-Studios/kiwi-vm",
    html_url: "https://github.com/Kxwie-Studios/kiwi-vm",
    language: "Rust",
    pushed_at: "2026-12-29T13:23:00Z",
    latest_release: {
      tag: "v1.5.0",
      url: "https://github.com/Kxwie-Studios/kiwi-vm/releases/tag/v1.5.0",
      asset_name: "kiwi-vm-1.5.0.crate",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-vm/releases/download/v1.5.0/kiwi-vm-1.5.0.crate",
      asset_size: 55000
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-vm/actions" }
  },
  {
    name: "kiwi-shield",
    full_name: "Kxwie-Studios/kiwi-shield",
    html_url: "https://github.com/Kxwie-Studios/kiwi-shield",
    language: "Rust",
    pushed_at: "2026-12-29T13:28:00Z",
    latest_release: {
      tag: "v1.5.0",
      url: "https://github.com/Kxwie-Studios/kiwi-shield/releases/tag/v1.5.0",
      asset_name: "kiwi-shield-seal-windows-x86_64.exe",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-shield/releases/download/v1.5.0/kiwi-shield-seal-windows-x86_64.exe",
      asset_size: 1650000
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-shield/actions" }
  },
  {
    name: "evalspec",
    full_name: "Kxwie-Studios/evalspec",
    html_url: "https://github.com/Kxwie-Studios/evalspec",
    language: "Python",
    pushed_at: "2026-12-29T13:00:00Z",
    latest_release: {
      tag: "v2.2.0",
      url: "https://github.com/Kxwie-Studios/evalspec/releases/tag/v2.2.0",
      asset_name: "evalspec-2.2.0.pyz",
      asset_url: "https://github.com/Kxwie-Studios/evalspec/releases/download/v2.2.0/evalspec-2.2.0.pyz",
      asset_size: 182000
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/evalspec/actions" }
  },
  {
    name: "kiwitweaks-releases",
    full_name: "Kxwie-Studios/kiwitweaks-releases",
    html_url: "https://github.com/Kxwie-Studios/kiwitweaks-releases",
    language: "Other",
    pushed_at: "2026-12-29T10:00:00Z",
    latest_release: {
      tag: "v2.5.11",
      url: "https://github.com/Kxwie-Studios/kiwitweaks-releases/releases/tag/v2.5.11",
      asset_name: "KiwiTweaks-v2.5.11-Setup.exe",
      asset_url: "https://github.com/Kxwie-Studios/kiwitweaks-releases/releases/download/v2.5.11/KiwiTweaks-v2.5.11-Setup.exe",
      asset_size: 7450000
    },
    ci: null
  }
];
