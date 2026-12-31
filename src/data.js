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
  version: "v2.6.3",
  role: "Creator & maintainer",
  websiteUrl: "https://www.kiwitweaks.net",
  repoUrl: "https://github.com/Kxwie-Studios/kiwitweaks-releases",
  releaseUrl: "https://github.com/Kxwie-Studios/kiwitweaks-releases/releases/tag/v2.6.3",
  stack: "Rust, Tauri v2, Win32/UEFI, React 19, Next.js 16, Cloudflare Workers",
  summary: "Native Windows 10 and 11 optimizer (permanent Free tier + one-time Premium) with local SQLite and VSS rollback, live AMI Aptio BIOS tuning, and PCIe MSI-X controls.",
  quickCommand: null,
  details: [
    "Registry, service, PowerCfg, Netsh, BCD, IFEO, and NVAPI DRS writes run from Rust (`kiwi-engine`) instead of batch files. Hardware detection filters the 299-item catalog (270 reversible optimizations, 64 Free and 206 Premium, plus 23 Windows repairs and 6 cleaner targets) to the machine so Intel tweaks stay hidden on AMD builds and laptop rules stay off desktops.",
    "On desktop AMI Aptio IV/V boards, the BIOS module matches 40 vetted UEFI rules against live NVRAM variables inside Windows, previews diffs, and saves a local stock backup. Other PCs run Universal Firmware Mode with Secure Boot, TPM 2.0, and HVCI left intact for Vanguard and FACEIT.",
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
    { id: "kiwi-guard", title: "Kiwi Guard", sub: "25-pass ASM 9 + VM", x: 32, y: 46, w: 252, h: 48, accent: "#10b981" },
    { id: "kiwi-llvm", title: "kiwi-llvm", sub: "14-pass LLVM 18-23 + VM", x: 32, y: 112, w: 252, h: 48, accent: "#7c3aed" },
    { id: "kiwi-vm", title: "kiwi-vm", sub: "Whitebox bytecode VM", x: 32, y: 178, w: 252, h: 48, accent: "#d46336" },

    { id: "kiwi-native", title: "Kiwi Native", sub: "C11 JNI + 122-op VM", x: 334, y: 46, w: 252, h: 48, accent: "#0d9488" },
    { id: "kiwi-pack", title: "kiwi-pack", sub: "W^X EXE/DLL + CFF stub", x: 334, y: 112, w: 252, h: 48, accent: "#0284c7" },
    { id: "kiwi-shield", title: "kiwi-shield", sub: "Win32 anti-tamper + v2", x: 334, y: 178, w: 252, h: 48, accent: "#c43b3b" },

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
        version: "v3.1.0",
        language: "Java",
        tags: ["java"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-guard",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-guard/releases/tag/v3.1.0",
        stack: "Java 17+, ASM 9",
        quickCommand: "java -jar kiwi-guard-3.1.0.jar --in=app.jar --out=app-obf.jar --preset=max --verify",
        sample: {
          title: "JDK 21 verification suite (./mvnw clean package)",
          output: `Kiwi Guard v3.1.0  (25 passes, --preset=max)
  ASM CheckClassAdapter : PASS (all exported classes)
  Encoded-Domain VM ALU : PASS (6 static S-box/nibble tables + sacc)
  Array-Bounced MBA+CFF : PASS (int[4] scratchpad + input-entangled pacc)
  Tests run: 49, Failures: 0, Errors: 0`
        },
        blurb: "25-pass ASM 9 obfuscator for Java 17+ with an encoded-domain whitebox register Mini-VM, input-entangled CFF, int[4] array-bounced MBA, 2-share StackWalker array shielding, polymorphic ephemeral strings, and full Fabric/Quilt/NeoForge/Mixin safety.",
        details: [
          "Packs 6 build-unique encrypted static `int[]` S-box and nibble whitebox tables into the Mini-VM runtime so `IADD`/`ISUB`/`IXOR`/`IAND`/`IOR`/`IINC`/`LADD`/`LSUB`/`LXOR` and fused aliases compute directly on masked operands `(ea, ka, eb, kb, knew)` under a 4-round S-box-ARX `sacc` accumulator with zero plaintext register materialization.",
          "Couples CFF state masking (`stVar ^ paccVar`) to live primitive integer/long method arguments and steps `paccVar` on every edge, while routing integer MBA intermediates through a per-method `int[4] mbaMem` scratchpad bounce.",
          "Adds 3 polymorphic interleaved ephemeral string ciphers with dual-buffer zeroing, 2-share permuted `StaticArrayShield` oracles bound to live `StackWalker` caller frames, method merging, and stackless custom-exception trap dispatch.",
          "Keeps JPMS modules, Multi-Release JARs, SpongePowered `@Mixin`, Fabric, Quilt, Forge/NeoForge, Bukkit/Paper, Java agents, and relocated `Kiwi Native` loaders intact; verifies every class with `CheckClassAdapter` and passes 49/49 JUnit 5 tests on JDK 17-25."
        ]
      },
      {
        id: "kiwi-native",
        repoName: "kiwi-native",
        title: "Kiwi Native",
        logo: "./assets/logos/kiwi-native.svg",
        category: "Java-to-JNI compiler",
        version: "v2.1.0",
        language: "Java / C11",
        tags: ["java"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-native",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-native/releases/tag/v2.1.0",
        stack: "Java 17+, C11 / JNI",
        quickCommand: "java -jar kiwi-native-2.1.0.jar input.jar output.jar --vm-obf --llvm-plugin=libKiwiLlvmPass.so",
        sample: {
          title: "E2E MSVC x64 + -Xcheck:jni test output (v2.1.0)",
          output: `INFO: Kiwi Native v2.1.0  (122 encoded-domain VM handlers + 2-share S-box)
INFO: Input-entangled _pacc CFF + volatile _ms[4] MBA + .rdata self-hash OK
INFO: Zero plaintext ALU operands in kn_wb_enc_* VM handlers
Tests run: 12, Failures: 0, Errors: 0  (-Xcheck:jni)`
        },
        blurb: "Compiles JVM bytecode into parallel C11 JNI units or a 122-handler encoded-domain native register VM. Pairs a 2-share 256-byte `.rdata` S-box with input-entangled `_pacc` CFF, volatile scratchpad C MBA, zero-unmasking whitebox VM ALU, and `--llvm-plugin` chaining.",
        details: [
          "Emits a per-build 2-share masked 256-byte Fisher-Yates S-box (`kn_sbox_s0`/`kn_sbox_s1`) hashed directly into `kn_rdata_hash`, feeding `kn_sbox_arx64` into both input-entangled CFF `_pacc` transitions and VM `sacc` register key rotation.",
          "Routes all native VM ALU aliases (`ADD`/`SUB`/`XOR`/`AND`/`OR`/`IINC`/`ADD_XOR` across 32/64-bit) through zero-unmasking nibble whitebox helpers (`kn_wb_enc_*`) operating directly on `(ea, ka, eb, kb, knew)` without materializing plaintext operands or results.",
          "Bounces synthesized 3-variable C MBA intermediates through an aliased volatile 4-slot stack scratchpad (`_ms[(bz ^ slotSalt) & 3]`), hoists private static arrays into encrypted `.rdata`, and flattens C control flow across computed-goto or 4-hub MSVC dispatchers.",
          "Exports only `JNI_OnLoad`, `JNI_OnUnload`, and one bootstrap entry on a per-build relocated loader, pipes into `kiwi-llvm` via `--llvm-plugin`, and passes 12/12 `-Xcheck:jni` E2E tests."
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
        version: "v2.1.0",
        language: "C++17 / LLVM",
        tags: ["llvm"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-llvm",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-llvm/releases/tag/v2.1.0",
        stack: "C++17, LLVM 18-23, Clang / Rust",
        quickCommand: "KIWI_LLVM_SEED=202604 KIWI_LLVM_PRESET=max clang -O2 -fPIE -fpass-plugin=./libKiwiLlvmPass-linux-x86_64-llvm20.so app.c -o app",
        sample: {
          title: "Ubuntu 24.04 Clang 20.1.8 benchmark (scripts/benchmark.sh, v2.1.0)",
          output: `preset        bytes    ratio      inst_delta     ns/op  slowdown  leaks
baseline      21216    1.00x               -      9.33     1.00x    yes
light        284888   13.43x   10300-> 65377    147.84    15.85x    yes
balanced    1040792   49.06x   11226->234958   1277.29   136.90x     no
standard    1244184   58.64x   11705->262614    849.72    91.07x     no
strong      1788952   84.32x   11705->378211   1678.22   179.87x     no
max         2409656  113.58x   62270->501566   3488.90   373.94x     no`
        },
        blurb: "14-pass LLVM 18-23 New Pass Manager plugin for C, C++, and nightly Rust. Lazy 16-slot ARX KDF + 2-share 256-byte S-box, input-entangled S-box-ARX CFF and encoded-domain 56-handler VM, volatile stack-memory MBA, and Linux + macOS ARM64 LLVM 23 CI.",
        details: [
          "Derives a 16-slot runtime key pool lazily on function entry via an obfuscated 24-round ARX KDF paired with a 2-share masked 256-byte Fisher-Yates S-box (`kw.sbox.s0`/`kw.sbox.s1`), driving 4-round S-box-ARX input-entangled accumulators in CFF (`kw.cff.pacc`) and VM (`kw.vm.sacc`).",
          "Virtualizes eligible functions (`kiwi-vm`) into a per-function shuffled ISA with 56 distinct multi-alias handler blocks, stateful encoded-domain ALU execution under S-box-ARX rotated register keys (`kw.vm.rkeys`), provenance-safe `ptr` registers, fused superinstructions, and 3 dynamically routed `indirectbr` hubs.",
          "Bounces scalar 3-variable synthesized MBA intermediates through a function-entry volatile `[4 x i64]` stack scratchpad (`kw.m3.mem`) alongside Hensel-Newton quadratic and 2-round ARX encoded chains, defeating pure-SSA linear MBA simplifiers.",
          "Guards blocks with disguised-twin Rivest and Feistel BCF, 3-mode string encryption, and decoy-padded split/SoA data tables; passes full determinism, LTO, and verification CI across Linux LLVM 18, 19, 20 and macOS ARM64 Homebrew LLVM 23.1.7."
        ]
      },
      {
        id: "kiwi-pack",
        repoName: "kiwi-pack",
        title: "kiwi-pack",
        logo: "./assets/logos/kiwi-pack.svg",
        category: "W^X PE32+ packer",
        version: "v2.0.0",
        language: "Rust / x86_64",
        tags: ["rust", "workbench"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-pack",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-pack/releases/tag/v2.0.0",
        stack: "Rust (zero-unsafe), x86_64, PE32+ EXE/DLL, LZ4-Max + BCJ+Jcc + Delta",
        quickCommand: "kiwi-pack pack app.exe --out app.packed.exe --level max --cipher arx-cbc --chain-keys --verify-sections --verify",
        sample: {
          title: "6-preset benchmark on kiwi-pack.exe (1,574,400 B)",
          output: `Preset                     Packed   Ratio  Pack ms Verify ms    Ent.
fast                       821760   52.2%     56.9       4.9   7.162
hc                         721408   45.8%     86.2       4.8   7.319
max                        708096   45.0%    328.8       4.7   7.353
hc+bcj+delta               692224   44.0%    142.1       5.3   7.344
max+bcj+delta+arx-cbc      680960   43.3%    889.9       8.0   7.998
challenge                  679936   43.2%    871.7       6.9   7.999`
        },
        preview: {
          src: "./assets/kiwi-pack-preview.webp",
          alt: "kiwi-pack desktop workbench showing SVG virtual address layout, section compression table, ARX-CBC and FNV-1a64 controls, W^X output sections, and live .kiwip1 x86_64 stub disassembly",
          caption: "kiwi-pack desktop workbench: PE32+ EXE/DLL packing, SVG virtual address ruler, LZ4-Max/BCJ+Jcc/Delta table, 6-preset benchmarks, and live .kiwip1 stub disassembly."
        },
        blurb: "Zero-unsafe PE32+ EXE/DLL packer and desktop workbench. Optimal-parse LZ4-Max, adaptive BCJ+Jcc and stride-4/8 Delta filters, per-build `arx-cbc` with chained FNV-1a64 keys, batch packing, and a CFF `--challenge` stub with hash-derived OEP.",
        details: [
          "Packs PE32+ `.exe` and `.dll` targets in `#![forbid(unsafe_code)]` Rust with transparent `KIWIPK02` headers, strict W^X `.kiwip*` sections, and explicit 4-API `KERNEL32.dll` imports (`LoadLibraryA`, `GetProcAddress`, `VirtualProtect`, `ExitProcess`).",
          "Combines optimal-parse LZ4-Max, adaptive x86_64 `BCJ+Jcc` on code sections, and stride-4/8 Delta pre-filters on `.pdata`/pointer tables with per-build `arx-cbc` stream masking, section-chained FNV-1a64 keys (`--chain-keys`), and `.kiwipd` wiping (`--wipe-packed`).",
          "Hardens educational `--challenge` mode with hash-derived masked OEP (with live DLL re-entry `cum_fnv` cache), a 2 KiB post-unpack OEP-window ARX-CBC transform, rolled-state CFF stub dispatch with decoy traps, and up to 8-instruction / 32-byte `--stolen-oep` relocation.",
          "Ships `kiwi-pack batch`, standalone HTML reports, 6-preset benchmarks, lossless BLAKE3 static unpack for standard builds, and a CSRF-hardened loopback desktop workbench; passes 19/19 integration and live Windows x64 tests."
        ]
      },
      {
        id: "kiwi-vm",
        repoName: "kiwi-vm",
        title: "kiwi-vm",
        logo: "./assets/logos/kiwi-vm.svg",
        category: "Rust bytecode VM",
        version: "v2.1.0",
        language: "Rust",
        tags: ["rust"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-vm",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-vm/releases/tag/v2.1.0",
        stack: "Rust, BLAKE3, Whitebox MBA",
        quickCommand: "kiwi-vm = { git = \"https://github.com/Kxwie-Studios/kiwi-vm.git\", tag = \"v2.1.0\" }",
        sample: {
          title: "Release v2.1.0 benchmark (cargo run --release --example bench)",
          output: `kiwi-vm v2.1 benchmark (ir_ops=109, bytecode=842B, 62 ops / 89 targets):
  single v2 policy (execute_bound):       133.00 us/exec (0.82 M VM ops/sec)
  dual v2 + derive_release_key:           281.04 us/attestation
  interlocked 2-thread (execute_interlocked): 326.12 us/attestation`
        },
        blurb: "Build-secret polymorphic bytecode VM (62 ops, 89 monitored targets) with an 8-round whitebox Feistel KDF, input-entangled S-box-ARX `state_acc`, concurrent 2-thread `execute_interlocked_bound`, `[AtomicU64; 4]` memory-bounced MBA, and silent ARX poison.",
        details: [
          "Couples register vault rotation, destination polynomial domains, and proof finalization to an input-entangled 64-bit `state_acc` stepped through 3-share 256-byte S-box-ARX rounds (`vm_sbox_arx64`) on every instruction and input load.",
          "Adds `execute_interlocked` and `execute_interlocked_bound` running dual polymorphic policies on 2 concurrent OS threads via `std::thread::scope`, exchanging per-epoch S-box-ARX state digests every 8 ops and prior to finalization.",
          "Bounces all 9 inline MBA helpers through a `black_box`-pinned stack `[AtomicU64; 4]` scratchpad (433 indexed stores / 172 loads surviving `-O3` with zero textbook PRNG constants in release builds) alongside 4-bit whitebox T-boxes and rolling-XOR heap `KeyVault`.",
          "Seals proofs with keyed-BLAKE3 `ExecutionContext` commitments (`execute_bound`, `execute_interlocked_bound`, `derive_release_key`, `seal_secret_to_proof`) and passes 42/42 debug and release tests under `--features test-tamper`."
        ]
      },
      {
        id: "kiwi-shield",
        repoName: "kiwi-shield",
        title: "kiwi-shield",
        logo: "./assets/logos/kiwi-shield.svg",
        category: "Windows anti-tamper",
        version: "v2.1.0",
        language: "Rust / Win32",
        tags: ["rust"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-shield",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-shield/releases/tag/v2.1.0",
        stack: "Rust, Win32 / PE32+, Indirect Syscalls, TPM 2.0",
        quickCommand: "kiwi-shield-seal seal app.exe --out app-sealed.exe --key-file release.sk.hex --vault-v2",
        sample: {
          title: "Live spawned sealed-EXE v2 self-probe (v2.1.0)",
          output: `{
  "trailer_v3_verified": true,
  "vault_v2_verified": true,
  "tamper_mask": 0,
  "ntdll_clean": true,
  "iat_clean": true
}`
        },
        blurb: "Windows anti-tamper crate, `#![forbid(unsafe_code)]` AST CFF and `[AtomicU64; 4]` memory-bounced MBA (`#[kiwi_obf]`), and `kiwi-shield-seal` CLI. Indirect x64 syscalls, `.kwsec` TLV vault v2, live watchdog epoch coupling, TPM 2.0 DPoP, and concurrent 2-thread `kiwi-vm` v2.1.0 attestation.",
        details: [
          "Enforces `#![forbid(unsafe_code)]` on `kiwi-obf-macro` and brackets every AST MBA integer op (8-bit through 128-bit) with dynamic-index `[AtomicU64; 4]` stack scratchpad bounces behind `black_box(&__kw_mem)`, surviving `-O3` into indexed x86_64 memory ops.",
          "Upgrades `ShieldRuntime::attest_execution` to concurrent 2-thread `kiwi-vm` v2.1.0 `execute_interlocked_bound` and mixes live `IntegrityWatchdog::live_health_poison()` branchlessly into `derive_attested_release_key` and `unseal_attested_secret`.",
          "Adds multi-factor `.kwsec` TLV vault v2 (`KWSIGV3!`) using a 256-round iterated keyed BLAKE3 KDF, indirect x64 syscalls from on-disk `ntdll.dll`, `ProcessInstrumentationCallback` checks, and `.pdata` multi-window body checksums.",
          "Resolves `PEB.ApiSetMap` v6 under `LdrLockLoaderLock`, enforces low-S TPM 2.0 DPoP, binds `kiwi-vm` v2.1.0 `ExecutionContext` proofs into X25519 envelopes, and passes 55/55 debug and release tests."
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
    pushed_at: "2026-12-31T02:35:00Z",
    latest_release: {
      tag: "v2.1.0",
      url: "https://github.com/Kxwie-Studios/kiwi-llvm/releases/tag/v2.1.0",
      asset_name: "libKiwiLlvmPass-linux-x86_64-llvm20.so",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-llvm/releases/download/v2.1.0/libKiwiLlvmPass-linux-x86_64-llvm20.so",
      asset_size: 720000
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-llvm/actions" }
  },
  {
    name: "kiwi-pack",
    full_name: "Kxwie-Studios/kiwi-pack",
    html_url: "https://github.com/Kxwie-Studios/kiwi-pack",
    language: "Rust",
    pushed_at: "2026-12-31T02:36:00Z",
    latest_release: {
      tag: "v2.0.0",
      url: "https://github.com/Kxwie-Studios/kiwi-pack/releases/tag/v2.0.0",
      asset_name: "kiwi-pack-windows-x86_64.exe",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-pack/releases/download/v2.0.0/kiwi-pack-windows-x86_64.exe",
      asset_size: 1608704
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
      asset_size: 1582592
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
      asset_size: 1577984
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/pe-lens/actions" }
  },
  {
    name: "kiwi-guard",
    full_name: "Kxwie-Studios/kiwi-guard",
    html_url: "https://github.com/Kxwie-Studios/kiwi-guard",
    language: "Java",
    pushed_at: "2026-12-31T02:33:00Z",
    latest_release: {
      tag: "v3.1.0",
      url: "https://github.com/Kxwie-Studios/kiwi-guard/releases/tag/v3.1.0",
      asset_name: "kiwi-guard-3.1.0.jar",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-guard/releases/download/v3.1.0/kiwi-guard-3.1.0.jar",
      asset_size: 1202789
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-guard/actions" }
  },
  {
    name: "kiwi-native",
    full_name: "Kxwie-Studios/kiwi-native",
    html_url: "https://github.com/Kxwie-Studios/kiwi-native",
    language: "Java",
    pushed_at: "2026-12-31T02:36:00Z",
    latest_release: {
      tag: "v2.1.0",
      url: "https://github.com/Kxwie-Studios/kiwi-native/releases/tag/v2.1.0",
      asset_name: "kiwi-native-2.1.0.jar",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-native/releases/download/v2.1.0/kiwi-native-2.1.0.jar",
      asset_size: 692754
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-native/actions" }
  },
  {
    name: "kiwi-vm",
    full_name: "Kxwie-Studios/kiwi-vm",
    html_url: "https://github.com/Kxwie-Studios/kiwi-vm",
    language: "Rust",
    pushed_at: "2026-12-31T02:36:00Z",
    latest_release: {
      tag: "v2.1.0",
      url: "https://github.com/Kxwie-Studios/kiwi-vm/releases/tag/v2.1.0",
      asset_name: "kiwi-vm-2.1.0.crate",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-vm/releases/download/v2.1.0/kiwi-vm-2.1.0.crate",
      asset_size: 74000
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-vm/actions" }
  },
  {
    name: "kiwi-shield",
    full_name: "Kxwie-Studios/kiwi-shield",
    html_url: "https://github.com/Kxwie-Studios/kiwi-shield",
    language: "Rust",
    pushed_at: "2026-12-31T02:38:00Z",
    latest_release: {
      tag: "v2.1.0",
      url: "https://github.com/Kxwie-Studios/kiwi-shield/releases/tag/v2.1.0",
      asset_name: "kiwi-shield-seal-windows-x86_64.exe",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-shield/releases/download/v2.1.0/kiwi-shield-seal-windows-x86_64.exe",
      asset_size: 2320000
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
    pushed_at: "2026-12-30T19:40:00Z",
    latest_release: {
      tag: "v2.6.3",
      url: "https://github.com/Kxwie-Studios/kiwitweaks-releases/releases/tag/v2.6.3",
      asset_name: "KiwiTweaks-v2.6.3-Setup.exe",
      asset_url: "https://github.com/Kxwie-Studios/kiwitweaks-releases/releases/download/v2.6.3/KiwiTweaks-v2.6.3-Setup.exe",
      asset_size: 8739914
    },
    ci: null
  }
];
