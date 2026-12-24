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
    caption: "Overview — live CPU/GPU telemetry, Auto-Boost, Drift Shield, and stock rollback snapshots."
  },
  {
    id: "bios",
    label: "BIOS",
    src: "./assets/kiwitweaks-bios.webp",
    alt: "KiwiTweaks BIOS screen showing ASUS UEFI detection, Vanguard and FACEIT readiness, HWP/CPPC2 controls, and Reboot to UEFI",
    caption: "BIOS — AMI Aptio IV/V NVRAM diffing and Universal Firmware controls with Secure Boot and TPM 2.0 preserved."
  },
  {
    id: "lab",
    label: "System Lab",
    src: "./assets/kiwitweaks-lab.webp",
    alt: "KiwiTweaks System Lab showing live sleep jitter, DPC/ISR load, 0.507ms global timer resolution, and hardware bottleneck scan",
    caption: "System Lab — live sleep jitter, DPC/ISR load, 0.507ms timer resolution, PCIe MSI-X, and bottleneck checks."
  }
];

export const kiwiTweaks = {
  id: "kiwi-tweaks",
  repoName: "kiwitweaks-releases",
  title: "KiwiTweaks",
  category: "Windows Product",
  version: "v2.5.0",
  role: "Creator & Maintainer",
  websiteUrl: "https://kiwitweaks.net",
  repoUrl: "https://github.com/Kxwie-Studios/kiwitweaks-releases",
  releaseUrl: "https://github.com/Kxwie-Studios/kiwitweaks-releases/releases/tag/v2.5.0",
  stack: "Rust, Tauri v2, Win32/UEFI, React 19, Next.js 16, Cloudflare Workers",
  summary: "Native Windows 10 & 11 tuning app with 358 reversible tweaks, live AMI Aptio BIOS editing, PCIe MSI-X controls, and automatic local backups.",
  quickCommand: null,
  details: [
    "Executes Registry, Service, PowerCfg, Netsh, BCD, IFEO, and NVAPI DRS changes from Rust (kiwi-engine), filtered for Intel hybrid, AMD X3D, NVIDIA/AMD GPUs, and Windows build.",
    "Supports live NVRAM diff and apply with stock backups on desktop AMI Aptio IV/V boards, plus Universal Firmware Mode on other PCs while keeping Secure Boot, TPM 2.0, and HVCI intact for Vanguard and FACEIT.",
    "Includes System Lab (PCIe MSI-X enablement, IRQ pinning, timer jitter checks), Auto Game-Launch Boost for 38 titles at 0.50ms timer resolution, Drift Shield, 23 repairs, and 16 app optimizers.",
    "Stores pre-write snapshots in a local WAL SQLite journal alongside VSS restore points (SRSetRestorePointW), hardened with kiwi-vm and kiwi-shield, and backed by a Next.js 16 site, Hono/Drizzle/PostgreSQL Workers API, and discord.js bot."
  ]
};

