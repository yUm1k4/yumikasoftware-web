/* CamEdit: PDF Scanner & OCR — Interactive Sandbox, EN/ID I18N, & Theme Switcher */
(() => {
  const THEME_KEY = "camedit-color-scheme";
  const LANG_KEY = "camedit-lang";

  const I18N = {
    en: {
      skip_link: "Skip to main content",
      nav_menu: "Menu",
      nav_sandbox: "Sandbox",
      nav_features: "Features",
      nav_compare: "Compare",
      nav_pricing: "Pricing",
      nav_faq: "FAQ",
      nav_home: "Overview",
      nav_privacy: "Privacy",
      nav_terms: "Terms",
      theme_to_dark: "Switch to dark theme",
      theme_to_light: "Switch to light theme",

      hero_badge: "Offline-First · v0.4.0 Android Beta",
      hero_title: "Scan, fix printed text, and export PDF — 100% offline.",
      hero_lead:
        "Built for people switching from Microsoft Lens (retired 2026) and ad-heavy scanners. Edit typos on already-printed pages, stamp anti-crop ID watermarks, compress to exact KB limits, and keep every file strictly on your phone.",
      hero_cta_sandbox: "Try Interactive Sandbox",
      hero_cta_beta: "Request Beta Access",
      trust_1: "100% On-Device (0 Cloud Uploads)",
      trust_2: "0 Ads & 0 Forced Watermarks",
      trust_3: "0 Tracker SDKs & No Account",
      card_sub: "com.yumikasoftware.camedit",
      spec_k1: "Processing",
      spec_v1: "On-device ML Kit OCR",
      spec_k2: "Core Price",
      spec_v2: "Free Forever ($0)",
      spec_k3: "Forced Watermark",
      spec_v3: "Never",
      spec_k4: "Paper Sizes",
      spec_v4: "A4 · F4/Folio · Letter",
      spec_k5: "Backup Policy",
      spec_v5: "allowBackup=false (local)",

      sandbox_eyebrow: "Interactive Sandbox",
      sandbox_title: "Test the core tools right in your browser.",
      sandbox_lead:
        "No upload, no signup. Switch tabs below to try printed-text ink matching, target-KB compression, and 1-tap ID security watermarking using fictional sample data.",
      tab_edit: "Edit Printed Text",
      tab_filter: "Filters & Target KB",
      tab_watermark: "ID / KTP Watermark",

      stage_edit_mode_after: "AFTER (Edited Layer)",
      stage_edit_mode_before: "BEFORE (Original Scan)",
      btn_toggle_before: "Compare Before",
      btn_toggle_after: "Show After",
      doc_org: "NORTHGATE LOGISTICS INC.",
      doc_sub: "Internal Dispatch Memo · Scanned A4",
      doc_no_label: "Ref No.",
      doc_date_label: "Date",
      doc_to_label: "Recipient",
      doc_body:
        "Please confirm receipt of the quarterly inventory crate listed above prior to final warehouse sign-off. Bring this printed copy to Gate 2 for verification.",
      doc_sign_l: "Prepared by: Operations Desk (Sample)",
      doc_sign_r: "Page 1 of 1",
      lbl_edit_no: "Reference Number",
      lbl_edit_date: "Document Date",
      lbl_edit_to: "Recipient Name",
      lbl_font: "Print Font Preset",
      lbl_ink_fade: "Ink Fade Matching",
      sandbox_legal_edit:
        "Responsible use: In-place text editing is for personal typo fixes on your own documents — never for forging official, government, ID, or legal records.",

      stage_filter_label: "Live Scan Preview",
      filter_orig: "Original",
      filter_magic: "Magic Color",
      filter_bw: "B&W Document",
      filter_shadow: "Shadow Removal",
      lbl_filter: "Scan Filter",
      lbl_kb: "Target PDF Size",
      kb_orig: "Original (2.4 MB)",
      kb_1m: "< 1 MB (912 KB)",
      kb_500k: "< 500 KB (468 KB)",
      kb_200k: "< 200 KB (184 KB)",
      kb_meter_lbl: "Estimated PDF Size",
      kb_status_200: "✓ Ready for strict portals (CPNS, Visa, HRD < 200 KB)",
      kb_status_500: "✓ Great for email & job applications (< 500 KB)",
      kb_status_1m: "✓ Balanced crisp quality for archiving (< 1 MB)",
      kb_status_orig: "High-res archival scan (may exceed portal upload limits)",
      filter_doc_title: "SAMPLE APPLICATION SUMMARY",
      filter_doc_p:
        "Uneven desk lamp shadows and warm paper tint are cleaned locally on-device. Combine with A4, F4/Folio, or Letter output presets and RC4-128 password encryption.",
      filter_stamp: "APPROVED SAMPLE",

      stage_wm_label: "Anti-Crop Dummy ID Preview",
      id_card_hdr: "SYNTHETIC SAMPLE IDENTITY CARD",
      id_card_sub: "FICTIONAL DATA FOR DEMO ONLY",
      id_name_lbl: "Name:",
      id_dob_lbl: "DOB:",
      id_addr_lbl: "City:",
      id_addr_val: "Sampleville, XX 00000",
      lbl_wm_agency: "Agency / Purpose",
      lbl_wm_layout: "Watermark Layout",
      wm_layout_tiled: "Diagonal Tiled (Anti-Crop)",
      wm_layout_single: "Single Center Stamp",
      lbl_wm_color: "Ink Color",
      lbl_wm_opacity: "Opacity",
      wm_note:
        "Why tiled? Single corner watermarks are trivial to crop out. Diagonal tiling across the entire card deters unauthorized reuse for loans or KYC.",
      wm_prefix: "FOR ",
      wm_suffix: " VERIFICATION ONLY",

      feat_eyebrow: "Capabilities",
      feat_title: "Everything essential for paperwork, without the bloat.",
      f1_t: "In-Place Printed Text Editor",
      f1_d: "Edit typos directly on scanned photos with bundled Liberation print fonts (Sans, Condensed, Serif, Mono), automatic ink-fade matching, and Undo/Redo.",
      f2_t: "ID/KTP Front + Back & Security Watermark",
      f2_d: "Combine front and back cards onto a single 300 DPI printable sheet and stamp anti-crop diagonal verification watermarks in one tap.",
      f3_t: "Target-KB & Unicode Searchable PDF",
      f3_d: "Hit strict portal caps (<200KB, <500KB, <1MB), choose A4, F4/Folio, or Letter, embed searchable Unicode text, and lock exports with RC4-128 passwords.",
      f4_t: "Merge, Split & Private Vault",
      f4_d: "Reorder pages, merge multiple scans, split pages into new documents, and lock sensitive folders behind device biometrics or PIN.",
      f5_t: "Unbundled On-Device OCR & FTS5",
      f5_d: "Uses Play Services ML Kit locally so the APK stays lean while indexing every scanned document for instant offline full-text search.",
      f6_t: "Zero Telemetry & Redacted Logs",
      f6_d: "No accounts, no ads, no analytics SDKs, and allowBackup=false. Local diagnostic logs redact file paths, emails, phone numbers, and keys automatically.",

      cmp_eyebrow: "Honest Comparison",
      cmp_title: "How CamEdit compares to popular scanners.",
      cmp_lead:
        "Facts checked across public store listings and official notices in 2026–2027. Competitors excel at cloud ecosystems; CamEdit focuses on fast, offline control.",
      cmp_col_feat: "Feature",
      cmp_r1_f: "Offline-First / No Login",
      cmp_r1_c: "✓ Yes, 100% local",
      cmp_r1_cs: "Account pushed",
      cmp_r1_as: "Adobe ID required",
      cmp_r1_ml: "Retired 2026 (OneDrive)",
      cmp_r1_vf: "Optional / Pro login",
      cmp_r2_f: "Ads & Forced Watermark (Free)",
      cmp_r2_c: "✓ None (0 ads, 0 marks)",
      cmp_r2_cs: "Ads + forced watermark",
      cmp_r2_as: "Basic free, Pro upsells",
      cmp_r2_ml: "Discontinued",
      cmp_r2_vf: "Limited free quota",
      cmp_r3_f: "Edit Printed Text + Ink Fade",
      cmp_r3_c: "✓ Built-in on-device",
      cmp_r3_cs: "Paid Pro (cloud sub)",
      cmp_r3_as: "Needs Acrobat Pro",
      cmp_r3_ml: "Not available",
      cmp_r3_vf: "OCR text export only",
      cmp_r4_f: "1-Tap ID Diagonal Watermark",
      cmp_r4_c: "✓ Built-in free",
      cmp_r4_cs: "Paid / manual",
      cmp_r4_as: "Paid Acrobat",
      cmp_r4_ml: "Not available",
      cmp_r4_vf: "Not available",
      cmp_r5_f: "Target-KB (<200KB) & F4",
      cmp_r5_c: "✓ Built-in free",
      cmp_r5_cs: "Paid Pro",
      cmp_r5_as: "Basic / Pro",
      cmp_r5_ml: "Not available",
      cmp_r5_vf: "Basic",
      cmp_r6_f: "Pricing Model",
      cmp_r6_c: "✓ Core Free Forever",
      cmp_r6_cs: "~$49–$59/yr sub",
      cmp_r6_as: "~$10/mo Acrobat Pro",
      cmp_r6_ml: "Retired 2026",
      cmp_r6_vf: "Subscription",
      cmp_foot:
        "Status and pricing reflect publicly available information as of 2026–2027 and may change by each vendor.",

      price_eyebrow: "Transparent Pricing",
      price_title: "No weekly traps. No surprise subscriptions.",
      p1_badge: "Available for Everyone",
      p1_t: "Core Scanner & Editor",
      p1_price: "$0",
      p1_per: "Free forever",
      p1_li1: "✓ Unlimited document & ID card scans",
      p1_li2: "✓ Zero ads and zero forced watermarks",
      p1_li3: "✓ In-place printed text editor with 4 print fonts",
      p1_li4: "✓ Anti-crop diagonal ID/KTP security watermark",
      p1_li5: "✓ Target-KB compression (<200KB / <500KB / <1MB) & F4",
      p1_li6: "✓ Merge, split, searchable Unicode & RC4-128 password PDF",
      p2_badge: "Future Roadmap",
      p2_t: "Optional Studio Support",
      p2_price: "No Sub",
      p2_per: "Never required",
      p2_li1: "Optional Google Play Tips or a one-time Pro Pack later.",
      p2_li2: "No weekly, monthly, or auto-renewing scanner lock-in.",
      p2_li3: "Existing free core scanning, watermark, and PDF tools remain free.",
      p2_li4: "No external donation links embedded inside Android binaries.",

      faq_eyebrow: "FAQ",
      faq_title: "Straight answers before you install.",
      q1: "Is CamEdit a replacement for Microsoft Lens?",
      a1: "Yes. Following Microsoft Lens's 2026 retirement, CamEdit offers a familiar, fast offline workflow — capture, straighten, filter, OCR, and save PDF — without forcing OneDrive or any cloud account.",
      q2: "Does CamEdit ever upload my ID card or documents?",
      a2: "No. Scanning, OCR (via on-device Play Services ML Kit), filtering, text editing, watermarking, and PDF export run locally. CamEdit has no developer cloud server and sets allowBackup=\"false\".",
      q3: "What is allowed with the Edit Printed Text feature?",
      a3: "It is strictly for personal typo fixes, tidying your own notes, or urgent edits to non-official paperwork you own. Forging government IDs, diplomas, bank records, or legal documents is strictly prohibited.",
      q4: "How do I compress a scan under 200 KB for portals?",
      a4: "Choose the B&W Document or Shadow Removal filter, then select the < 200 KB preset in the Export Sheet. CamEdit tunes JPEG quality and resolution automatically before writing your PDF.",
      q5: "Why is the app size smaller in v0.4.0?",
      a5: "v0.4.0 migrates OCR to unbundled Google Play Services ML Kit and trims unused language packs, cutting ~15–20 MB from split APKs while keeping OCR fully on-device.",
      q6: "When will CamEdit launch publicly on Google Play?",
      a6: "CamEdit is currently in pre-release hardening (v0.4.0) ahead of Google Play Closed Testing via Google Group. You can join as an early Android tester below — no spam mailing list.",

      beta_eyebrow: "Privacy-First Beta",
      beta_title: "Join early Android testing — zero spam list.",
      beta_lead:
        "We intentionally avoid third-party waitlist databases and email trackers. Request access to our Android Closed Testing Google Group via email, or inspect verified pre-release builds on GitHub.",
      beta_btn_mail: "Request Beta via Email",
      beta_btn_gh: "View GitHub Pre-Releases",

      footer_copy: "© 2027 Yumika Software. CamEdit is in pre-launch Android testing.",
      footer_privacy: "Privacy Policy",
      footer_terms: "Terms of Use",

      /* Privacy Page */
      priv_title: "Privacy Policy — CamEdit",
      priv_meta: "Last updated: January 2, 2027 · Package: com.yumikasoftware.camedit · Yumika Software",
      priv_intro: "CamEdit: PDF Scanner & OCR is built by Yumika Software as a 100% local, offline-first utility with zero developer servers, zero mandatory accounts, zero ads, and zero behavioral tracking SDKs.",
      priv_h1: "1. Local-Only Data Ownership",
      priv_p1: "All scanned photos, OCR text, signatures, watermarked ID cards, private vault folders, and exported PDFs are stored strictly inside local storage on your device with allowBackup=\"false\". Yumika Software cannot view, access, or recover your files.",
      priv_h2: "2. Minimal Device Permissions",
      priv_li1: "Camera: Capturing document photos, ID cards, and paper signatures.",
      priv_li2: "Photos / Storage: Importing existing images or PDFs and saving/sharing exports.",
      priv_li3: "Biometrics (Fingerprint / Face Unlock): Unlocking private Vault folders strictly via Android/iOS OS APIs.",
      priv_p2_note: "CamEdit does NOT request AD_ID, ACCESS_ADSERVICES, microphone/RECORD_AUDIO, contacts, or location permissions.",
      priv_h3: "3. On-Device ML Kit Processing",
      priv_p3: "Document edge detection and text recognition run locally using Google Play Services ML Kit (Document Scanner & Text Recognition). Document images and OCR results are never uploaded to Yumika Software servers.",
      priv_h4: "4. Local Sanitized Diagnostics",
      priv_p4: "Technical crash/error logs stay on your device. Before being stored or copied, CamEdit automatically redacts local paths, emails, phone numbers, and API keys. Nothing is ever sent automatically — you choose whether to share logs via email.",
      priv_h5: "5. UU PDP (Indonesia) & GDPR Rights",
      priv_p5: "Because CamEdit does not collect or store personal data on remote servers, you maintain full control directly on your device. Deleting a document inside CamEdit or uninstalling the app permanently removes all local data.",
      priv_h6: "6. Contact",
      priv_p6: "For privacy questions or security disclosures, contact privacy@yumikasoftware.com. For general app support, contact support@yumikasoftware.com.",

      /* Terms Page */
      terms_title: "Terms of Use — CamEdit",
      terms_meta: "Effective date: January 2, 2027 · Package: com.yumikasoftware.camedit · Yumika Software",
      terms_intro: "By using the CamEdit website or Android application published by Yumika Software, you agree to these Terms of Use.",
      terms_callout: "IMPORTANT LEGAL NOTICE: CamEdit's In-Place Text Edit feature is strictly for personal typo corrections, tidying your own notes, or urgent edits to non-official paperwork you own. Using CamEdit to forge, alter, or falsify government IDs (KTP/SIM/passports), diplomas, certificates, bank statements, contracts, or any legal/official documents is strictly prohibited.",
      terms_h1: "1. Lawful Use & Anti-Forgery Policy",
      terms_p1: "You are solely responsible for ensuring you have full legal authority to modify any document you process in CamEdit. Yumika Software assumes zero liability for unlawful alterations, fraud, or misrepresentation created with the app.",
      terms_h2: "2. User Ownership & Backup Responsibility",
      terms_p2: "You retain 100% ownership of your scans, signatures, and exported files. Because CamEdit stores data offline with allowBackup=\"false\", you are responsible for exporting backups of important documents before clearing app data or switching devices.",
      terms_h3: "3. OCR, Compression & Watermark Disclaimer",
      terms_p3: "On-device OCR and ink-fade matching may contain inaccuracies on blurry, curled, or low-light captures — always proofread exports before submission. Security watermarks act as a visual deterrent against unauthorized reuse and do not provide cryptographic proof of authenticity.",
      terms_h4: "4. Pricing & Free Core Promise",
      terms_p4: "Core scanning, filtering, text editing, security watermarking, merging/splitting, and PDF export are provided free with zero ads and zero forced watermarks. Any future optional Pro Pack or store-billed tips will comply strictly with Google Play / App Store billing policies.",
      terms_h5: "5. Limitation of Liability & Contact",
      terms_p5: "CamEdit is provided \"as is\" without warranties of uninterrupted availability or acceptance by third-party submission portals. Questions regarding these terms may be sent to support@yumikasoftware.com."
    },
    id: {
      skip_link: "Loncat ke konten utama",
      nav_menu: "Menu",
      nav_sandbox: "Sandbox",
      nav_features: "Fitur",
      nav_compare: "Perbandingan",
      nav_pricing: "Harga",
      nav_faq: "FAQ",
      nav_home: "Ringkasan",
      nav_privacy: "Privasi",
      nav_terms: "Ketentuan",
      theme_to_dark: "Ganti ke tema gelap",
      theme_to_light: "Ganti ke tema terang",

      hero_badge: "100% Offline · Beta Android v0.4.0",
      hero_title: "Scan, edit teks tercetak, & ekspor PDF — 100% offline.",
      hero_lead:
        "Dirancang untuk kebutuhan dokumen harian tanpa iklan dan tanpa watermark paksa. Perbaiki salah ketik pada kertas yang sudah terlanjur dicetak, pasang watermark KTP anti-pinjol, kompres <200KB untuk CPNS/HRD, dan simpan semua file 100% di HP Anda.",
      hero_cta_sandbox: "Coba Sandbox Interaktif",
      hero_cta_beta: "Gabung Beta Tertutup",
      trust_1: "100% Lokal (0 Unggah Cloud)",
      trust_2: "0 Iklan & 0 Watermark Paksa",
      trust_3: "0 SDK Pelacak & Tanpa Akun",
      card_sub: "com.yumikasoftware.camedit",
      spec_k1: "Pemrosesan",
      spec_v1: "ML Kit OCR di Perangkat",
      spec_k2: "Harga Fitur Inti",
      spec_v2: "Gratis Selamanya (Rp 0)",
      spec_k3: "Watermark Paksa",
      spec_v3: "Tidak Pernah",
      spec_k4: "Ukuran Kertas",
      spec_v4: "A4 · F4/Folio · Letter",
      spec_k5: "Kebijakan Backup",
      spec_v5: "allowBackup=false (lokal)",

      sandbox_eyebrow: "Sandbox Interaktif",
      sandbox_title: "Coba langsung fitur utamanya di browser.",
      sandbox_lead:
        "Tanpa unggah file, tanpa daftar. Pindah tab di bawah untuk simulasi edit teks cetak + pudar tinta, kompresi <200KB, dan watermark KTP anti-crop menggunakan data fiktif.",
      tab_edit: "Edit Teks Cetak",
      tab_filter: "Filter & Target KB",
      tab_watermark: "Watermark KTP / ID",

      stage_edit_mode_after: "SESUDAH (Layer Edit)",
      stage_edit_mode_before: "SEBELUM (Scan Asli)",
      btn_toggle_before: "Bandingkan Asli",
      btn_toggle_after: "Lihat Hasil Edit",
      doc_org: "PT LOGISTIK NUSANTARA (CONTOH)",
      doc_sub: "Memo Pengiriman Internal · Scan A4",
      doc_no_label: "Nomor",
      doc_date_label: "Tanggal",
      doc_to_label: "Penerima",
      doc_body:
        "Mohon konfirmasi penerimaan paket inventaris kuartalan di atas sebelum tanda tangan akhir gudang. Bawa lembar cetak ini ke Pos 2 untuk verifikasi.",
      doc_sign_l: "Dibuat oleh: Bagian Operasional (Contoh)",
      doc_sign_r: "Hal 1 dari 1",
      lbl_edit_no: "Nomor Surat",
      lbl_edit_date: "Tanggal Dokumen",
      lbl_edit_to: "Nama Penerima",
      lbl_font: "Gaya Font Cetak",
      lbl_ink_fade: "Pencocokan Tinta Pudar",
      sandbox_legal_edit:
        "Penggunaan bijak: Edit Teks hanya untuk koreksi typo pribadi pada dokumen milik sendiri — dilarang keras untuk memalsukan dokumen resmi, identitas, atau hukum.",

      stage_filter_label: "Pratinjau Filter Langsung",
      filter_orig: "Asli",
      filter_magic: "Magic Color",
      filter_bw: "Dokumen B&W",
      filter_shadow: "Hapus Bayangan",
      lbl_filter: "Filter Pindai",
      lbl_kb: "Target Ukuran PDF",
      kb_orig: "Asli (2.4 MB)",
      kb_1m: "< 1 MB (912 KB)",
      kb_500k: "< 500 KB (468 KB)",
      kb_200k: "< 200 KB (184 KB)",
      kb_meter_lbl: "Estimasi Ukuran PDF",
      kb_status_200: "✓ Lolos batas ketat portal (CPNS, BUMN, HRD < 200 KB)",
      kb_status_500: "✓ Ideal untuk email & lamaran kerja (< 500 KB)",
      kb_status_1m: "✓ Tajam seimbang untuk arsip digital (< 1 MB)",
      kb_status_orig: "Resolusi arsip penuh (bisa melebihi batas unggah portal)",
      filter_doc_title: "RINGKASAN BERKAS CONTOH",
      filter_doc_p:
        "Bayangan lampu meja dan kertas kekuningan dibersihkan lokal di perangkat. Dukung ukuran kertas A4, F4/Folio, Letter, serta sandi PDF RC4-128.",
      filter_stamp: "CONTOH DISETUJUI",

      stage_wm_label: "Pratinjau KTP Fiktif Anti-Crop",
      id_card_hdr: "KARTU IDENTITAS CONTOH (FIKTIF)",
      id_card_sub: "DATA DUMMY HANYA UNTUK SIMULASI",
      id_name_lbl: "Nama:",
      id_dob_lbl: "Lahir:",
      id_addr_lbl: "Kota:",
      id_addr_val: "Kota Contoh, 00000",
      lbl_wm_agency: "Instansi / Keperluan",
      lbl_wm_layout: "Pola Watermark",
      wm_layout_tiled: "Ubin Diagonal (Anti-Crop)",
      wm_layout_single: "Stempel Tengah Tunggal",
      lbl_wm_color: "Warna Tinta",
      lbl_wm_opacity: "Transparansi",
      wm_note:
        "Kenapa berpola ubin diagonal? Watermark satu titik di pojok mudah dipotong (crop). Pola penuh diagonal mencegah penyalahgunaan foto KTP untuk pinjol/KYC liar.",
      wm_prefix: "HANYA UNTUK VERIFIKASI ",
      wm_suffix: "",

      feat_eyebrow: "Fitur Utama",
      feat_title: "Semua yang dibutuhkan urusan berkas, tanpa bloatware.",
      f1_t: "Edit Teks Tercetak di Tempat",
      f1_d: "Koreksi typo langsung di foto dokumen dengan 4 font cetak Liberation (Sans, Condensed, Serif, Mono), efek tinta pudar otomatis, serta Undo/Redo.",
      f2_t: "KTP Depan-Belakang & Watermark Anti-Pinjol",
      f2_d: "Gabung sisi depan-belakang KTP/SIM dalam 1 halaman 300 DPI siap cetak, lengkap dengan watermark diagonal anti-crop sekali ketuk.",
      f3_t: "Kompres Target-KB & PDF Unicode",
      f3_d: "Penuhi syarat ketat CPNS/HRD (<200KB, <500KB, <1MB), pilih F4/Folio/A4, sisipkan teks OCR Unicode yang bisa dicari, dan kunci sandi RC4-128.",
      f4_t: "Gabung, Pisah & Brankas PIN/Biometrik",
      f4_d: "Atur ulang halaman, gabung beberapa dokumen, pisah halaman tertentu ke file baru, dan kunci folder sensitif dengan sidik jari/PIN.",
      f5_t: "OCR On-Device Ringan & Cari FTS5",
      f5_d: "Memakai Play Services ML Kit lokal agar ukuran APK jauh lebih hemat namun seluruh isi dokumen tetap bisa dicari instan secara offline.",
      f6_t: "Tanpa Pelacak & Log Tersensor",
      f6_d: "Tanpa akun, tanpa iklan, tanpa SDK analitik, dan allowBackup=false. Log diagnostik lokal otomatis menyensor path, email, nomor HP, dan kunci.",

      cmp_eyebrow: "Perbandingan Jujur",
      cmp_title: "Posisi CamEdit dibanding scanner populer.",
      cmp_lead:
        "Data mengacu pada pengumuman resmi dan listing toko aplikasi 2026–2027. Kompetitor unggul di ekosistem cloud; CamEdit fokus pada kecepatan dan privasi lokal.",
      cmp_col_feat: "Fitur",
      cmp_r1_f: "Offline-First / Tanpa Login",
      cmp_r1_c: "✓ Ya, 100% lokal",
      cmp_r1_cs: "Mendorong akun",
      cmp_r1_as: "Wajib Adobe ID",
      cmp_r1_ml: "Pensiun 2026 (OneDrive)",
      cmp_r1_vf: "Opsional / Login Pro",
      cmp_r2_f: "Iklan & Watermark Paksa",
      cmp_r2_c: "✓ Tidak ada (0 iklan)",
      cmp_r2_cs: "Iklan + watermark paksa",
      cmp_r2_as: "Gratis dasar, upsell Pro",
      cmp_r2_ml: "Dihentikan",
      cmp_r2_vf: "Kuota gratis terbatas",
      cmp_r3_f: "Edit Teks Cetak + Tinta Pudar",
      cmp_r3_c: "✓ Bawaan on-device",
      cmp_r3_cs: "Pro berbayar (langganan)",
      cmp_r3_as: "Butuh Acrobat Pro",
      cmp_r3_ml: "Tidak tersedia",
      cmp_r3_vf: "Hanya ekspor teks OCR",
      cmp_r4_f: "Watermark KTP Diagonal 1-Tap",
      cmp_r4_c: "✓ Gratis bawaan",
      cmp_r4_cs: "Berbayar / manual",
      cmp_r4_as: "Acrobat berbayar",
      cmp_r4_ml: "Tidak tersedia",
      cmp_r4_vf: "Tidak tersedia",
      cmp_r5_f: "Kompres Target-KB (<200KB) & F4",
      cmp_r5_c: "✓ Gratis bawaan",
      cmp_r5_cs: "Pro berbayar",
      cmp_r5_as: "Dasar / Pro",
      cmp_r5_ml: "Tidak tersedia",
      cmp_r5_vf: "Dasar",
      cmp_r6_f: "Skema Harga",
      cmp_r6_c: "✓ Fitur Inti Gratis",
      cmp_r6_cs: "~$49–$59/thn langganan",
      cmp_r6_as: "~$10/bln Acrobat Pro",
      cmp_r6_ml: "Pensiun 2026",
      cmp_r6_vf: "Langganan",
      cmp_foot:
        "Status dan harga berdasarkan informasi publik 2026–2027 dan dapat berubah sewaktu-waktu oleh masing-masing penyedia.",

      price_eyebrow: "Harga Transparan",
      price_title: "Tanpa jebakan mingguan. Tanpa langganan tersembunyi.",
      p1_badge: "Tersedia untuk Semua",
      p1_t: "Scanner & Editor Inti",
      p1_price: "Rp 0",
      p1_per: "Gratis selamanya",
      p1_li1: "✓ Scan dokumen & KTP tanpa batas kuota",
      p1_li2: "✓ Tanpa iklan dan tanpa watermark paksa",
      p1_li3: "✓ Edit teks cetak di tempat dengan 4 font Liberation",
      p1_li4: "✓ Watermark KTP diagonal anti-crop & anti-pinjol",
      p1_li5: "✓ Kompres target-KB (<200KB / <500KB / <1MB) & F4",
      p1_li6: "✓ Gabung, pisah, PDF Unicode & sandi RC4-128",
      p2_badge: "Rencana Mendatang",
      p2_t: "Dukungan Opsional Studio",
      p2_price: "Tanpa Sub",
      p2_per: "Tidak pernah wajib",
      p2_li1: "Opsi Tip Sukarela Google Play atau Pro Pack sekali beli di masa depan.",
      p2_li2: "Tidak ada langganan mingguan/bulanan yang mengunci fitur scan.",
      p2_li3: "Fitur inti scan, watermark, dan ekspor PDF tetap gratis.",
      p2_li4: "Tanpa tautan donasi pihak ketiga di dalam biner APK/AAB Android.",

      faq_eyebrow: "FAQ",
      faq_title: "Jawaban jujur sebelum Anda mengunduh.",
      q1: "Apakah CamEdit cocok sebagai pengganti Microsoft Lens?",
      a1: "Ya. Setelah Microsoft Lens dipensiunkan pada 2026, CamEdit hadir dengan alur offline cepat — foto, rapikan tepi, filter, OCR, dan simpan PDF — tanpa mewajibkan akun OneDrive atau cloud.",
      q2: "Apakah CamEdit mengunggah KTP atau dokumen saya ke server?",
      a2: "Tidak pernah. Deteksi tepi, OCR (Play Services ML Kit lokal), filter, edit teks, watermark, dan ekspor PDF berjalan 100% di HP Anda. Aplikasi tidak memiliki server pengembang dan memakai allowBackup=\"false\".",
      q3: "Apa batasan penggunaan fitur Edit Teks Tercetak?",
      a3: "Fitur ini khusus untuk koreksi typo pribadi, merapikan catatan, atau perbaikan darurat dokumen non-resmi milik sendiri. Pemalsuan KTP, ijazah, rekening, atau dokumen hukum dilarang keras.",
      q4: "Bagaimana cara kompres PDF di bawah 200 KB untuk CPNS/HRD?",
      a4: "Gunakan filter Dokumen B&W atau Hapus Bayangan, lalu pilih preset < 200 KB saat Ekspor. CamEdit otomatis menyesuaikan kualitas dan resolusi sebelum menyimpan PDF.",
      q5: "Kenapa ukuran APK v0.4.0 jauh lebih kecil?",
      a5: "v0.4.0 memindahkan OCR ke unbundled Play Services ML Kit dan memangkas locale bahasa yang tidak terpakai sehingga ukuran APK turun ~15–20 MB namun tetap berjalan lokal.",
      q6: "Kapan CamEdit rilis penuh di Google Play?",
      a6: "Saat ini CamEdit berada di tahap penguatan pra-rilis (v0.4.0) menuju Closed Testing Google Play via Google Group. Anda dapat mendaftar uji coba lewat email tanpa spam list.",

      beta_eyebrow: "Beta Ramah Privasi",
      beta_title: "Ikut uji coba Android — tanpa daftar spam.",
      beta_lead:
        "Kami sengaja tidak memasang formulir waitlist pihak ketiga atau pelacak email. Minta akses Google Group Closed Testing langsung via email, atau cek rilis pra-uji di GitHub.",
      beta_btn_mail: "Minta Akses Beta via Email",
      beta_btn_gh: "Lihat Pre-Release di GitHub",

      footer_copy: "© 2027 Yumika Software. CamEdit sedang dalam tahap uji coba Android.",
      footer_privacy: "Kebijakan Privasi",
      footer_terms: "Syarat Penggunaan",

      /* Privacy Page */
      priv_title: "Kebijakan Privasi — CamEdit",
      priv_meta: "Diperbarui: 2 Januari 2027 · Paket: com.yumikasoftware.camedit · Yumika Software",
      priv_intro: "CamEdit: PDF Scanner & OCR dibuat oleh Yumika Software sebagai utilitas 100% lokal (offline-first) tanpa server pengembang, tanpa wajib login, tanpa iklan, dan tanpa SDK pelacak.",
      priv_h1: "1. Kepemilikan Data 100% Lokal",
      priv_p1: "Seluruh foto dokumen, teks OCR, tanda tangan, KTP ber-watermark, folder brankas, dan file PDF disimpan eksklusif di penyimpanan lokal perangkat Anda dengan allowBackup=\"false\". Yumika Software tidak dapat melihat atau memulihkan file Anda.",
      priv_h2: "2. Izin Perangkat Minimal",
      priv_li1: "Kamera: Memindai dokumen fisik, kartu identitas, dan foto tanda tangan.",
      priv_li2: "Galeri / Penyimpanan: Mengimpor foto/PDF lama dan menyimpan/membagikan ekspor.",
      priv_li3: "Biometrik (Sidik Jari / Wajah): Membuka folder Brankas melalui API sistem operasi Android/iOS.",
      priv_p2_note: "CamEdit TIDAK meminta izin AD_ID, ACCESS_ADSERVICES, mikrofon/RECORD_AUDIO, kontak, maupun lokasi.",
      priv_h3: "3. Pemrosesan On-Device (ML Kit)",
      priv_p3: "Deteksi tepi dokumen dan pengenalan teks OCR berjalan lokal menggunakan Google Play Services ML Kit. Gambar dokumen dan teks OCR tidak pernah dikirim ke server Yumika Software.",
      priv_h4: "4. Diagnostik Lokal Tersensor",
      priv_p4: "Log error teknis disimpan lokal di perangkat. Sebelum disimpan atau disalin, sistem otomatis menyensor path lokal, email, nomor HP, dan API key. Log tidak pernah dikirim otomatis.",
      priv_h5: "5. Hak Pengguna UU PDP & GDPR",
      priv_p5: "Karena CamEdit tidak menyimpan data pribadi di server jarak jauh, kendali penuh ada di perangkat Anda. Menghapus dokumen di aplikasi atau menghapus instalasi aplikasi akan menghapus seluruh data secara permanen.",
      priv_h6: "6. Kontak",
      priv_p6: "Pertanyaan privasi atau pengungkapan keamanan: privacy@yumikasoftware.com. Dukungan aplikasi umum: support@yumikasoftware.com.",

      /* Terms Page */
      terms_title: "Syarat Penggunaan — CamEdit",
      terms_meta: "Berlaku sejak: 2 Januari 2027 · Paket: com.yumikasoftware.camedit · Yumika Software",
      terms_intro: "Dengan menggunakan situs atau aplikasi Android CamEdit dari Yumika Software, Anda menyetujui Syarat Penggunaan ini.",
      terms_callout: "PERINGATAN HUKUM PENTING: Fitur Edit Teks di tempat khusus untuk koreksi typo pribadi, merapikan catatan sendiri, atau perbaikan darurat dokumen non-resmi milik sendiri. Dilarang keras menyalahgunakan CamEdit untuk memalsukan, mengubah, atau merekayasa KTP/SIM/paspor, ijazah, sertifikat, rekening koran, kontrak, maupun dokumen resmi/hukum lainnya.",
      terms_h1: "1. Penggunaan Sah & Larangan Pemalsuan",
      terms_p1: "Anda bertanggung jawab penuh secara hukum untuk memastikan kewenangan atas setiap dokumen yang diproses di CamEdit. Yumika Software tidak bertanggung jawab atas penyalahgunaan, pemalsuan, atau kerugian akibat modifikasi dokumen oleh pengguna.",
      terms_h2: "2. Kepemilikan Data & Tanggung Jawab Cadangan",
      terms_p2: "Anda memiliki 100% hak atas hasil pindaian, tanda tangan, dan PDF ekspor Anda. Karena CamEdit menyimpan data offline dengan allowBackup=\"false\", Anda disarankan mencadangkan dokumen penting sebelum menghapus data aplikasi atau mengganti perangkat.",
      terms_h3: "3. Penafian Akurasi OCR, Kompresi & Watermark",
      terms_p3: "OCR lokal dan pencocokan tinta pudar dapat menghasilkan kekeliruan pada foto buram atau minim cahaya — selalu periksa ulang sebelum mengirim berkas. Watermark keamanan berfungsi sebagai pencegah visual penyalahgunaan dan bukan bukti kriptografis.",
      terms_h4: "4. Harga & Janji Fitur Inti Gratis",
      terms_p4: "Fitur inti scan, filter, edit teks, watermark keamanan, gabung/pisah, dan ekspor PDF tersedia gratis tanpa iklan dan tanpa watermark paksa. Opsi Pro Pack atau tip di masa depan akan mengikuti kebijakan resmi Google Play / App Store.",
      terms_h5: "5. Batasan Tanggung Jawab & Kontak",
      terms_p5: "CamEdit disediakan \"sebagaimana adanya\" tanpa jaminan penerimaan pada portal unggah pihak ketiga. Pertanyaan terkait syarat ini dapat dikirim ke support@yumikasoftware.com."
    }
  };

  function getSavedTheme() {
    try {
      const val = localStorage.getItem(THEME_KEY);
      return val === "light" || val === "dark" ? val : null;
    } catch (_) {
      return null;
    }
  }

  function applyTheme(theme) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (!meta) return;
    meta.content = theme === "light" || theme === "dark" ? theme : "light dark";
    try {
      if (theme === "light" || theme === "dark") {
        localStorage.setItem(THEME_KEY, theme);
      } else {
        localStorage.removeItem(THEME_KEY);
      }
    } catch (_) {}
  }

  function effectiveDark() {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta && meta.content === "dark") return true;
    if (meta && meta.content === "light") return false;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function getSavedLang() {
    try {
      const val = localStorage.getItem(LANG_KEY);
      if (val === "en" || val === "id") return val;
    } catch (_) {}
    return "en";
  }

  function formatToday(lang) {
    try {
      return new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }).format(new Date()).toUpperCase();
    } catch (_) {
      return "02 JAN 2027";
    }
  }

  let currentLang = getSavedLang();

  function updateTableLabels(lang) {
    const table = document.querySelector(".compare-table");
    if (!table) return;
    table.style.setProperty("--label-2", '"CamEdit"');
    table.style.setProperty("--label-3", '"CamScanner"');
    table.style.setProperty("--label-4", '"Adobe Scan"');
    table.style.setProperty("--label-5", '"Microsoft Lens"');
    table.style.setProperty("--label-6", '"vFlat Scan"');
    table.setAttribute("aria-label", lang === "id" ? "Perbandingan aplikasi scanner" : "Scanner app comparison");
  }

  function updateBetaMailto(lang) {
    const link = document.getElementById("beta-mailto");
    if (!link) return;
    const subject =
      lang === "id"
        ? "Permintaan Beta Tertutup CamEdit v0.4.0 (Android)"
        : "CamEdit v0.4.0 Android Closed Beta Access Request";
    const body =
      lang === "id"
        ? "Halo Tim Yumika Software,\n\nSaya tertarik mengikuti Closed Testing CamEdit di Google Play.\nEmail akun Google Play saya: [isi di sini]\nPerangkat Android / versi OS: [opsional]\n\nTerima kasih!"
        : "Hi Yumika Software Team,\n\nI would like to join the CamEdit Android Closed Testing group on Google Play.\nMy Google Play email: [enter here]\nAndroid device / OS version: [optional]\n\nThanks!";
    link.href = `mailto:support@yumikasoftware.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function applyLanguage(lang) {
    currentLang = lang === "id" ? "id" : "en";
    document.documentElement.lang = currentLang;
    try {
      localStorage.setItem(LANG_KEY, currentLang);
    } catch (_) {}

    const dict = I18N[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.hasOwn(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === currentLang));
    });

    updateTableLabels(currentLang);
    updateBetaMailto(currentLang);
    if (window.__cameditSyncSandbox) window.__cameditSyncSandbox(currentLang);
  }

  // Theme toggle wiring
  const savedTheme = getSavedTheme();
  if (savedTheme) applyTheme(savedTheme);
  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      applyTheme(effectiveDark() ? "light" : "dark");
    });
  }

  // Language buttons wiring
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang || "en");
    });
  });

  // Sync popover attribute only on mobile viewports (prevents desktop UA popover overlay)
  const siteMenu = document.getElementById("site-menu");
  if (siteMenu) {
    const mobileMq = window.matchMedia("(max-width: 960px)");
    const syncMenuPopover = () => {
      if (mobileMq.matches) {
        siteMenu.setAttribute("popover", "auto");
      } else {
        if (typeof siteMenu.hidePopover === "function" && siteMenu.matches(":popover-open")) {
          siteMenu.hidePopover();
        }
        siteMenu.removeAttribute("popover");
      }
    };
    syncMenuPopover();
    if (typeof mobileMq.addEventListener === "function") {
      mobileMq.addEventListener("change", syncMenuPopover);
    }
    siteMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        if (siteMenu.hasAttribute("popover") && typeof siteMenu.hidePopover === "function" && siteMenu.matches(":popover-open")) {
          siteMenu.hidePopover();
        }
      });
    });
  }

  // Sync styled native range sliders (Modern Web Guidance fallback for attr()/progress())
  function syncSliderVisual(slider) {
    if (!slider) return;
    slider.style.setProperty("--attr-min", slider.min || "0");
    slider.style.setProperty("--attr-max", slider.max || "100");
    slider.style.setProperty("--control-value", slider.value);
    slider.setAttribute("aria-valuetext", `${slider.value}%`);
  }

  // Interactive Sandbox wiring (only when sandbox exists on page)
  const sandbox = document.getElementById("sandbox");
  if (sandbox) {
    const tabs = Array.from(sandbox.querySelectorAll('[role="tab"]'));
    const panels = Array.from(sandbox.querySelectorAll('[role="tabpanel"]'));

    function activateTab(tab, shouldFocus = false) {
      tabs.forEach((t, idx) => {
        const selected = t === tab;
        t.setAttribute("aria-selected", String(selected));
        t.tabIndex = selected ? 0 : -1;
        const p = panels[idx];
        if (p) {
          if (selected) {
            p.hidden = false;
          } else {
            p.hidden = "until-found";
          }
        }
      });
      if (shouldFocus) tab.focus();
      tab.scrollIntoView({ block: "nearest", inline: "nearest" });
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activateTab(tab, false));
      tab.addEventListener("keydown", (e) => {
        let targetIdx = null;
        if (e.key === "ArrowRight") targetIdx = (idx + 1) % tabs.length;
        else if (e.key === "ArrowLeft") targetIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") targetIdx = 0;
        else if (e.key === "End") targetIdx = tabs.length - 1;
        if (targetIdx !== null) {
          e.preventDefault();
          activateTab(tabs[targetIdx], true);
        }
      });
    });

    // Keep tab state synced if browser find-in-page reveals a hidden="until-found" panel
    panels.forEach((panel, idx) => {
      panel.addEventListener("beforematch", () => {
        if (tabs[idx]) activateTab(tabs[idx], false);
      });
    });

    // --- Tab 1: Edit Printed Text ---
    const paperDoc = document.getElementById("mock-paper");
    const editNoInput = document.getElementById("edit-no-input");
    const editDateInput = document.getElementById("edit-date-input");
    const editToInput = document.getElementById("edit-to-input");
    const fontSelect = document.getElementById("edit-font-select");
    const fadeSlider = document.getElementById("ink-fade-slider");
    const fadeReadout = document.getElementById("ink-fade-value");
    const beforeToggle = document.getElementById("toggle-before-after");
    const stageEditBadge = document.getElementById("stage-edit-badge");

    const previewNo = document.getElementById("preview-no");
    const previewDate = document.getElementById("preview-date");
    const previewTo = document.getElementById("preview-to");

    const BEFORE_VALUES = {
      no: "INV/2026/0841",
      date: "19 Dec 2026",
      to: "Budi Santsuo" // intentional typo in original printed scan
    };

    let showingBefore = false;

    function renderEditPreview() {
      const dict = I18N[currentLang];
      const fade = Number(fadeSlider.value);
      syncSliderVisual(fadeSlider);
      fadeReadout.textContent = `${fade}%`;

      paperDoc.classList.toggle("is-before", showingBefore);
      paperDoc.classList.remove("font-sans", "font-condensed", "font-serif", "font-mono");
      paperDoc.classList.add(`font-${fontSelect.value}`);

      if (showingBefore) {
        previewNo.textContent = BEFORE_VALUES.no;
        previewDate.textContent = BEFORE_VALUES.date;
        previewTo.textContent = BEFORE_VALUES.to;
        stageEditBadge.textContent = dict.stage_edit_mode_before;
        stageEditBadge.className = "chip-badge chip-warn";
        beforeToggle.textContent = dict.btn_toggle_after;
        beforeToggle.setAttribute("aria-pressed", "true");
      } else {
        previewNo.textContent = editNoInput.value || BEFORE_VALUES.no;
        previewDate.textContent = editDateInput.value || BEFORE_VALUES.date;
        previewTo.textContent = editToInput.value || "Budi Santoso";
        stageEditBadge.textContent = dict.stage_edit_mode_after;
        stageEditBadge.className = "chip-badge chip-ok";
        beforeToggle.textContent = dict.btn_toggle_before;
        beforeToggle.setAttribute("aria-pressed", "false");
      }

      const opacity = (1 - fade * 0.0052).toFixed(3);
      const blurPx = (fade * 0.0085).toFixed(2);
      const inkShadow = fade > 8 ? `0 0 ${blurPx}px rgb(20 26 24 / 0.45)` : "none";
      paperDoc.querySelectorAll(".paper-editable").forEach((node) => {
        node.style.opacity = showingBefore ? "0.9" : opacity;
        node.style.textShadow = showingBefore ? "none" : inkShadow;
      });
    }

    [editNoInput, editDateInput, editToInput].forEach((el) => el.addEventListener("input", renderEditPreview));
    fontSelect.addEventListener("change", renderEditPreview);
    fadeSlider.addEventListener("input", renderEditPreview);
    beforeToggle.addEventListener("click", () => {
      showingBefore = !showingBefore;
      renderEditPreview();
    });

    // --- Tab 2: Filters & Target KB ---
    const filterPaper = document.getElementById("mock-filter-paper");
    const filterBtns = Array.from(sandbox.querySelectorAll("[data-filter-btn]"));
    const kbBtns = Array.from(sandbox.querySelectorAll("[data-kb-btn]"));
    const kbSizeOut = document.getElementById("kb-size-out");
    const kbBarFill = document.getElementById("kb-bar-fill");
    const kbStatus = document.getElementById("kb-status");

    let activeKb = "200k";
    const KB_META = {
      orig: { label: "2.4 MB", pct: 100, statusKey: "kb_status_orig", cls: "chip-badge chip-warn" },
      "1m": { label: "912 KB", pct: 46, statusKey: "kb_status_1m", cls: "chip-badge chip-ok" },
      "500k": { label: "468 KB", pct: 26, statusKey: "kb_status_500", cls: "chip-badge chip-ok" },
      "200k": { label: "184 KB", pct: 12, statusKey: "kb_status_200", cls: "chip-badge chip-ok" }
    };

    function renderFilterKb() {
      const dict = I18N[currentLang];
      const info = KB_META[activeKb];
      kbSizeOut.textContent = info.label;
      kbBarFill.style.inlineSize = `${info.pct}%`;
      kbStatus.textContent = dict[info.statusKey];
      kbStatus.className = info.cls;
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.filterBtn;
        filterPaper.setAttribute("data-filter", mode);
        filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      });
    });

    kbBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeKb = btn.dataset.kbBtn;
        kbBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        renderFilterKb();
      });
    });

    // --- Tab 3: ID / KTP Security Watermark ---
    const wmAgencyInput = document.getElementById("wm-agency-input");
    const wmLayer = document.getElementById("wm-overlay");
    const wmOpacitySlider = document.getElementById("wm-opacity-slider");
    const wmOpacityOut = document.getElementById("wm-opacity-value");
    const wmLayoutBtns = Array.from(sandbox.querySelectorAll("[data-wm-layout]"));
    const wmColorBtns = Array.from(sandbox.querySelectorAll("[data-wm-color]"));

    let wmLayout = "tiled";
    let wmColor = "#b91c1c";

    function renderWatermark() {
      const dict = I18N[currentLang];
      const opacityPct = Number(wmOpacitySlider.value);
      syncSliderVisual(wmOpacitySlider);
      wmOpacityOut.textContent = `${opacityPct}%`;

      const fallbackAgency = currentLang === "id" ? "BANK BCA" : "ACME BANK";
      const agency = (wmAgencyInput.value.trim() || fallbackAgency).toUpperCase().slice(0, 22);
      const stampText = `${dict.wm_prefix}${agency}${dict.wm_suffix} • ${formatToday(currentLang)}`;

      wmLayer.style.color = wmColor;
      wmLayer.style.opacity = (opacityPct / 100).toFixed(2);
      wmLayer.replaceChildren();

      if (wmLayout === "tiled") {
        const grid = document.createElement("div");
        grid.className = "id-wm-tiled";
        for (let i = 0; i < 12; i++) {
          const item = document.createElement("span");
          item.className = "id-wm-item";
          item.textContent = stampText;
          grid.appendChild(item);
        }
        wmLayer.appendChild(grid);
      } else {
        const badge = document.createElement("div");
        badge.className = "id-wm-single";
        badge.textContent = stampText;
        wmLayer.appendChild(badge);
      }
    }

    wmAgencyInput.addEventListener("input", renderWatermark);
    wmOpacitySlider.addEventListener("input", renderWatermark);
    wmLayoutBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        wmLayout = btn.dataset.wmLayout;
        wmLayoutBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        renderWatermark();
      });
    });
    wmColorBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        wmColor = btn.dataset.wmColor;
        wmColorBtns.forEach((b) => {
          const active = b === btn;
          b.setAttribute("aria-pressed", String(active));
          b.textContent = active ? "✓" : "";
        });
        renderWatermark();
      });
    });

    window.__cameditSyncSandbox = (lang) => {
      if (!wmAgencyInput.dataset.touched) {
        wmAgencyInput.value = lang === "id" ? "BANK BCA" : "ACME BANK";
      }
      renderEditPreview();
      renderFilterKb();
      renderWatermark();
    };
    wmAgencyInput.addEventListener("input", () => {
      wmAgencyInput.dataset.touched = "1";
    });
  }

  applyLanguage(currentLang);
})();
