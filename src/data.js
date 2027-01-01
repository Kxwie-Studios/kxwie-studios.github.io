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
    { id: "kiwi-guard", title: "Kiwi Guard", sub: "26-pass ASM 9 + VM", x: 32, y: 46, w: 252, h: 48, accent: "#10b981" },
    { id: "kiwi-llvm", title: "kiwi-llvm", sub: "14-pass LLVM 18-23 + VM", x: 32, y: 112, w: 252, h: 48, accent: "#7c3aed" },
    { id: "kiwi-vm", title: "kiwi-vm", sub: "Whitebox VM + Builder", x: 32, y: 178, w: 252, h: 48, accent: "#d46336" },

    { id: "kiwi-native", title: "Kiwi Native", sub: "C11 JNI + 122-op VM", x: 334, y: 46, w: 252, h: 48, accent: "#0d9488" },
    { id: "kiwi-pack", title: "kiwi-pack", sub: "W^X EXE/DLL + BCJ+RIP", x: 334, y: 112, w: 252, h: 48, accent: "#0284c7" },
    { id: "kiwi-shield", title: "kiwi-shield", sub: "Win32 anti-tamper + v2", x: 334, y: 178, w: 252, h: 48, accent: "#c43b3b" },

    { id: "kiwi-dump", title: "kiwi-dump", sub: "HWBP OEP & scanner", x: 636, y: 46, w: 252, h: 48, accent: "#4f46e5" },
    { id: "pe-lens", title: "pe-lens", sub: "PE/ELF/Mach-O + MCP", x: 636, y: 112, w: 252, h: 48, accent: "#3b82f6" },
    { id: "evalspec", title: "evalspec", sub: "LLM & MCP eval suite", x: 636, y: 178, w: 252, h: 48, accent: "#64748b" }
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
        version: "v3.4.0",
        language: "Java",
        tags: ["java"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-guard",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-guard/releases/tag/v3.4.0",
        stack: "Java 17+, ASM 9",
        quickCommand: "java -jar kiwi-guard-3.4.0.jar --in=app.jar --out=app-obf.jar --preset=max --verify",
        sample: {
          title: "JDK 21 red-team v4 & latency benchmark (v3.4.0)",
          output: `Kiwi Guard v3.4.0  (26 passes, JDK 21 -Xverify:all, live -javaagent test)
  standard : 290.1 ns/op ( 9.09x) | 0/78 Z3  | 0/567 SiMBA/Quad | 0 leaks
  strong   : 337.4 ns/op (10.57x) | 0/106 Z3 | 0/785 SiMBA/Quad | agent=blocked
  max (VM) : 2.47 us (p99 19.1us) | 0/82 Z3  | 0/752 SiMBA/Quad | agent=blocked
  4-thread throughput (strong): 434,707 ops/s | 0 red flags | 49/49 tests`
        },
        blurb: "26-pass ASM 9 obfuscator for Java 17+ with a pooled C2-budgeted whitebox register Mini-VM (19 us p99), hashed antiAgent guards (blocks live -javaagent in strong/max), 2-share static S-box SPN opaques (0/266 interprocedural JVM Z3 cracks), XorShift-wrapped quad and int[4] array-bounced MBA (0/2,104 collapses), and Mixin/Fabric/NeoForge safety.",
        details: [
          "Adds `AntiAgentTransformer` (`antiAgent`, auto-enabled in `strong` and `max`) hashing `RuntimeMXBean.getInputArguments()` with per-build polynomial salts in `<clinit>` and `main` to reject `-javaagent`, `-agentlib:`, `-agentpath`, `-xrunjdwp:`, and `-xdebug` before business classes execute, with zero plaintext flag strings.",
          "Pools Mini-VM scratch frames via a 4-deep `ThreadLocal`, caches pre-spread `MethodHandle` targets with `invokeExact(Object[])`, hardens `wbEncBlinded32` with table-barrier encoding, and drops the unprotected `vmFallbackDecryptor` path, cutting `max` p99 latency 17x (`332 us -> 19.1 us`, `2.47 us` mean).",
          "Skips `StackFrame.isNativeMethod()` frames inside `StackFrameProbeClassGenerator` so `Kiwi Guard -> Kiwi Native -> kiwi-llvm` 3-layer chains resolve the true Java caller frame cleanly alongside `0/266` interprocedural JVM Z3 cracks and `0/2,104` SiMBA/QuadPoly collapses.",
          "Keeps JPMS modules, Multi-Release JARs, SpongePowered `@Mixin`, Fabric, Quilt, Forge/NeoForge, Bukkit/Paper, Java agents, and relocated `Kiwi Native` loaders intact; verifies every class with `CheckClassAdapter` and passes 49/49 JUnit 5 tests on JDK 17-25."
        ]
      },
      {
        id: "kiwi-native",
        repoName: "kiwi-native",
        title: "Kiwi Native",
        logo: "./assets/logos/kiwi-native.svg",
        category: "Java-to-JNI compiler",
        version: "v2.4.0",
        language: "Java / C11",
        tags: ["java"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-native",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-native/releases/tag/v2.4.0",
        stack: "Java 17+, C11 / JNI",
        quickCommand: "java -jar kiwi-native-2.4.0.jar input.jar output.jar --vm-obf --llvm-plugin=libKiwiLlvmPass.so",
        sample: {
          title: "JDK 21 + Clang 23.1.8 red-team v4 benchmark (v2.4.0)",
          output: `Kiwi Native v2.4.0  (multiplexed gateways, 0 exposed natives, 0 red flags)
  jni_c11        : 176.9 ns/op (5.34x)  | 0 natives | unpack=blocked | 0/24 Z3
  jni_vm         : 823.8 ns/op (24.86x) | 0 natives | 846k ops/s(4t) | 0/25 Z3
  jni_vm_llvm    : 5.13 us/op (373 KB)  | 0 natives | 0/25 Z3 | 0/7 SiMBA
  3-layer chain  : 262 us/op  (1.14 MB) | 0 natives | 0/31 Z3 | 0/11 SiMBA
  Temp DLL leftover: False (5/5) | 1-byte payload/layout tamper: 2/2 rejected`
        },
        blurb: "Compiles JVM bytecode into byte-budgeted C11 JNI units or a 122-handler encoded-domain native register VM. Multiplexes calls through two renamed loader gateways (0 exposed RegisterNatives names), validates Windows JNIEnv vtables, cleans up temp DLLs on exit, binds loader keys to sibling bytecode, and chains with kiwi-llvm.",
        details: [
          "Replaces per-method `ACC_NATIVE` business stubs with two renamed single-entry loader gateways (`__knGateP` / `__knGateG`), leaving `0` exposed business method names under live `RegisterNatives` hooks across all five build modes.",
          "Validates Windows `JNIEnv` function pointers via `GetModuleHandleExA` (`kn_check_jni_table`), reaps stale `rt-*` temp extraction dirs on startup, and deletes extracted DLLs via a shutdown hook (plus immediate POSIX unlink) for zero leftover DLLs on disk.",
          "Binds SplitMix64-CTR payload and layout keys to both the relocated class name and SHA-256 digests of sibling `LzmaDecoder`/`RangeDecoder` bytecode through indexed `(I)J` array-bounced tables, scrubs loader errors to `E00`-`E12`, and guards `StackWalker` call sites during translation.",
          "Bin-packs `--llvm-plugin` builds into 128 KiB C units under `KIWI_LLVM_MODE=annotated` with automatic `light` overrides on `kn_runtime.c` and large pre-obfuscated inputs, cutting the 3-layer chain from `4.45 MB` to `1.14 MB` with `0` red flags and 12/12 `-Xcheck:jni` tests passing."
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
        version: "v2.4.0",
        language: "C++17 / LLVM",
        tags: ["llvm"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-llvm",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-llvm/releases/tag/v2.4.0",
        stack: "C++17, LLVM 18-23, Clang / Rust",
        quickCommand: "KIWI_LLVM_SEED=202604 KIWI_LLVM_PRESET=max clang -O2 -fPIE -fpass-plugin=./libKiwiLlvmPass-linux-x86_64-llvm20.so app.c -o app",
        sample: {
          title: "Clang 23.1.8 red-team v4 PE32+ benchmark (v2.4.0)",
          output: `preset        bytes   ns/op  slowdown  Z3_crk  SiMBA2/3/4  Clones  leaks
baseline      18944     9.7     1.00x     0/2         0/2      0%      2
light         40960    50.1     5.20x     0/4       0/121      0%      0
balanced     321536   317.0    32.85x     0/2       0/560      1%      0
standard     304128   305.4    31.64x     0/2       0/515      2%      0
strong       505344   841.2    87.15x     0/2      0/1027      2%      0
max          501760   805.6    83.46x     0/2      0/1019      2%      0`
        },
        blurb: "14-pass LLVM 18-23 New Pass Manager plugin for C, C++, and nightly Rust. Lazy 16-slot ARX KDF + 2-share 256-byte S-box, key-masked 32-bit anchor-relative CFF/IBR offset tables (zero raw pointers), 3-family polymorphic opaques and 4-variant CFF (0%-2% clones), dynamically masked nonlinear 3-var MBA (0/3,242 SiMBA2/3/4 collapses), and 5x faster strong/max presets.",
        details: [
          "Hardens 3-variable MBA synthesis with `>=6` Mobius terms per split half, head-coupled degree-2 nonlinear biases, and dynamic nonlinear masking (`(seed ^ mask) * (seed | 1)`) inside 6-variant polymorphic `bounceThroughScratch`, hitting `0/3,242` strict SiMBA2/3/4 and degree-2 polynomial collapses across all five presets.",
          "Adds 3-family polymorphic `emitBijectionOpaqueTrue` (randomized S-box byte positions and 8 SPN round variants alongside disguised-twin Rivest and Feistel families) and 4-variant polymorphic CFF state updates, dropping basic-block clone ratios from `29%` down to `0%-2%` (`0.9886` cross-seed Jaccard distance).",
          "Tunes `strong` and `max` pass budgets to cut steady-state latency over 5x (`strong` `841 ns`, `max` `806 ns`) and shrink output size (`~502 KB` vs `686 KB`) while holding `0/12` Z3 cracks, `0` raw code-pointer tables, and `0` string/constant leaks.",
          "Virtualizes eligible functions into a 56-handler encoded-domain VM with 3 `indirectbr` hubs, 3-mode string encryption, and split/SoA data tables; passes CI on Linux LLVM 18-20 and macOS ARM64 LLVM 23."
        ]
      },
      {
        id: "kiwi-pack",
        repoName: "kiwi-pack",
        title: "kiwi-pack",
        logo: "./assets/logos/kiwi-pack.svg",
        category: "W^X PE32+ packer",
        version: "v2.1.0",
        language: "Rust / x86_64",
        tags: ["rust", "workbench"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-pack",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-pack/releases/tag/v2.1.0",
        stack: "Rust (zero-unsafe), x86_64, PE32+ EXE/DLL, LZ4-Max + BCJ+RIP + Delta",
        quickCommand: "kiwi-pack pack app.exe --out app.packed.exe --level max --cipher arx-cbc --chain-keys --verify-sections --verify",
        sample: {
          title: "6-preset benchmark on kiwi-pack.exe (v2.1.0, BCJ+RIP + relocated OEP)",
          output: `Preset                     Packed   Ratio  Pack ms Verify ms    Ent.
fast                       821760   52.2%     56.9       4.9   7.162
hc                         721408   45.8%     86.2       4.8   7.319
max                        708096   45.0%    328.8       4.7   7.353
hc+bcj+delta               692224   44.0%    142.1       5.3   7.344
max+bcj+delta+arx-cbc      680960   43.3%    889.9       8.0   7.998
challenge (BCJ+RIP+OEP)    679936   43.2%    871.7       6.9   7.999`
        },
        preview: {
          src: "./assets/kiwi-pack-preview.webp",
          alt: "kiwi-pack desktop workbench showing SVG virtual address layout, section compression table, ARX-CBC and FNV-1a64 controls, W^X output sections, and live .kiwip1 x86_64 stub disassembly",
          caption: "kiwi-pack desktop workbench: PE32+ EXE/DLL packing, SVG virtual address ruler, LZ4-Max/BCJ+RIP/Delta table, 6-preset benchmarks, and live .kiwip1 stub disassembly."
        },
        blurb: "Zero-unsafe PE32+ EXE/DLL packer and desktop workbench. Optimal-parse LZ4-Max, adaptive x86_64 BCJ+RIP (calls, Jcc, IAT FF 15/25, RIP-relative mov/lea) and stride-4/8 Delta filters, chained-key `arx-cbc`, batch packing, and a CFF `--challenge` stub with RIP-relocated stolen OEP.",
        details: [
          "Adds bijective x86_64 `BCJ+RIP` pre-filtering (`SEC_FLAG_BCJ_RIP` / `FLAG_BCJ_RIP`) covering `E8`/`E9` branches, `0F 80..8F` near Jcc, `FF 15`/`FF 25` IAT calls/jumps, and `48/4C 8B/8D [rip+disp32]` data loads with a matching in-place x86_64 decoder in `.kiwip1`.",
          "Upgrades `--stolen-oep` to relocate up to 8 instructions / 48 bytes including `E8 call rel32` and RIP-relative ModRM `disp32` operands (`lea`, `mov`, `cmp`, `test`, `call [rip+disp32]`), rebasing displacements to the stub tail VA and falling back to register-free `jmp rel32` when a stolen call would clobber `r11`.",
          "Packs PE32+ `.exe` and `.dll` targets in `#![forbid(unsafe_code)]` Rust with transparent `KIWIPK02` headers, strict W^X `.kiwip*` sections, explicit 4-API `KERNEL32.dll` imports, chained FNV-1a64 `arx-cbc` masking, and `.kiwipd` wiping.",
          "Ships `kiwi-pack batch`, standalone HTML reports, lossless BLAKE3 static unpack, `pe-lens` v2.6.0 `iced-x86` disassembly, and a CSRF-hardened loopback desktop workbench; passes 20/20 Windows and Linux CI tests."
        ]
      },
      {
        id: "kiwi-vm",
        repoName: "kiwi-vm",
        title: "kiwi-vm",
        logo: "./assets/logos/kiwi-vm.svg",
        category: "Rust bytecode VM",
        version: "v2.4.0",
        language: "Rust",
        tags: ["rust"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-vm",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-vm/releases/tag/v2.4.0",
        stack: "Rust, BLAKE3, Whitebox MBA",
        quickCommand: "kiwi-vm = { git = \"https://github.com/Kxwie-Studios/kiwi-vm.git\", tag = \"v2.4.0\" }",
        sample: {
          title: "Release v2.4.0 red-team v4 benchmark (PE32+)",
          output: `kiwi-vm v2.4.0 (PolicyBuilder + SealedPayload, 62 ops / 89 targets):
  single v2 policy (execute_bound) : 145.6 us mean (p99 166.4 us)
  interlocked 2-thread             : 379.2 us mean (8,320 ops/s on 4t)
  bench.exe static audit           : 0/139 Z3 | 0/110 SiMBA/Quad | 0 consts`
        },
        blurb: "Build-secret polymorphic bytecode VM (62 ops, 89 monitored targets) with a structured PolicyBuilder frontend and SealedPayload API, 8-round whitebox Feistel KDF, stack-pinned XOR-masked KeyVault, input-entangled S-box-ARX `state_acc`, 64-byte aligned 2-thread `execute_interlocked_bound`, `[AtomicU64; 4]` MBA (0/139 Z3, 0/110 SiMBA/Quad), and silent ARX poison.",
        details: [
          "Adds `PolicyBuilder` (`src/frontend.rs`) compiling named variables, structured branches (`if_nonzero`, `if_zero`, `if_eq`, `if_lt`), bounded `while_loop` constructs, and arithmetic/bitwise expressions with automatic 12-register allocation plus spill/reload into the 64-slot encrypted virtual RAM.",
          "Adds `SealedPayload`, `seal_payload_with_policy`, and `unseal_payload_with_policy` binding arbitrary ciphertext blobs to both VM `ExecutionProof` and `ExecutionContext` with keyed BLAKE3 XOF+MAC so tampered runs silently fail decryption.",
          "Couples stack-pinned XOR-masked `KeyVault` rotation, destination polynomial domains, and proof finalization to an input-entangled 64-bit `state_acc` stepped through 3-share 256-byte S-box-ARX rounds (`vm_sbox_arx64`), alongside `[AtomicU64; 4]` memory-bounced MBA (`0/139` Z3 cracks, `0/110` SiMBA/Quad collapses).",
          "Supports 64-byte cache-line aligned 2-thread lockstep execution (`execute_interlocked_bound`, `8,320 ops/s` on 4 threads) and passes 43/43 release tests under `--features test-tamper`."
        ]
      },
      {
        id: "kiwi-shield",
        repoName: "kiwi-shield",
        title: "kiwi-shield",
        logo: "./assets/logos/kiwi-shield.svg",
        category: "Windows anti-tamper",
        version: "v2.4.0",
        language: "Rust / Win32",
        tags: ["rust"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-shield",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-shield/releases/tag/v2.4.0",
        stack: "Rust, Win32 / PE32+, Indirect Syscalls, TPM 2.0",
        quickCommand: "kiwi-shield-seal seal app.exe --out app-sealed.exe --key-file release.sk.hex --vault-v2",
        sample: {
          title: "Release v2.4.0 red-team v4 & live debugger benchmark",
          output: `kiwi-shield v2.4.0  (PE32+ --release, kiwi-vm v2.4.0, 0 red flags)
  #[kiwi_obf(heavy)]  : 885.4 ns | 31.7 KB | 0/40 Z3 | 0/35 SiMBA | 0% CFF
  all 3 obf exports   : 0/110 Z3 (39 SMT hard) | 0/65 SiMBA | 0% CFF static
  attest_execution    : 1.13 ms (885 ops/s) | 3.87M ops/s heavy (4t)
  Live Win32 DEBUG_ONLY_THIS_PROCESS: detected=True, key_diverged=True
  Live sealed PE v2 1-byte tamper fuzzing: 4/4 caught (.rdata/.kwsec/trailer/.text)`
        },
        blurb: "Windows anti-tamper crate, `#![forbid(unsafe_code)]` 4-bucket nested AST CFF (0% static CFF across all exports, 31.7 KB heavy), 3-round rotated 2-share `.rdata` S-box SPN opaques (0/110 Z3), `[AtomicU64; 4]` MBA (0/65 SiMBA2/3/4), indirect x64 syscalls, unbacked call-stack detection, `.kwsec` TLV vault v2, TPM 2.0 DPoP, and `kiwi-vm` v2.4.0 attestation.",
        details: [
          "Switches `Standard` and `Heavy` `#[kiwi_obf]` flattening to 4-bucket nested dispatch over `#[inline(never)]` step/decode helpers with monotonic bucket assignment and scoped drops before transitions, dropping static CFF recovery to `0%` across all three exports while cutting `#[kiwi_obf(heavy)]` code size in half (`69.4 KB -> 31.7 KB`, `885 ns` mean).",
          "Adds `FLAG_UNBACKED_CALL_STACK` (`1 << 36`, compact `f36`) using PEB-resolved `RtlCaptureStackBackTrace` and `VirtualQuery` (`MEM_COMMIT` + `MEM_IMAGE`) frame checks inside `probe_re_environment` to catch manual-mapped or shellcode callers without touching the IAT.",
          "Links `kiwi-vm` v2.4.0 for concurrent 2-thread `execute_interlocked_bound` attestation (`1.13 ms` full `attest_execution` including zero-copy `.text` hashing and live `IntegrityWatchdog::live_health_poison()`), verified against live Win32 `DEBUG_ONLY_THIS_PROCESS` (`detected=True`, `key_diverged=True`) and 4/4 1-byte sealed PE v2 flips.",
          "Resolves `PEB.ApiSetMap` v6 under `LdrLockLoaderLock`, runs indirect x64 syscalls from on-disk `ntdll.dll`, enforces low-S TPM 2.0 DPoP, and passes 55/55 release tests with zero red flags."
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
        version: "v1.3.0",
        language: "Rust / Win32",
        tags: ["rust", "workbench"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/kiwi-dump",
        releaseUrl: "https://github.com/Kxwie-Studios/kiwi-dump/releases/tag/v1.3.0",
        stack: "Rust, Win32 Debug API, PE32+ / PE32",
        quickCommand: "kiwi-dump trace packed.exe --mode oep --hwbp --out unpacked.exe --json",
        preview: {
          src: "./assets/kiwi-dump-preview.webp",
          alt: "kiwi-dump desktop workbench scanning powershell.exe as Clean 0/100 with CLR runtime profiling, process rail, single-line mitigation flags, and docked Hex plus symbol-annotated x86_64 disassembly",
          caption: "kiwi-dump desktop workbench: runtime-aware scanning (CLR/V8/Chakra/ShaderJIT), HWBP/native-API OEP tracing, and docked live Hex + symbol-annotated Disasm."
        },
        blurb: "Defensive Windows x64 memory forensics workbench, native-API + HWBP Auto-OEP unpacker, and `.kiwiiat` rebuilder. Resolves 1-to-3 hop IAT trampolines and PE32 (WOW64) IATs, detects `Dr0`-`Dr3` hardware-breakpoint hooks and unbacked call stacks, separates CLR/V8/Chakra noise, and verifies output in `pe-lens` v2.6.0.",
        details: [
          "Upgrades IAT reconstruction (`scan_iat_thunks_with_reader`) to follow 1-to-3 hop trampoline stubs (`E9`/`EB`/`FF 25`/`mov reg, imm64; jmp`/`push imm32; ret`) against live process memory, and adds 32-bit PE32 (WOW64) IAT scanning and `.kiwiiat` synthesis.",
          "Adds thread `Dr0`-`Dr3`/`Dr7` hardware-breakpoint hook detection (`HARDWARE_BREAKPOINT_HOOK`, resolving debug-register targets against loaded AMSI/ETW/ntdll exports) and frame-pointer call-stack forensics (`UNBACKED_CALL_STACK`) verifying x64 call-site returns.",
          "Hooks `ntdll.dll` native APIs (`NtProtectVirtualMemory`, `NtAllocateVirtualMemory`, `NtMapViewOfSection`) alongside `VirtualProtect`/`VirtualAlloc` in `AutoOep`, and adds `--hwbp` `Dr0` OEP trapping staged via `ntdll!RtlUserThreadStart` so zero `0xCC` bytes touch target `.text`.",
          "Profiles CLR/Chakra/V8/JVM/ShaderJIT runtimes for zero false positives on clean Windows 11 processes, refuses OS credential/defender processes, integrates `pe-lens` v2.6.0 `iced-x86` disassembly, and passes 12/12 live Windows trace and synthetic tests."
        ]
      },
      {
        id: "pe-lens",
        repoName: "pe-lens",
        title: "pe-lens",
        logo: "./assets/logos/pe-lens.svg",
        category: "Multi-format binary workbench",
        version: "v2.6.0",
        language: "Rust",
        tags: ["rust", "workbench"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/pe-lens",
        releaseUrl: "https://github.com/Kxwie-Studios/pe-lens/releases/tag/v2.6.0",
        stack: "Rust (zero-unsafe), PE32+ / ELF / Mach-O, iced-x86 / ARM64, MCP",
        quickCommand: "pe-lens ui sample.exe   # or: pe-lens mcp",
        preview: {
          src: "./assets/pe-lens-preview.webp",
          alt: "pe-lens flat 3-pane desktop workbench inspecting pe-lens.exe (Clean 8/100, Rust/MSVC) with function rail, split x86_64 disassembly and CFG graph, and bottom hex/search/xrefs dock",
          caption: "pe-lens desktop workbench: 3-pane flat layout with .pdata function rail, iced-x86 disasm + CFG SVG, Authentihash, PDB symbols, and docked Hex/Search/Xrefs."
        },
        blurb: "Zero-unsafe multi-format binary workbench and stdio MCP server for PE32+, ELF32/64, and Mach-O 64/Universal Fat binaries. Full `iced-x86` + ARM64 recursive-descent CFG with jump-table recovery, pure-Rust MSF 7.00 PDB symbol loading, SHA-256 Authentihash, `/api/xrefs`, `/api/diff`, and YARA export.",
        details: [
          "Replaces the hand-rolled x86 decoder with `iced-x86` for full x86/x64 coverage (SSE/AVX2/AVX-512, VEX/EVEX, AES-NI, SHA-NI, `SYSCALL`, `RDTSC`, `CPUID`), keeps the ARM64 decoder, and adds `disassemble_recursive_cfg` with switch jump-table recovery (`JumpTableCandidate`).",
          "Adds pure-safe-Rust (`#![forbid(unsafe_code)]`) ELF32/64 (segments, sections, `DT_NEEDED`, symbols, `PIE`/`NX`/`RELRO`/`Canary`/`Fortify`) and Mach-O 64 / Universal Fat (`LC_SEGMENT_64`, `LC_LOAD_DYLIB`, `LC_SYMTAB`, `LC_CODE_SIGNATURE`, x64/ARM64 disasm) analysis with CLI auto-detection.",
          "Loads sibling MSF 7.00 `.pdb` files in pure safe Rust (`src/pdb.rs`) to recover `S_PUB32`, `S_GPROC32`, and `S_LPROC32` function symbols automatically during PE analysis.",
          "Ships a stdio JSON-RPC 2.0 MCP server (`pe-lens mcp`) exposing `analyze_binary`, `disassemble_function`, `get_xrefs`, `search_bytes`, and `diff_binaries` alongside the flat 3-pane local desktop UI; passes 15/15 cross-platform tests."
        ]
      },
      {
        id: "evalspec",
        repoName: "evalspec",
        title: "evalspec",
        logo: "./assets/logos/evalspec.svg",
        category: "LLM & MCP eval runner",
        version: "v2.3.0",
        language: "Python",
        tags: ["python", "workbench"],
        role: "Author",
        repoUrl: "https://github.com/Kxwie-Studios/evalspec",
        releaseUrl: "https://github.com/Kxwie-Studios/evalspec/releases/tag/v2.3.0",
        stack: "Python 3.11+, stdlib only, MCP JSON-RPC 2.0",
        quickCommand: "python evalspec-2.3.0.pyz run suite.json --stream --trials 5 --record cassettes.jsonl --html report.html",
        preview: {
          src: "./assets/evalspec-preview.webp",
          alt: "evalspec flat desktop HTML workbench showing Pass^3 100%, p50/p95 latency, USD cost, case reliability bars, and per-trial grader verdicts",
          caption: "evalspec offline HTML workbench: per-trial pass/fail heatmap, case latency bars, turn waterfall, and exact grader details."
        },
        blurb: "Zero-dependency Python runner for testing LLM and agent prompts before shipping. SSE/NDJSON streaming (`ttft_ms`, `tokens_per_sec`), live stdio MCP servers and sandboxed `command_tools` with offline cassette replay, pairwise position-swapped majority-vote `llm_judge`, paired bootstrap CIs, composite GitHub Action, and desktop HTML workbenches.",
        details: [
          "Adds stdlib SSE/NDJSON streaming (`--stream`) across OpenAI, Anthropic, Gemini, and Ollama recording per-trial `ttft_ms`, `tokens_per_sec`, and suite `p50_ttft_ms`, plus a `max_ttft_ms` latency grader.",
          "Adds live stdio JSON-RPC 2.0 `McpStdioClient` (`initialize`, `tools/list`, `tools/call`) and allowlisted argv-only `command_tools` for real multi-turn agent evaluations, recording `discovered_tools` and `tool_interactions` into cassettes for deterministic offline CI replay.",
          "Upgrades `llm_judge` with pairwise position-swapped A/B comparison (`reference`/`baseline`, `swap_order: true`), multi-sample majority voting (`samples: N`), and structured JSON `response_format` enforcement alongside paired bootstrap 95% CIs on `evalspec diff`.",
          "Ships a reusable zero-dependency composite GitHub Action (`action.yml`), prompt-cached billing, standalone flat desktop HTML workbenches, JUnit/SARIF output, and a single `.pyz` zipapp; passes 11/11 strict `-W error` tests."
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
    pushed_at: "2027-01-01T10:34:18Z",
    latest_release: {
      tag: "v2.4.0",
      url: "https://github.com/Kxwie-Studios/kiwi-llvm/releases/tag/v2.4.0",
      asset_name: "libKiwiLlvmPass-linux-x86_64-llvm20.so",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-llvm/releases/download/v2.4.0/libKiwiLlvmPass-linux-x86_64-llvm20.so",
      asset_size: 856360
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-llvm/actions" }
  },
  {
    name: "kiwi-pack",
    full_name: "Kxwie-Studios/kiwi-pack",
    html_url: "https://github.com/Kxwie-Studios/kiwi-pack",
    language: "Rust",
    pushed_at: "2027-01-01T10:24:08Z",
    latest_release: {
      tag: "v2.1.0",
      url: "https://github.com/Kxwie-Studios/kiwi-pack/releases/tag/v2.1.0",
      asset_name: "kiwi-pack-windows-x86_64.exe",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-pack/releases/download/v2.1.0/kiwi-pack-windows-x86_64.exe",
      asset_size: 1910784
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-pack/actions" }
  },
  {
    name: "kiwi-dump",
    full_name: "Kxwie-Studios/kiwi-dump",
    html_url: "https://github.com/Kxwie-Studios/kiwi-dump",
    language: "Rust",
    pushed_at: "2027-01-01T10:07:59Z",
    latest_release: {
      tag: "v1.3.0",
      url: "https://github.com/Kxwie-Studios/kiwi-dump/releases/tag/v1.3.0",
      asset_name: "kiwi-dump-windows-x86_64.exe",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-dump/releases/download/v1.3.0/kiwi-dump-windows-x86_64.exe",
      asset_size: 2005504
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-dump/actions" }
  },
  {
    name: "pe-lens",
    full_name: "Kxwie-Studios/pe-lens",
    html_url: "https://github.com/Kxwie-Studios/pe-lens",
    language: "Rust",
    pushed_at: "2027-01-01T10:02:20Z",
    latest_release: {
      tag: "v2.6.0",
      url: "https://github.com/Kxwie-Studios/pe-lens/releases/tag/v2.6.0",
      asset_name: "pe-lens-windows-x86_64.exe",
      asset_url: "https://github.com/Kxwie-Studios/pe-lens/releases/download/v2.6.0/pe-lens-windows-x86_64.exe",
      asset_size: 2365440
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/pe-lens/actions" }
  },
  {
    name: "kiwi-guard",
    full_name: "Kxwie-Studios/kiwi-guard",
    html_url: "https://github.com/Kxwie-Studios/kiwi-guard",
    language: "Java",
    pushed_at: "2027-01-01T10:26:39Z",
    latest_release: {
      tag: "v3.4.0",
      url: "https://github.com/Kxwie-Studios/kiwi-guard/releases/tag/v3.4.0",
      asset_name: "kiwi-guard-3.4.0.jar",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-guard/releases/download/v3.4.0/kiwi-guard-3.4.0.jar",
      asset_size: 1221121
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-guard/actions" }
  },
  {
    name: "kiwi-native",
    full_name: "Kxwie-Studios/kiwi-native",
    html_url: "https://github.com/Kxwie-Studios/kiwi-native",
    language: "Java",
    pushed_at: "2027-01-01T10:34:20Z",
    latest_release: {
      tag: "v2.4.0",
      url: "https://github.com/Kxwie-Studios/kiwi-native/releases/tag/v2.4.0",
      asset_name: "kiwi-native-2.4.0.jar",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-native/releases/download/v2.4.0/kiwi-native-2.4.0.jar",
      asset_size: 712522
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-native/actions" }
  },
  {
    name: "kiwi-vm",
    full_name: "Kxwie-Studios/kiwi-vm",
    html_url: "https://github.com/Kxwie-Studios/kiwi-vm",
    language: "Rust",
    pushed_at: "2027-01-01T10:02:22Z",
    latest_release: {
      tag: "v2.4.0",
      url: "https://github.com/Kxwie-Studios/kiwi-vm/releases/tag/v2.4.0",
      asset_name: "kiwi-vm-2.4.0.crate",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-vm/releases/download/v2.4.0/kiwi-vm-2.4.0.crate",
      asset_size: 78052
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-vm/actions" }
  },
  {
    name: "kiwi-shield",
    full_name: "Kxwie-Studios/kiwi-shield",
    html_url: "https://github.com/Kxwie-Studios/kiwi-shield",
    language: "Rust",
    pushed_at: "2027-01-01T10:26:37Z",
    latest_release: {
      tag: "v2.4.0",
      url: "https://github.com/Kxwie-Studios/kiwi-shield/releases/tag/v2.4.0",
      asset_name: "kiwi-shield-seal-windows-x86_64.exe",
      asset_url: "https://github.com/Kxwie-Studios/kiwi-shield/releases/download/v2.4.0/kiwi-shield-seal-windows-x86_64.exe",
      asset_size: 2278400
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/kiwi-shield/actions" }
  },
  {
    name: "evalspec",
    full_name: "Kxwie-Studios/evalspec",
    html_url: "https://github.com/Kxwie-Studios/evalspec",
    language: "Python",
    pushed_at: "2027-01-01T10:18:26Z",
    latest_release: {
      tag: "v2.3.0",
      url: "https://github.com/Kxwie-Studios/evalspec/releases/tag/v2.3.0",
      asset_name: "evalspec-2.3.0.pyz",
      asset_url: "https://github.com/Kxwie-Studios/evalspec/releases/download/v2.3.0/evalspec-2.3.0.pyz",
      asset_size: 563544
    },
    ci: { status: "completed", conclusion: "success", url: "https://github.com/Kxwie-Studios/evalspec/actions" }
  },
  {
    name: "kiwitweaks-releases",
    full_name: "Kxwie-Studios/kiwitweaks-releases",
    html_url: "https://github.com/Kxwie-Studios/kiwitweaks-releases",
    language: "Other",
    pushed_at: "2026-12-30T19:38:00Z",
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