export const openSourceProjects = [
  {
    id: "pe-lens",
    repoName: "pe-lens",
    title: "pe-lens",
    category: "Binary Analysis",
    version: "v2.3.0",
    language: "Rust",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/pe-lens",
    releaseUrl: "https://github.com/Kxwie-Studios/pe-lens/releases/tag/v2.3.0",
    stack: "Rust, PE32+ / .NET, x86_64 / ARM64",
    quickCommand: "pe-lens ui sample.exe",
    shortSummary: "Safe-Rust PE32+ inspector with x86/x64/ARM64 disasm, CFG SVG, .NET metadata, and YARA export.",
    details: [
      "Decodes x86, x86_64, and ARM64 EntryPoint instructions with RIP-relative/absolute IAT resolution and draws an interactive clickable EntryPoint CFG SVG in its local browser UI.",
      "Parses .NET CLR BSJB metadata, RSDS PDB GUID/age, VS_VERSION_INFO, RT_MANIFEST/UAC levels, LoadConfig/CET/REPRO, forwarded exports, Authenticode signers, and pre-Authenticode overlays.",
      "Supports live wildcard hex, ASCII, and UTF-16 pattern search (/api/search), paged full-file hex viewing, per-session X-PE-Lens-Token CSRF checks, drag-and-drop triage, and batch CLI mode.",
      "Exports YARA rules anchored to pe.entry_point, computes Mandiant-compliant ordinal imphash, diffs PE files, and ships a standalone Windows x86_64 binary."
    ]
  },
  {
    id: "kiwi-guard",
    repoName: "kiwi-guard",
    title: "Kiwi Guard",
    category: "Java Obfuscator",
    version: "v2.4.0",
    language: "Java",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/kiwi-guard",
    releaseUrl: "https://github.com/Kxwie-Studios/kiwi-guard/releases/tag/v2.4.0",
    stack: "Java 17+, ASM 9, ConstantDynamic",
    quickCommand: "java -jar kiwi-guard-2.4.0.jar --in=app.jar --out=app-obf.jar --preset=strong --verify",
    shortSummary: "22-pass Java 17+ bytecode obfuscator with Mixin, Fabric, Quilt, and NeoForge guards.",
    details: [
      "Uses O(1) indexed mappings and lazy jrt:/ JDK resolution while preserving sealed classes, NestMembers, module-info, Multi-Release JARs, records, and Kotlin/parameter annotations.",
      "Applies salt-coupled ConstantDynamic strings, 32-bit position-dependent stream ciphers for reference hiding, state-machine control-flow flattening, transitive diamond-interface salting, and deterministic --seed runs.",
      "Detects SpongePowered @Mixin, Fabric, Quilt, Forge/NeoForge mods.toml, Java agents, SPI providers, and KiwiNativeLoader bridges, chaining cleanly into Kiwi Native v1.3.0.",
      "Includes ProGuard stack-trace retracing (--retrace --mapOut), ASM CheckClassAdapter verification (--verify), and a shaded JAR release tested on JDK 17, 21, and 25."
    ]
  },
  {
    id: "kiwi-native",
    repoName: "kiwi-native",
    title: "Kiwi Native",
    category: "Java-to-Native Compiler",
    version: "v1.3.0",
    language: "Java",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/kiwi-native",
    releaseUrl: "https://github.com/Kxwie-Studios/kiwi-native/releases/tag/v1.3.0",
    stack: "Java 17+, C11 / JNI",
    quickCommand: "java -jar kiwi-native-1.3.0.jar input.jar output.jar",
    shortSummary: "Transpiles JVM bytecode to parallel C11 JNI units with atomic caches and frame compaction.",
    details: [
      "Uses cross-compiler atomic kn_ptr_load/cas/swap caches, frees global refs in JNI_OnUnload, and compacts JNI local frames on loop backedges so tight loops never overflow HotSpot ref tables.",
      "Generates same-class private $kn_cd_*/$kn_id_* bridges for ConstantDynamic and non-concat invokedynamic, allowing Kiwi Guard v2.4.0 --preset=strong output to compile cleanly under -Xcheck:jni on JDK 17 and 21.",
      "Guards array allocations against negative sizes, interns LDC strings, keys metadata decryption and C switch dispatch off runtime kn_rt_key/kn_flow_mask, and extracts libraries with 0700 permissions.",
      "Splits C output across parallel translation units (kn_unit_*.c) supporting MSVC /MT /MP, clang, gcc, or zig cc pinned to glibc 2.17."
    ]
  },
  {
    id: "kiwi-vm",
    repoName: "kiwi-vm",
    title: "kiwi-vm",
    category: "Rust Bytecode VM",
    version: "v1.3.0",
    language: "Rust",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/kiwi-vm",
    releaseUrl: "https://github.com/Kxwie-Studios/kiwi-vm/releases/tag/v1.3.0",
    stack: "Rust, BLAKE3, MBA",
    quickCommand: "kiwi-vm = { git = \"https://github.com/Kxwie-Studios/kiwi-vm.git\", tag = \"v1.3.0\" }",
    shortSummary: "Bytecode VM and obfuscator with build-keyed opcodes, MBA, and tamper-bound key derivation.",
    details: [
      "KIWI_VM_BUILD_SECRET drives BLAKE3 build-time codegen for 128-bit rolling keystreams, odd multipliers, 256-byte S-boxes, opcode/register permutations, and 3-share masked domain keys.",
      "Runs 30-slot v2 policies with key-release primitives (derive_release_key, seal_release_digest), Dijkstra shortest-path CFG step floors, and x64 prologue checks.",
      "Binds ExecutionProof records to ExecutionContext digests with in-loop bytecode MAC checks and a sticky ARX poison accumulator that silently diverges derived keys on tamper instead of branching on errors.",
      "Used in production by KiwiTweaks; passes 28/28 tests in debug and release with KIWI_VM_REQUIRE_SECRET=1."
    ]
  },
  {
    id: "kiwi-shield",
    repoName: "kiwi-shield",
    title: "kiwi-shield",
    category: "Windows Anti-Tamper",
    version: "v1.3.0",
    language: "Rust",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/kiwi-shield",
    releaseUrl: "https://github.com/Kxwie-Studios/kiwi-shield/releases/tag/v1.3.0",
    stack: "Rust, Win32 / PE32+, TPM 2.0",
    quickCommand: "kiwi-shield = { git = \"https://github.com/Kxwie-Studios/kiwi-shield.git\", tag = \"v1.3.0\" }",
    shortSummary: "Windows anti-tamper crate and zero-unsafe AST CFG flattener with TPM 2.0 DPoP signing.",
    details: [
      "Provides statement-level AST CFG flattening (#[kiwi_obf], #[kiwi_obf(heavy)]) with zero unsafe code, plus Zeroizing obf_str!/obf_bytes!/obf_wstr!/obf_cstr! macros.",
      "Pins transient DLLs under LdrLockLoaderLock via LdrAddRefDll/LdrUnloadDll, checks LDRP_PROCESS_ATTACH_CALLED, guards Segment Heap flags, and hashes PE/IAT/LoadConfig/ntdll syscall stubs.",
      "Includes zero-syscall KUSER_SHARED_DATA checks, multi-thread DR0-DR3/DR7 scans, zero-IAT monitor_guard probes, and SuspendThread-resistant watchdog heartbeats.",
      "Pairs KiwiVm attestation, Trailer v2, and X25519 + ChaCha20-Poly1305 VirtualLock envelopes with CNG TPM 2.0 P-256 DPoP signing (42/42 tests green in debug and release)."
    ]
  },
  {
    id: "evalspec",
    repoName: "evalspec",
    title: "evalspec",
    category: "LLM Eval Harness",
    version: "v2.0.0",
    language: "Python",
    role: "Author",
    repoUrl: "https://github.com/Kxwie-Studios/evalspec",
    releaseUrl: "https://github.com/Kxwie-Studios/evalspec/releases/tag/v2.0.0",
    stack: "Python 3.11+, stdlib only",
    quickCommand: "python evalspec-2.0.0.pyz run suite.json --trials 5 --cache eval.db --html report.html",
    shortSummary: "Zero-dependency LLM and agent eval runner with cost caps, SQLite cache, and HTML reports.",
    details: [
      "Ships native OpenAI-compatible, Anthropic Messages, Google Gemini, Ollama, and keyless localhost adapters with 429/5xx backoff retries and per-trial error isolation.",
      "Supports multi-turn mock-tool agent loops (max_turns, mock_tools), llm_judge rubrics, JSONL/CSV datasets with {{var}} templates, and strict bool-vs-int schema/path/tool graders.",
      "Tracks USD token cost caps (max_cost_usd), caches deterministic responses in WAL SQLite (--cache), and computes pass@k, pass^k, and p50/p95 latencies across parallel workers.",
      "Generates standalone dark/light HTML Run and Diff reports (--html), GitHub Step Summaries (--github-summary), and a single-file evalspec-2.0.0.pyz binary."
    ]
  }
];

export const allProjects = [kiwiTweaks, ...openSourceProjects];

export const outputSamples = [
  {
    id: "pe-lens",
    label: "pe-lens",
    caption: "EntryPoint disassembly and generated YARA rule from C:\\Windows\\System32\\notepad.exe",
    meta: "AMD64 PE32+ · zero unsafe",
    type: "code-pair",
    panes: [
      {
        label: "Disassembly",
        code: [
          "0x140024600  48 83 ec 28           sub   rsp, 0x28",
          "0x140024604  e8 3f 00 00 00        call  0x140024648        ; __security_init_cookie",
          "0x140024609  48 83 c4 28           add   rsp, 0x28",
          "0x14002460d  e9 8e fe ff ff        jmp   0x1400244a0        ; __scrt_common_main_seh",
          "0x140024648  48 8b 05 f1 a3 01 00  mov   rax, [rip+0x1a3f1] ; KERNEL32!GetSystemTimeAsFileTime",
          "0x14002464f  ff 15 e3 a3 01 00     call  [rip+0x1a3e3]      ; KERNEL32!GetCurrentProcessId"
        ].join("\n")
      },
      {
        label: "YARA output",
        code: [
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
        ].join("\n")
      }
    ]
  },
  {
    id: "guard-native",
    label: "Guard → Native",
    caption: "Kiwi Guard v2.4.0 bytecode lowered directly by Kiwi Native v1.3.0 into C11 JNI",
    meta: "Verified under -Xcheck:jni · JDK 17 & 21",
    type: "code-pair",
    panes: [
      {
        label: "Kiwi Guard bytecode",
        code: [
          "LDC ConstantDynamic(\"a\", \"Ljava/lang/String;\", CondyDecrypt, 0x7a91)",
          "INVOKEDYNAMIC r0(String,int) -> RefCipher(0x3f2c9a11)",
          "ILOAD 2 ; BIPUSH 13 ; IXOR",
          "ILOAD 2 ; BIPUSH 13 ; IAND ; ICONST_1 ; ISHL ; IADD",
          "TABLESWITCH (bijective state map -> flattened switch)"
        ].join("\n")
      },
      {
        label: "Kiwi Native C11",
        code: [
          "(*env)->PushLocalFrame(env, 64);",
          "for (;;) {",
          "  switch (_st ^ _sk ^ kn_flow_mask) {",
          "    case 0x41d29e17U:",
          "      jclass c = kn_ptr_load(&kn_cls[3]);",
          "      kn_compact_frame(env, _locals, 0x0003u, 64);",
          "      _st = 0x8b14c02aU ^ _sk ^ kn_flow_mask; break;",
          "  }",
          "}"
        ].join("\n")
      }
    ]
  },
  {
    id: "kiwi-shield",
    label: "kiwi-shield",
    caption: "Zero-unsafe AST CFG flattening paired with kiwi-vm tamper-bound key derivation",
    meta: "Rust · Win32 PEB/IAT + TPM 2.0",
    type: "code-pair",
    panes: [
      {
        label: "Protected Rust entry",
        code: [
          "#[kiwi_obf(heavy)]",
          "pub fn unseal_session(ctx: &ExecutionContext, sealed: &[u8]) -> Result<Zeroizing<Vec<u8>>, ShieldError> {",
          "  let label = obf_str!(\"kiwi.session.v2\"); // Zeroizing<String>, decrypted on stack",
          "  let audit = anti_debug::collect_runtime_signals(); // LdrLockLoaderLock + DR0..DR7 + syscall stubs",
          "  let proof = vm.execute_policy_v2(ctx, audit.poison_word())?;",
          "  let key   = proof.derive_release_key(label.as_bytes()); // silently diverges if tampered",
          "  envelope::open_virtuallock(&key, sealed)",
          "}"
        ].join("\n")
      }
    ]
  },
  {
    id: "evalspec",
    label: "evalspec",
    caption: "Baseline vs candidate multi-turn tool-calling diff — click the regressed row for failure trace",
    meta: "pass^5: 92% → 86% · $0.0042 → $0.0031",
    type: "diff-table",
    rows: [
      { id: "pe_triage_packed_upx", base: "5/5", cand: "5/5", delta: "0%", p50: "480ms", kind: "" },
      { id: "yara_rule_valid_syntax", base: "5/5", cand: "5/5", delta: "0%", p50: "510ms", kind: "" },
      {
        id: "agent_multi_turn_lookup",
        base: "5/5",
        cand: "3/5",
        delta: "-40%",
        p50: "690ms",
        kind: "regr",
        trace: "AssertionError: tool_calls[1].name expected 'search_bytes', got 'dump_hex' (trials 2, 4)"
      },
      { id: "json_schema_strict_bool", base: "4/5", cand: "5/5", delta: "+20%", p50: "420ms", kind: "up" }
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
