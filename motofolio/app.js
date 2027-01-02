(() => {
  "use strict";

  /**
   * OWNER SETUP:
   * Paste your deployed Google Apps Script Web App URL (ending in "/exec") here
   * to record waitlist signups into Google Sheets with email alerts.
   * Requests use Content-Type: text/plain;charset=utf-8 to avoid CORS preflight.
   * While empty, the form validates accessibly and prepares a pre-filled mailto
   * draft instead of simulating a server save.
   */
  const WAITLIST_ENDPOINT = "";
  const CONTACT_EMAIL = "support@yumikasoftware.com";
  const THEME_KEY = "motofolio-color-scheme";
  const LANG_KEY = "motofolio-lang";
  const GAUGE_ARC_LEN = 375.25;

  const PAGE_TITLES = {
    index: {
      en: "Motofolio — Car, Motorcycle & EV Service Book by Yumika Software",
      id: "Motofolio — Buku Servis Mobil, Motor & EV oleh Yumika Software",
    },
    privacy: {
      en: "Privacy Policy — Motofolio by Yumika Software",
      id: "Kebijakan Privasi — Motofolio oleh Yumika Software",
    },
    terms: {
      en: "Terms of Use — Motofolio by Yumika Software",
      id: "Ketentuan Penggunaan — Motofolio oleh Yumika Software",
    },
  };

  const RUNTIME_TEXT = {
    en: {
      wl_sending: "Sending your request…",
      wl_success: "Thanks. Your waitlist request was received. We will only email you about Motofolio beta and launch updates.",
      wl_error_send: "Could not send right now. Please try again or email support@yumikasoftware.com directly.",
      wl_mailto_intro: "The live waitlist form endpoint is not connected yet, so nothing was saved to a server. Open your email app with a pre-filled draft to finish joining:",
      wl_mailto_cta: "Open email draft to support@yumikasoftware.com",
      wl_subject: "Motofolio Beta / Waitlist",
      wl_invalid_summary: "Please review the highlighted fields before submitting.",
      wl_none: "None selected",
      wl_yes: "Yes (14-day Android beta)",
      wl_no: "No",
      status_ok: "OK",
      status_warn: "DUE SOON",
      status_danger: "OVERDUE",
      next_check: "Next check:",
      urgent_overdue: "Action due:",
      interval_lbl: "Interval",
      severe_tag: "0.75× city factor",
      left_km: "left",
      over_km: "overdue",
      days_left: "d left",
      days_over: "d overdue",
      added_suffix: "km added",
      slider_prefix: "+",
      jump_unit: "km",
      est_days: "est.",
      last_at: "Last",
      remaining_prefix: "Est.",
      days_word: "days",
    },
    id: {
      wl_sending: "Mengirim permintaan Anda…",
      wl_success: "Terima kasih. Permintaan daftar tunggu Anda sudah diterima. Kami hanya mengirim email terkait beta dan peluncuran Motofolio.",
      wl_error_send: "Belum dapat mengirim saat ini. Silakan coba lagi atau kirim email langsung ke support@yumikasoftware.com.",
      wl_mailto_intro: "Endpoint formulir daftar tunggu belum terhubung, jadi belum ada data yang disimpan ke server. Buka aplikasi email Anda dengan draf yang sudah terisi untuk melanjutkan:",
      wl_mailto_cta: "Buka draf email ke support@yumikasoftware.com",
      wl_subject: "Beta / Daftar Tunggu Motofolio",
      wl_invalid_summary: "Mohon periksa kolom yang ditandai sebelum mengirim.",
      wl_none: "Tidak dipilih",
      wl_yes: "Ya (beta Android 14 hari)",
      wl_no: "Tidak",
      status_ok: "AMAN",
      status_warn: "SEGERA",
      status_danger: "LEWAT BATAS",
      next_check: "Jadwal terdekat:",
      urgent_overdue: "Perlu servis:",
      interval_lbl: "Interval",
      severe_tag: "faktor macet 0,75×",
      left_km: "tersisa",
      over_km: "lewat",
      days_left: "hari lagi",
      days_over: "hari lewat",
      added_suffix: "km ditambahkan",
      slider_prefix: "+",
      jump_unit: "km",
      est_days: "est.",
      last_at: "Terakhir",
      remaining_prefix: "Est.",
      days_word: "hari",
    },
  };

  const TRANSLATIONS = {
    en: {
      skip_link: "Skip to main content",
      nav_features: "Features",
      nav_story: "How it works",
      nav_pricing: "Pricing",
      nav_faq: "FAQ",
      nav_privacy: "Privacy",
      theme_to_dark: "Switch to dark theme",
      theme_to_light: "Switch to light theme",
      hero_title: "Your vehicle service book, built like a cockpit",
      hero_sub: "Track services, fuel or EV charging, tax dates, and resale PDFs for Android and iOS. Free for 2 vehicles, ad-free, and zero background GPS.",
      hero_cta_primary: "Join Android Beta",
      hero_cta_secondary: "Test the odometer",
      hero_note: "Pre-launch build by Yumika Software. CSV export stays free.",
      veh_scooter_tab: "Scooter 160",
      veh_sport_tab: "Sport 250",
      veh_mpv_tab: "MPV 1.5",
      veh_ev_tab: "EV 72 kWh",
      mode_cluster: "Cluster",
      mode_workshop: "Workshop Card",
      sim_sample_note: "Interactive demo · sample figures",
      legend_ok: "OK",
      legend_warn: "Due soon",
      legend_danger: "Overdue",
      odo_label: "Simulated odometer reading",
      slider_label: "Simulate distance driven since last log",
      jump_reset: "Reset",
      severe_title: "City traffic factor (0.75×)",
      severe_sub: "Shortens oil, CVT, and filter intervals",
      feat_heading: "Every screen answers one ownership question",
      feat_lead: "Designed for the fuel pump, the workshop counter, and resale day.",
      b1_title: "Scan receipts and odometers on your phone",
      b1_body: "Local text recognition extracts cost, volume, date, and mileage into an editable preview. Photos stay off external AI servers.",
      ocr_f_date: "Date",
      ocr_f_vol: "Volume",
      ocr_f_cost: "Total",
      ocr_f_odo: "Odometer",
      b2_title: "Compare real part lifespan across replacements",
      b2_body: "See how long each tire, pad, or belt lasted against the previous set and keep active warranty dates handy.",
      life_prev: "Previous brake set",
      life_curr: "Current brake set",
      b3_title: "Presets for scooters, cars, and EVs",
      b3_body: "Track STNK 1-year/5-year, SIM, KIR, MOT, registration renewals, and separate home AC vs. public DC EV tariffs.",
      pr_r1: "CVT & gear oil",
      pr_r2: "Annual STNK / MOT",
      pr_r3: "EV home vs. DC fast",
      b4_title: "Offline dashboard warning-light guide",
      b4_body: "Check what red or amber cluster symbols mean without searching the web by the roadside.",
      wl_i1_t: "Oil pressure",
      wl_i1_s: "Stop safely and check level",
      wl_i2_t: "Coolant temp",
      wl_i2_s: "Park and let engine cool",
      wl_i3_t: "Check engine",
      wl_i3_s: "Inspect soon if steady",
      wl_i4_t: "12V charging",
      wl_i4_s: "Test battery or alternator",
      story_heading: "Built for the full ownership cycle",
      story_lead: "From a quick fill-up to passing the service book to the next buyer.",
      st1_title: "Log at the pump in under 5 seconds",
      st1_body: "Backdate past services freely and mark missed fill-ups so tank-to-tank averages stay accurate even after a gap.",
      st1_inline: "Flag: previous_missed · weighted km/L preserved",
      st2_title: "Check history before approving shop work",
      st2_body: "Open the Workshop Card in one tap to see last service mileage, active warranties, and parts not yet due.",
      st2_inline: "Last battery change: 14,100 km · Warranty active",
      st3_title: "Forecast due dates without background GPS",
      st3_body: "Rolling velocity uses recent odometer logs to estimate your km/day pace, recalibrating whenever you save a new entry.",
      st3_inline: "0 location permissions · 38 km/day rolling pace",
      st4_title: "Export a Resale Passport PDF",
      st4_body: "Bundle chronological logs, odometer continuity, receipt photos, optional EV SoH%, and a SHA-256 checksum footer.",
      st4_inline: "PDF export · Receipt images · SHA-256 footer",
      sc0_head: "Fuel & Gap Catch-Up",
      sc0_r1: "24 Dec 2026 · 42,810 km",
      sc0_r2: "16 Dec 2026 · Missed fill flag",
      sc0_r2_v: "Excluded from avg",
      sc0_r3: "04 Dec 2026 · Backdated entry",
      sc1_head: "Workshop Anti-Upsell Card",
      sc1_pill: "1-tap view",
      sc1_r1: "Air filter (changed 15,600 km)",
      sc1_r1_v: "OK · skip today",
      sc1_r2: "CVT clean & gear oil",
      sc1_r3: "Battery (12V AGM)",
      sc1_r3_v: "Warranty Aug 2027",
      sc2_head: "Rolling Velocity Forecast",
      sc2_pill: "No GPS",
      sc2_r1: "Recent weighted pace",
      sc2_r2: "Next engine oil (normal)",
      sc2_r3: "With city traffic factor (0.75×)",
      sc3_head: "Resale Passport · PDF",
      sc3_r1: "Odometer continuity",
      sc3_r2: "Latest EV battery SoH",
      sc3_r3: "Attached receipt archive",
      sc3_r3_v: "9 entries + images",
      radar_heading: "Catch efficiency drops before they cost you",
      radar_lead: "Statistical IQR checks flag unusual tanks against your own baseline and suggest practical things to inspect first.",
      radar_sub: "Sample 8-fill fuel log · baseline 13.4 km/L",
      radar_pill: "IQR Outlier",
      radar_band_label: "Normal range",
      radar_annot: "Flagged drop (-17%)",
      rc1_t: "Low tire pressure",
      rc1_b: "Under-inflated tires increase rolling resistance and fuel draw.",
      rc2_t: "Dirty air filter",
      rc2_b: "Restricted airflow often appears after dusty commuting months.",
      rc3_t: "Heavier traffic or load",
      rc3_b: "Switch on the 0.75× traffic factor to shorten service intervals.",
      cmp_heading: "How Motofolio handles common tradeoffs",
      cmp_lead: "Design choices based on recurring feedback in vehicle-app reviews and owner forums (checked December 2026).",
      cmp_col_need: "Owner priority",
      cmp_col_common: "Common pain in existing apps",
      cmp_col_moto: "Motofolio v1.0 design",
      cmp_r1_c1: "Free vehicles & ads",
      cmp_r1_c2: "Several apps cap free tier at 1 vehicle or show mid-entry ads.",
      cmp_r1_c3: "2 vehicles free forever with zero ads.",
      cmp_r2_c1: "Taking your data out",
      cmp_r2_c2: "Some incumbents lock CSV exports behind annual plans.",
      cmp_r2_c3: "CSV export stays free on every tier.",
      cmp_r3_c1: "Battery & privacy",
      cmp_r3_c2: "Background GPS auto-track drains battery and logs transit trips.",
      cmp_r3_c3: "Zero background location permissions; odometer-driven forecasts.",
      cmp_r4_c1: "Platform parity",
      cmp_r4_c2: "Some fuel logs lock reminders on iOS or skip iOS completely.",
      cmp_r4_c3: "Single Flutter codebase targeting identical Android and iOS rules.",
      cmp_r5_c1: "Backdated entries",
      cmp_r5_c2: "Rigid sliders block pre-install service history.",
      cmp_r5_c3: "Enter any past date plus gap-friendly fuel catch-up flag.",
      price_heading: "Store-compliant pricing",
      price_lead: "Indicative pre-launch pricing. Final local prices will appear inside Google Play Billing and Apple StoreKit before release.",
      plan_free_name: "Free",
      plan_free_period: "Forever · Zero ads",
      pf1: "Up to 2 vehicles (motor, car, or EV)",
      pf2: "Unlimited service, fuel, EV, and tax logs",
      pf3: "Dual countdown reminders & Workshop Card",
      pf4: "Offline dashboard warning-light guide",
      pf5: "Free CSV export & Google Drive appData backup",
      plan_cta: "Join Waitlist",
      plan_yr_name: "Pro Annual",
      plan_best_tag: "Recommended",
      plan_yr_period: "Per year · est. Rp 79k–99k/yr (ID)",
      py1: "Unlimited vehicles in one garage",
      py2: "Watermark-free Resale Passport PDF + receipt photos + SHA-256 footer",
      py3: "Cost-per-km analytics & part lifespan comparisons",
      py4: "Unlimited on-device OCR receipt & odometer scans",
      py5: "7-day trial with renewal reminder (when live)",
      plan_cta_yr: "Request Early Access",
      plan_lt_name: "Pro Lifetime",
      plan_lt_period: "One-time · est. Rp 179k–229k (ID)",
      pl1: "All v1.0 Pro local features forever",
      pl2: "Private Google Drive appData backup forever",
      pl3: "No recurring renewal for offline ownership tools",
      price_footnote: "Cloud Sync note (v1.1): real-time multi-device Cloud Sync and Family Garage carry ongoing server costs. When v1.1 ships, those hosted features will be separated as an optional cloud add-on or included in Pro Annual, without locking any existing Lifetime local features.",
      faq_heading: "Frequently asked questions",
      q1: "How does Motofolio estimate service dates without GPS?",
      a1: "Each time you log fuel, EV charging, or a service, you record the real odometer reading (typed in seconds or scanned with on-device OCR). Motofolio calculates a weighted daily km/day average from recent entries to forecast upcoming due dates and recalibrates whenever you add a new reading.",
      q2: "Will my data stay safe if I change phones?",
      a2: "Yes. Enable optional encrypted backup to your private Google Drive appData folder or save a local encrypted backup file anytime. CSV export is always free so you can keep a human-readable copy outside the app.",
      q3: "When is the iOS version coming?",
      a3: "Motofolio is built from a single Flutter codebase targeting Android and iOS. Google Play launches first (starting with the 12-tester, 14-day closed beta), followed by the iOS App Store once initial stability and feedback are validated.",
      q4: "Can I track scooters, motorcycles, and electric cars together?",
      a4: "Yes. Each vehicle keeps its own type, units (km/mi, L/gal/kWh), currency, severe-traffic interval factor, maintenance presets (including CVT/gear oil for matic scooters), and document reminders.",
      q5: "Will you add CSV import from Drivvo, Fuelio, or Fuelly?",
      a5: "A guided CSV importer with column mapping and a dry-run preview is planned for v1.1, alongside optional Cloud Sync, Family Garage, and foreground-only Manual Trip GPS for touring riders or broken speedometers.",
      wl_heading: "Join the waitlist or Android closed beta",
      wl_lead: "Motofolio v1.0 is entering Google Play Closed Testing (minimum 14 continuous days) alongside early interest tracking for iOS.",
      wl_p1: "Get notified once the Android testing link or iOS build opens.",
      wl_p2: "Optional feedback helps refine presets and reports before v1.0.0 goes public.",
      wl_p3: "We only use your email to send Motofolio beta and launch updates.",
      wl_email_label: "Email address",
      wl_email_error: "Please enter a valid email address.",
      wl_platform_label: "Primary phone platform",
      wl_platform_choose: "Choose platform…",
      wl_platform_both: "Both Android and iOS",
      wl_platform_error: "Please select your primary platform.",
      wl_vehicles_legend: "Vehicles you plan to track (optional)",
      wl_v_moto: "Scooter / Motorcycle",
      wl_v_car: "Car (ICE / Hybrid)",
      wl_v_ev: "Electric Vehicle (EV)",
      wl_tester_label: "I can help test the Android beta for 14 days on Google Play.",
      wl_submit: "Join Waitlist",
      wl_direct: "Prefer email? Write directly to support@yumikasoftware.com.",
      footer_copy: "© 2026 Yumika Software. Motofolio is in pre-launch development.",
      footer_privacy: "Privacy Policy",
      footer_terms: "Terms of Use",
      nav_home: "Home",
      nav_terms: "Terms",
      priv_title: "Privacy Policy",
      priv_meta: "Effective date: December 29, 2026 · Controller: Yumika Software · Contact: privacy@yumikasoftware.com",
      priv_intro: "Motofolio is developed by Yumika Software as a local-first vehicle service book, fuel/EV charging log, and document reminder application for Android and iOS. This policy explains what data is processed on your device, when optional cloud backup is used, and your rights under Indonesia's Personal Data Protection Law (UU PDP) and the GDPR.",
      priv_h1: "1. Data You Store in the App",
      priv_p1: "Vehicle profiles, odometer readings, service records, fuel or EV charging logs, part warranties, document expiry dates, optional receipt/document photos, and notes are stored locally on your device in an internal SQLite database. Yumika Software does not operate a server that collects or reads your vehicle logs in v1.0.",
      priv_h2: "2. Permissions & On-Device OCR",
      priv_li_loc: "Location / GPS: Motofolio v1.0 does not request fine or background location permissions.",
      priv_li_cam: "Camera & Photos: Accessed only when you choose to capture or attach a receipt, odometer, or document photo via the system picker or camera intent. OCR runs on-device (Google ML Kit on-device on Android; Apple Vision on iOS). Images are never uploaded to Yumika Software or third-party AI servers.",
      priv_li_notif: "Notifications: Used solely for local maintenance, warranty, and document expiry reminders you configure.",
      priv_li_ads: "Advertising ID & Trackers: Motofolio contains zero third-party advertising SDKs, behavioral analytics SDKs, or heatmap trackers.",
      priv_h3: "3. Optional Google Drive Backup & Limited Use Disclosure",
      priv_p3: "If you manually enable Google Drive Backup, Motofolio requests only the non-sensitive app-specific scope (drive.appdata) to store and restore an encrypted backup file inside your own Google Drive account. Motofolio cannot see, read, or modify any other files in your Drive. Our use and transfer of information received from Google APIs adheres strictly to the Google API Services User Data Policy, including the Limited Use requirements.",
      priv_h4: "4. Diagnostics & Bug Reports",
      priv_p4: "When you voluntarily share a diagnostic summary for support, Motofolio excludes personally identifiable information (PII). Diagnostic snippets contain only app version, build channel, OS version, database schema version, anonymous record counts, and sanitized error messages. Vehicle plate numbers, VINs, costs, photos, and tokens are excluded.",
      priv_h5: "5. Waitlist Website",
      priv_p5: "This website collects your email address, phone platform preference, vehicle types, and optional beta-testing consent only if you submit the waitlist form or email us directly. Submissions are recorded in Yumika Software's private waitlist spreadsheet solely to send Motofolio beta and launch updates and are never sold or shared for third-party marketing.",
      priv_h6: "6. Data Purchases & Billing",
      priv_p6: "Optional Pro purchases are processed exclusively by Google Play Billing or Apple StoreKit. Yumika Software never receives or stores your payment card details.",
      priv_h7: "7. Retention, Export & Deletion Rights",
      priv_p7: "You control your data directly inside the app: you may export a CSV copy, delete individual vehicles or logs, remove your Google Drive backup from Drive settings or inside the app, and revoke Google account access anytime via Google Account security settings. For waitlist deletion or privacy inquiries under UU PDP or GDPR, email privacy@yumikasoftware.com.",
      priv_h8: "8. Changes to This Policy",
      priv_p8: "If future updates introduce opt-in features such as Cloud Sync, Family Garage, or Manual Trip GPS (v1.1+), this policy will be updated clearly before those features launch, with updated effective dates and clear consent prompts inside the app.",
      terms_title: "Terms of Use",
      terms_meta: "Effective date: December 29, 2026 · Publisher: Yumika Software · Contact: support@yumikasoftware.com",
      terms_intro: "By using the Motofolio website or mobile application provided by Yumika Software, you agree to these Terms of Use.",
      terms_h1: "1. Informational Maintenance Tool Only",
      terms_p1: "Motofolio provides personal record-keeping, preset maintenance intervals, rolling odometer forecasts, anomaly alerts, and an offline dashboard warning-light reference for informational convenience only. It does not replace your vehicle manufacturer's owner manual, official inspection/tax agencies, or advice from a qualified mechanic. Always verify safety-critical repairs, fluid specifications, and legal renewal deadlines independently.",
      terms_h2: "2. User Ownership & Backups",
      terms_p2: "You retain full ownership of all records, photos, and PDFs you enter or export in Motofolio. Because v1.0 stores data locally on your device, you are responsible for keeping regular backups (for example, via optional encrypted Google Drive appData backup or local CSV/backup exports).",
      terms_h3: "3. Resale Passport PDF & OCR Accuracy",
      terms_p3: "Resale Passport PDFs reflect user-entered records and checksums generated at export time; Yumika Software does not independently verify vehicle condition, mileage authenticity, or workshop invoices. On-device OCR suggestions may contain errors on blurry or faded receipts and should always be reviewed before saving.",
      terms_h4: "4. Optional Pro Purchases & Subscriptions",
      terms_li1: "All in-app purchases (Pro Annual subscription and Pro Lifetime one-time purchase) are billed through Google Play or the Apple App Store and subject to each store's payment and refund policies.",
      terms_li2: "Annual subscriptions renew automatically unless cancelled at least 24 hours before the end of the current billing period inside your Google Play or App Store account settings.",
      terms_li3: "Lifetime purchases cover all v1.0 local Pro features and personal Google Drive/local backup indefinitely. Any future hosted services with ongoing server costs (such as v1.1 real-time Cloud Sync or Family Garage) will be offered transparently as a separate optional add-on or annual plan without removing purchased local Lifetime features.",
      terms_h5: "5. Acceptable Use",
      terms_p5: "Do not misuse Motofolio to submit unlawful content, reverse-engineer license checks, or falsely represent a self-logged PDF export as a manufacturer- or government-certified document.",
      terms_h6: "6. Limitation of Liability & Contact",
      terms_p6: "Motofolio is provided \"as is\" without warranties of uninterrupted reminders (mobile OS battery restrictions may delay local notifications). To the maximum extent permitted by applicable law, Yumika Software is not liable for indirect losses, late tax fines, or mechanical failures. Questions about these terms can be sent to support@yumikasoftware.com.",
    },
    id: {
      skip_link: "Loncat ke konten utama",
      nav_features: "Fitur",
      nav_story: "Cara kerja",
      nav_pricing: "Harga",
      nav_faq: "FAQ",
      nav_privacy: "Privasi",
      theme_to_dark: "Ganti ke tema gelap",
      theme_to_light: "Ganti ke tema terang",
      hero_title: "Buku servis kendaraan, dirancang seperti kokpit",
      hero_sub: "Catat servis, BBM atau pengisian EV, jadwal pajak, dan PDF jual kembali di Android maupun iOS. Gratis untuk 2 kendaraan, tanpa iklan, dan tanpa GPS latar belakang.",
      hero_cta_primary: "Gabung Beta Android",
      hero_cta_secondary: "Coba odometer",
      hero_note: "Versi pra-rilis oleh Yumika Software. Ekspor CSV tetap gratis.",
      veh_scooter_tab: "Skutik 160",
      veh_sport_tab: "Sport 250",
      veh_mpv_tab: "MPV 1.5",
      veh_ev_tab: "EV 72 kWh",
      mode_cluster: "Klaster",
      mode_workshop: "Kartu Bengkel",
      sim_sample_note: "Demo interaktif · angka contoh",
      legend_ok: "Aman",
      legend_warn: "Segera",
      legend_danger: "Lewat batas",
      odo_label: "Simulasi angka odometer",
      slider_label: "Simulasi jarak tempuh sejak catatan terakhir",
      jump_reset: "Reset",
      severe_title: "Faktor macet berat (0,75×)",
      severe_sub: "Memperpendek interval oli, CVT, dan filter",
      feat_heading: "Setiap layar menjawab satu kebutuhan pemilik",
      feat_lead: "Dirancang untuk SPBU, meja bengkel, dan hari serah terima jual kembali.",
      b1_title: "Pindai struk dan odometer langsung di ponsel",
      b1_body: "Pengenalan teks lokal membaca biaya, liter, tanggal, dan jarak ke pratinjau yang bisa diedit. Foto tidak dikirim ke server AI luar.",
      ocr_f_date: "Tanggal",
      ocr_f_vol: "Volume",
      ocr_f_cost: "Total",
      ocr_f_odo: "Odometer",
      b2_title: "Bandingkan umur pakai suku cadang antarganti",
      b2_body: "Lihat ketahanan ban, kampas rem, atau v-belt dibanding set sebelumnya sekaligus simpan masa garansi aktif.",
      life_prev: "Kampas rem sebelumnya",
      life_curr: "Kampas rem saat ini",
      b3_title: "Preset untuk skutik, mobil, dan EV",
      b3_body: "Pantau STNK 1 tahun/5 tahun, SIM, KIR, MOT, serta pisahkan tarif charger rumah AC dan DC fast publik.",
      pr_r1: "CVT & oli gardan",
      pr_r2: "STNK Tahunan / MOT",
      pr_r3: "EV rumah vs. DC fast",
      b4_title: "Panduan lampu indikator dasbor offline",
      b4_body: "Cek arti simbol merah atau kuning di panel instrumen tanpa perlu mencari di internet saat di tepi jalan.",
      wl_i1_t: "Tekanan oli",
      wl_i1_s: "Menepi aman dan cek volume oli",
      wl_i2_t: "Suhu coolant",
      wl_i2_s: "Parkir dan dinginkan mesin",
      wl_i3_t: "Cek mesin",
      wl_i3_s: "Periksa segera jika menyala terus",
      wl_i4_t: "Pengisian aki 12V",
      wl_i4_s: "Cek kondisi aki atau alternator",
      story_heading: "Menemani seluruh siklus kepemilikan",
      story_lead: "Dari isi bensin cepat hingga menyerahkan buku servis ke pembeli berikutnya.",
      st1_title: "Catat di SPBU kurang dari 5 detik",
      st1_body: "Tambahkan riwayat servis lampau dan tandai pengisian yang terlewat agar rata-rata km/L tetap akurat.",
      st1_inline: "Penanda: previous_missed · rata-rata km/L terjaga",
      st2_title: "Cek riwayat sebelum menyetujui servis tambahan",
      st2_body: "Buka Kartu Bengkel sekali ketuk untuk melihat odometer ganti terakhir, garansi aktif, dan suku cadang yang belum waktunya diganti.",
      st2_inline: "Ganti aki terakhir: 14.100 km · Garansi aktif",
      st3_title: "Prediksi jatuh tempo tanpa GPS latar belakang",
      st3_body: "Laju odometer berbobot menghitung rata-rata km/hari dari catatan terbaru dan menyesuaikan ulang setiap ada entri baru.",
      st3_inline: "0 izin lokasi · laju 38 km/hari",
      st4_title: "Ekspor Paspor Jual Kembali PDF",
      st4_body: "Rangkum kronologi servis, kontinuitas odometer, foto struk, SoH% EV opsional, dan footer checksum SHA-256.",
      st4_inline: "Ekspor PDF · Foto struk · Footer SHA-256",
      sc0_head: "BBM & Catch-Up Jeda",
      sc0_r1: "24 Des 2026 · 42.810 km",
      sc0_r2: "16 Des 2026 · Pengisian terlewat",
      sc0_r2_v: "Dikecualikan dari rata-rata",
      sc0_r3: "04 Des 2026 · Tanggal mundur",
      sc1_head: "Kartu Bengkel Anti-Upsell",
      sc1_pill: "Sekali ketuk",
      sc1_r1: "Filter udara (ganti 15.600 km)",
      sc1_r1_v: "Aman · belum perlu",
      sc1_r2: "Servis CVT & oli gardan",
      sc1_r3: "Aki (12V AGM)",
      sc1_r3_v: "Garansi Agu 2027",
      sc2_head: "Prediksi Laju Odometer",
      sc2_pill: "Tanpa GPS",
      sc2_r1: "Laju harian berbobot",
      sc2_r2: "Oli mesin berikutnya (normal)",
      sc2_r3: "Dengan faktor macet (0,75×)",
      sc3_head: "Paspor Jual Kembali · PDF",
      sc3_r1: "Kontinuitas odometer",
      sc3_r2: "SoH baterai EV terakhir",
      sc3_r3: "Arsip lampiran struk",
      sc3_r3_v: "9 entri + gambar",
      radar_heading: "Deteksi penurunan efisiensi sebelum biaya membengkak",
      radar_lead: "Uji statistik IQR menandai tangki yang jauh lebih boros dibanding rata-rata Anda dan menampilkan hal pertama yang perlu dicek.",
      radar_sub: "Contoh 8 kali isi BBM · dasar 13,4 km/L",
      radar_pill: "Outlier IQR",
      radar_band_label: "Rentang normal",
      radar_annot: "Turun drastis (-17%)",
      rc1_t: "Tekanan ban kurang",
      rc1_b: "Ban kempis meningkatkan hambatan gulir dan konsumsi BBM.",
      rc2_t: "Filter udara kotor",
      rc2_b: "Aliran udara tersumbat sering terjadi setelah rute berdebu.",
      rc3_t: "Macet berat atau muatan",
      rc3_b: "Aktifkan faktor macet 0,75× agar jadwal servis lebih sesuai.",
      cmp_heading: "Cara Motofolio menyikapi kompromi umum",
      cmp_lead: "Pilihan desain berdasarkan keluhan berulang pada ulasan aplikasi kendaraan dan forum pemilik (dicek Desember 2026).",
      cmp_col_need: "Prioritas pemilik",
      cmp_col_common: "Keluhan umum di aplikasi lain",
      cmp_col_moto: "Desain Motofolio v1.0",
      cmp_r1_c1: "Kendaraan gratis & iklan",
      cmp_r1_c2: "Beberapa aplikasi membatasi 1 kendaraan gratis atau menampilkan iklan saat mencatat.",
      cmp_r1_c3: "2 kendaraan gratis selamanya dan tanpa iklan.",
      cmp_r2_c1: "Mengambil data sendiri",
      cmp_r2_c2: "Sebagian kompetitor mengunci ekspor CSV di paket tahunan.",
      cmp_r2_c3: "Ekspor CSV tetap gratis di semua paket.",
      cmp_r3_c1: "Baterai & privasi",
      cmp_r3_c2: "Pelacakan GPS otomatis di latar belakang menguras baterai dan ikut mencatat perjalanan umum.",
      cmp_r3_c3: "Tanpa izin lokasi latar belakang; prediksi berbasis odometer.",
      cmp_r4_c1: "Kesetaraan platform",
      cmp_r4_c2: "Ada aplikasi BBM yang mengunci pengingat di iOS atau belum tersedia di iOS.",
      cmp_r4_c3: "Satu basis kode Flutter dengan aturan fitur sama untuk Android dan iOS.",
      cmp_r5_c1: "Catatan tanggal mundur",
      cmp_r5_c2: "Slider tanggal kaku menghambat input riwayat sebelum instalasi.",
      cmp_r5_c3: "Bebas pilih tanggal lampau ditambah penanda pengisian terlewat.",
      price_heading: "Harga patuh kebijakan store",
      price_lead: "Estimasi harga pra-rilis. Harga lokal final akan tampil di Google Play Billing dan Apple StoreKit sebelum rilis.",
      plan_free_name: "Gratis",
      plan_free_period: "Selamanya · Tanpa iklan",
      pf1: "Hingga 2 kendaraan (motor, mobil, atau EV)",
      pf2: "Catatan servis, BBM, EV, dan pajak tanpa batas",
      pf3: "Pengingat hitung mundur ganda & Kartu Bengkel",
      pf4: "Panduan lampu indikator dasbor offline",
      pf5: "Ekspor CSV gratis & cadangan appData Google Drive",
      plan_cta: "Gabung Daftar Tunggu",
      plan_yr_name: "Pro Tahunan",
      plan_best_tag: "Disarankan",
      plan_yr_period: "Per tahun · est. Rp 79rb–99rb/thn (ID)",
      py1: "Kendaraan tanpa batas dalam satu garasi",
      py2: "Paspor Jual Kembali PDF tanpa watermark + foto struk + footer SHA-256",
      py3: "Analitik biaya/km & perbandingan umur suku cadang",
      py4: "Pindai OCR struk & odometer di perangkat tanpa batas",
      py5: "Uji coba 7 hari dengan pengingat perpanjangan (saat rilis)",
      plan_cta_yr: "Minta Akses Awal",
      plan_lt_name: "Pro Selamanya",
      plan_lt_period: "Sekali bayar · est. Rp 179rb–229rb (ID)",
      pl1: "Seluruh fitur Pro lokal v1.0 selamanya",
      pl2: "Cadangan pribadi appData Google Drive selamanya",
      pl3: "Tanpa biaya perpanjangan untuk alat kepemilikan offline",
      price_footnote: "Catatan Cloud Sync (v1.1): sinkronisasi multi-perangkat real-time dan Garasi Keluarga memerlukan biaya server berkelanjutan. Saat v1.1 hadir, fitur cloud tersebut dipisahkan sebagai add-on opsional atau bagian dari Pro Tahunan, tanpa mengunci fitur lokal Lifetime yang sudah dibeli.",
      faq_heading: "Pertanyaan yang sering diajukan",
      q1: "Bagaimana Motofolio memperkirakan tanggal servis tanpa GPS?",
      a1: "Setiap kali Anda mencatat BBM, pengisian EV, atau servis, Anda memasukkan angka odometer sebenarnya (diketik cepat atau dipindai dengan OCR lokal). Motofolio menghitung rata-rata harian km/hari berbobot dari entri terbaru untuk memprediksi jatuh tempo dan menyesuaikan ulang setiap ada bacaan baru.",
      q2: "Apakah data aman jika saya ganti ponsel?",
      a2: "Ya. Aktifkan cadangan terenkripsi opsional ke folder appData pribadi di Google Drive Anda atau simpan berkas cadangan terenkripsi lokal kapan saja. Ekspor CSV juga selalu gratis agar Anda punya salinan yang mudah dibaca di luar aplikasi.",
      q3: "Kapan versi iOS tersedia?",
      a3: "Motofolio dibangun dari satu basis kode Flutter untuk Android dan iOS. Peluncuran dimulai dari Google Play (uji coba tertutup 12 tester selama 14 hari), lalu dilanjutkan ke Apple App Store setelah stabilitas awal dan masukan tervalidasi.",
      q4: "Bisakah mencatat motor matic, mobil, dan EV bersamaan?",
      a4: "Bisa. Setiap kendaraan menyimpan tipe, satuan (km/mi, L/gal/kWh), mata uang, faktor macet berat, preset perawatan (termasuk CVT dan oli gardan untuk motor matic), serta pengingat dokumen masing-masing.",
      q5: "Apakah akan ada impor CSV dari Drivvo, Fuelio, atau Fuelly?",
      a5: "Fitur impor CSV terpandu dengan pemetaan kolom dan pratinjau simulasi direncanakan untuk v1.1, bersama opsi Cloud Sync, Garasi Keluarga, dan GPS Perjalanan Manual khusus layar aktif untuk touring atau odometer rusak.",
      wl_heading: "Gabung daftar tunggu atau beta tertutup Android",
      wl_lead: "Motofolio v1.0 masuk tahap Pengujian Tertutup Google Play (minimal 14 hari berturut-turut) sekaligus mendata minat awal pengguna iOS.",
      wl_p1: "Dapatkan pemberitahuan saat tautan uji Android atau build iOS dibuka.",
      wl_p2: "Masukan opsional membantu menyempurnakan preset dan laporan sebelum v1.0.0 rilis publik.",
      wl_p3: "Email Anda hanya digunakan untuk kabar beta dan peluncuran Motofolio.",
      wl_email_label: "Alamat email",
      wl_email_error: "Mohon masukkan alamat email yang valid.",
      wl_platform_label: "Platform ponsel utama",
      wl_platform_choose: "Pilih platform…",
      wl_platform_both: "Android dan iOS",
      wl_platform_error: "Mohon pilih platform utama Anda.",
      wl_vehicles_legend: "Kendaraan yang ingin dicatat (opsional)",
      wl_v_moto: "Motor / Skutik Matic",
      wl_v_car: "Mobil (Bensin / Hybrid)",
      wl_v_ev: "Kendaraan Listrik (EV)",
      wl_tester_label: "Saya bersedia membantu uji beta Android selama 14 hari di Google Play.",
      wl_submit: "Gabung Daftar Tunggu",
      wl_direct: "Lebih suka email? Kirim langsung ke support@yumikasoftware.com.",
      footer_copy: "© 2026 Yumika Software. Motofolio sedang dalam tahap pengembangan pra-rilis.",
      footer_privacy: "Kebijakan Privasi",
      footer_terms: "Ketentuan Penggunaan",
      nav_home: "Beranda",
      nav_terms: "Ketentuan",
      priv_title: "Kebijakan Privasi",
      priv_meta: "Tanggal berlaku: 29 Desember 2026 · Pengendali data: Yumika Software · Kontak: privacy@yumikasoftware.com",
      priv_intro: "Motofolio dikembangkan oleh Yumika Software sebagai aplikasi buku servis kendaraan, catatan BBM/pengisian EV, dan pengingat dokumen berbasis local-first untuk Android dan iOS. Kebijakan ini menjelaskan data yang diproses di perangkat Anda, saat cadangan cloud opsional digunakan, serta hak Anda berdasarkan UU Pelindungan Data Pribadi (UU PDP) dan GDPR.",
      priv_h1: "1. Data yang Anda Simpan di Aplikasi",
      priv_p1: "Profil kendaraan, bacaan odometer, catatan servis, log BBM atau pengisian EV, garansi suku cadang, tanggal kedaluwarsa dokumen, foto struk/dokumen opsional, dan catatan disimpan secara lokal di perangkat Anda pada basis data SQLite internal. Pada v1.0, Yumika Software tidak mengoperasikan server yang mengumpulkan atau membaca catatan kendaraan Anda.",
      priv_h2: "2. Izin Perangkat & OCR Lokal",
      priv_li_loc: "Lokasi / GPS: Motofolio v1.0 tidak meminta izin lokasi presisi maupun lokasi latar belakang.",
      priv_li_cam: "Kamera & Foto: Hanya diakses saat Anda memilih mengambil atau melampirkan foto struk, odometer, atau dokumen lewat pemilih sistem atau kamera. OCR berjalan langsung di perangkat (Google ML Kit on-device di Android; Apple Vision di iOS). Gambar tidak pernah diunggah ke Yumika Software atau server AI pihak ketiga.",
      priv_li_notif: "Notifikasi: Hanya digunakan untuk pengingat lokal perawatan, garansi, dan masa berlaku dokumen yang Anda atur.",
      priv_li_ads: "ID Iklan & Pelacak: Motofolio tidak memuat SDK iklan pihak ketiga, SDK analitik perilaku, maupun pelacak heatmap.",
      priv_h3: "3. Cadangan Google Drive Opsional & Pengungkapan Limited Use",
      priv_p3: "Jika Anda mengaktifkan Cadangan Google Drive secara manual, Motofolio hanya meminta cakupan non-sensitif khusus aplikasi (drive.appdata) untuk menyimpan dan memulihkan berkas cadangan terenkripsi di akun Google Drive Anda sendiri. Motofolio tidak dapat melihat, membaca, atau mengubah berkas lain di Drive Anda. Penggunaan dan transfer informasi yang diterima dari Google API mematuhi Kebijakan Data Pengguna Layanan Google API, termasuk ketentuan Limited Use.",
      priv_h4: "4. Diagnostik & Laporan Bug",
      priv_p4: "Saat Anda secara sukarela membagikan ringkasan diagnostik untuk dukungan teknis, Motofolio mengecualikan informasi identitas pribadi (PII). Cuplikan diagnostik hanya memuat versi aplikasi, kanal build, versi OS, versi skema basis data, jumlah catatan anonim, dan pesan galat yang telah disanitasi. Nomor pelat, VIN, biaya, foto, dan token dikecualikan.",
      priv_h5: "5. Situs Daftar Tunggu",
      priv_p5: "Situs ini hanya mengumpulkan alamat email, pilihan platform ponsel, jenis kendaraan, dan persetujuan opsional uji beta apabila Anda mengirim formulir daftar tunggu atau mengirim email langsung kepada kami. Data pendaftaran dicatat pada spreadsheet daftar tunggu pribadi Yumika Software semata-mata untuk mengirim pembaruan beta dan rilis Motofolio serta tidak pernah dijual atau dibagikan untuk pemasaran pihak ketiga.",
      priv_h6: "6. Pembelian & Penagihan",
      priv_p6: "Pembelian Pro opsional diproses sepenuhnya oleh Google Play Billing atau Apple StoreKit. Yumika Software tidak pernah menerima atau menyimpan rincian kartu pembayaran Anda.",
      priv_h7: "7. Retensi, Ekspor & Hak Penghapusan",
      priv_p7: "Anda mengendalikan data langsung dari dalam aplikasi: Anda dapat mengekspor salinan CSV, menghapus kendaraan atau catatan satuan, menghapus cadangan Google Drive lewat pengaturan Drive atau dari aplikasi, serta mencabut akses akun Google kapan saja melalui pengaturan keamanan Akun Google. Untuk penghapusan daftar tunggu atau pertanyaan privasi sesuai UU PDP atau GDPR, hubungi privacy@yumikasoftware.com.",
      priv_h8: "8. Perubahan Kebijakan",
      priv_p8: "Jika pembaruan mendatang menghadirkan fitur opt-in seperti Cloud Sync, Garasi Keluarga, atau GPS Perjalanan Manual (v1.1+), kebijakan ini akan diperbarui secara jelas sebelum fitur tersebut diluncurkan, lengkap dengan tanggal berlaku terbaru dan konfirmasi persetujuan di dalam aplikasi.",
      terms_title: "Ketentuan Penggunaan",
      terms_meta: "Tanggal berlaku: 29 Desember 2026 · Penerbit: Yumika Software · Kontak: support@yumikasoftware.com",
      terms_intro: "Dengan menggunakan situs web atau aplikasi seluler Motofolio yang disediakan oleh Yumika Software, Anda menyetujui Ketentuan Penggunaan ini.",
      terms_h1: "1. Alat Catatan Informatif Saja",
      terms_p1: "Motofolio menyediakan pencatatan pribadi, preset interval perawatan, prediksi laju odometer, peringatan anomali, dan referensi lampu indikator dasbor offline hanya untuk kemudahan informasi. Aplikasi ini tidak menggantikan buku panduan pabrikan, instansi pajak/inspeksi resmi, atau saran mekanik berkualifikasi. Selalu verifikasi perbaikan terkait keselamatan, spesifikasi fluida, dan tenggat pajak secara mandiri.",
      terms_h2: "2. Kepemilikan Pengguna & Cadangan",
      terms_p2: "Anda tetap memegang kepemilikan penuh atas seluruh catatan, foto, dan PDF yang Anda masukkan atau ekspor di Motofolio. Karena v1.0 menyimpan data secara lokal di perangkat Anda, Anda bertanggung jawab menjaga cadangan berkala (misalnya melalui cadangan terenkripsi opsional appData Google Drive atau ekspor CSV/cadangan lokal).",
      terms_h3: "3. Paspor Jual Kembali PDF & Akurasi OCR",
      terms_p3: "Paspor Jual Kembali PDF mencerminkan catatan yang dimasukkan pengguna dan checksum yang dibuat saat ekspor; Yumika Software tidak memverifikasi kondisi kendaraan, keaslian kilometer, atau faktur bengkel secara independen. Saran OCR di perangkat dapat keliru pada struk buram atau pudar dan harus selalu diperiksa sebelum disimpan.",
      terms_h4: "4. Pembelian Pro Opsional & Langganan",
      terms_li1: "Seluruh pembelian dalam aplikasi (langganan Pro Tahunan dan pembelian sekali bayar Pro Selamanya) ditagihkan melalui Google Play atau Apple App Store serta tunduk pada kebijakan pembayaran dan pengembalian dana masing-masing store.",
      terms_li2: "Langganan tahunan diperpanjang otomatis kecuali dibatalkan minimal 24 jam sebelum akhir periode penagihan berjalan melalui pengaturan akun Google Play atau App Store Anda.",
      terms_li3: "Pembelian Pro Selamanya mencakup seluruh fitur lokal Pro v1.0 dan cadangan pribadi Google Drive/lokal tanpa batas waktu. Layanan hosting masa depan yang menimbulkan biaya server berkelanjutan (seperti Cloud Sync real-time atau Garasi Keluarga v1.1) akan ditawarkan secara transparan sebagai add-on opsional terpisah atau paket tahunan tanpa menghapus fitur lokal Lifetime yang telah dibeli.",
      terms_h5: "5. Penggunaan yang Diperbolehkan",
      terms_p5: "Dilarang menyalahgunakan Motofolio untuk menyimpan konten melanggar hukum, melakukan rekayasa balik terhadap pemeriksaan lisensi, atau mengklaim PDF ekspor catatan mandiri sebagai dokumen tersertifikasi pabrikan maupun pemerintah.",
      terms_h6: "6. Batasan Tanggung Jawab & Kontak",
      terms_p6: "Motofolio disediakan \"sebagaimana adanya\" tanpa jaminan pengingat tanpa gangguan (pembatasan baterai OS seluler dapat menunda notifikasi lokal). Sejauh diizinkan oleh hukum yang berlaku, Yumika Software tidak bertanggung jawab atas kerugian tidak langsung, denda keterlambatan pajak, atau kerusakan mekanis. Pertanyaan terkait ketentuan ini dapat dikirim ke support@yumikasoftware.com.",
    },
  };

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function safeStorageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {}
  }

  function safeStorageRemove(key) {
    try {
      localStorage.removeItem(key);
    } catch (_) {}
  }

  function detectPageKey() {
    const path = window.location.pathname.toLowerCase();
    if (/(?:^|\/)privacy(?:\/|\/index\.html|\.html)?$/.test(path)) return "privacy";
    if (/(?:^|\/)terms(?:\/|\/index\.html|\.html)?$/.test(path)) return "terms";
    return "index";
  }

  function formatNumber(n, lang) {
    try {
      return new Intl.NumberFormat(lang === "id" ? "id-ID" : "en-US").format(Math.round(n));
    } catch (_) {
      return String(Math.round(n));
    }
  }

  /* =========================================================
     1. Language Switcher (EN / ID + auto-detect browser id*)
     ========================================================= */
  function detectInitialLang() {
    const saved = safeStorageGet(LANG_KEY);
    if (saved === "id" || saved === "en") return saved;
    const list =
      Array.isArray(navigator.languages) && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language || ""];
    const first = String(list.find((item) => Boolean(item)) || "").trim();
    return /^id\b/i.test(first) ? "id" : "en";
  }

  let currentLang = detectInitialLang();
  const pageKey = detectPageKey();
  const langButtons = document.querySelectorAll(".lang-btn[data-lang]");
  let onLangChanged = null;

  function applyLanguage(lang, persist = false) {
    currentLang = lang === "id" ? "id" : "en";
    const dict = TRANSLATIONS[currentLang];
    document.documentElement.lang = currentLang;

    if (PAGE_TITLES[pageKey] && PAGE_TITLES[pageKey][currentLang]) {
      document.title = PAGE_TITLES[pageKey][currentLang];
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    langButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === currentLang));
    });

    if (persist) {
      safeStorageSet(LANG_KEY, currentLang);
    }

    if (typeof onLangChanged === "function") {
      onLangChanged(currentLang);
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-lang");
      if (target && target !== currentLang) {
        applyLanguage(target, true);
      }
    });
  });

  /* =========================================================
     2. Two-State Theme Toggle (Modern Web Guidance pattern)
     ========================================================= */
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeToggle = document.getElementById("theme-toggle");

  function getSystemScheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function getEffectiveScheme() {
    const val = colorSchemeMeta ? colorSchemeMeta.content : "";
    if (val === "dark" || val === "light") return val;
    return getSystemScheme();
  }

  function applyThemeMeta(scheme) {
    if (!colorSchemeMeta) return;
    if (scheme === "light" || scheme === "dark") {
      colorSchemeMeta.content = scheme;
    } else {
      colorSchemeMeta.content = "light dark";
    }
  }

  if (themeToggle && colorSchemeMeta) {
    themeToggle.addEventListener("click", () => {
      const next = getEffectiveScheme() === "dark" ? "light" : "dark";
      applyThemeMeta(next);
      if (next === getSystemScheme()) {
        safeStorageRemove(THEME_KEY);
      } else {
        safeStorageSet(THEME_KEY, next);
      }
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key === THEME_KEY) {
      applyThemeMeta(event.newValue);
    } else if (event.key === LANG_KEY) {
      applyLanguage(event.newValue === "id" ? "id" : "en", false);
    }
  });

  /* =========================================================
     3. Interactive Instrument Cluster Simulator
     ========================================================= */
  function initCockpit() {
    const vehicles = window.MOTOFOLIO_VEHICLES;
    const cockpit = document.getElementById("cockpit");
    if (!cockpit || !vehicles) return;

    const vehButtons = Array.from(cockpit.querySelectorAll(".veh-btn[data-vehicle]"));
    const switcher = cockpit.querySelector(".vehicle-switcher");
    const indicator = document.getElementById("switcher-indicator");
    const modeButtons = Array.from(cockpit.querySelectorAll(".mode-btn[data-mode]"));
    const vehModelEl = document.getElementById("veh-model");
    const vehSpecEl = document.getElementById("veh-spec");
    const svgMount = document.getElementById("veh-svg-mount");
    const pinsMount = document.getElementById("veh-pins");
    const odoDrum = document.getElementById("odo-drum");
    const slider = document.getElementById("odo-slider");
    const sliderDelta = document.getElementById("slider-delta");
    const jumpButtons = Array.from(cockpit.querySelectorAll(".jump-btn[data-jump]"));
    const severeBtn = document.getElementById("severe-toggle");
    const severeWrap = document.getElementById("severe-switch-wrap");
    const serviceGrid = document.getElementById("service-grid");
    const gaugeArc = document.getElementById("gauge-arc");
    const gaugeNeedle = document.getElementById("gauge-needle");
    const gaugeStatus = document.getElementById("gauge-status");
    const gaugeCaption = document.getElementById("gauge-caption");
    const workshopBanner = document.getElementById("workshop-banner");
    const wkItem = document.getElementById("wk-card-item");
    const wkMeta = document.getElementById("wk-card-meta");
    const wkValid = document.getElementById("wk-card-valid");

    let activeVehicleId = "scooter";
    let addedKm = 0;
    let severeMode = false;
    let activeMode = "cluster";
    let focusedItemId = null;
    let odoDigits = [];
    let odoSepEl = null;
    let ignitionDone = false;

    function buildOdoDrum() {
      odoDrum.innerHTML = "";
      odoDigits = [];
      for (let i = 0; i < 6; i++) {
        if (i === 3) {
          odoSepEl = document.createElement("span");
          odoSepEl.className = "odo-sep";
          odoSepEl.setAttribute("aria-hidden", "true");
          odoSepEl.textContent = currentLang === "id" ? "." : ",";
          odoDrum.appendChild(odoSepEl);
        }
        const slot = document.createElement("span");
        slot.className = "odo-digit";
        slot.setAttribute("aria-hidden", "true");
        const strip = document.createElement("span");
        strip.className = "odo-strip";
        for (let d = 0; d <= 9; d++) {
          const cell = document.createElement("span");
          cell.textContent = String(d);
          strip.appendChild(cell);
        }
        slot.appendChild(strip);
        odoDrum.appendChild(slot);
        odoDigits.push(strip);
      }
      const unit = document.createElement("span");
      unit.className = "odo-unit";
      unit.setAttribute("aria-hidden", "true");
      unit.textContent = "km";
      odoDrum.appendChild(unit);
    }

    function updateOdoDrum(totalKm) {
      const clamped = Math.max(0, Math.min(999999, Math.round(totalKm)));
      const str = String(clamped).padStart(6, "0");
      for (let i = 0; i < 6; i++) {
        odoDigits[i].style.setProperty("--d", str[i]);
      }
      if (odoSepEl) {
        odoSepEl.textContent = currentLang === "id" ? "." : ",";
      }
      odoDrum.setAttribute("aria-label", `${formatNumber(clamped, currentLang)} km`);
    }

    function syncSliderVars() {
      if (!slider) return;
      slider.style.setProperty("--attr-min", slider.min || "0");
      slider.style.setProperty("--attr-max", slider.max || "12000");
      slider.style.setProperty("--control-value", String(addedKm));
      const rt = RUNTIME_TEXT[currentLang];
      const fmtDelta = formatNumber(addedKm, currentLang);
      slider.setAttribute("aria-valuetext", `${fmtDelta} ${rt.added_suffix}`);
      if (sliderDelta) {
        sliderDelta.textContent = `${rt.slider_prefix}${fmtDelta} km`;
      }
    }

    function positionSwitcherPill() {
      if (!indicator || !switcher) return;
      const activeBtn = vehButtons.find((b) => b.getAttribute("data-vehicle") === activeVehicleId);
      if (!activeBtn) return;
      indicator.style.width = `${activeBtn.offsetWidth}px`;
      indicator.style.height = `${activeBtn.offsetHeight}px`;
      indicator.style.transform = `translate(${activeBtn.offsetLeft}px, ${activeBtn.offsetTop}px)`;
    }

    function evaluateItem(item, vehicle) {
      const currentOdo = vehicle.baseOdo + addedKm;
      if (item.kind === "distance") {
        const effInterval =
          severeMode && item.severeAffected ? Math.round(item.interval * 0.75) : item.interval;
        const used = Math.max(0, currentOdo - item.lastOdo);
        const remaining = effInterval - used;
        const pctUsed = effInterval > 0 ? used / effInterval : 1;
        const ratioRemaining = effInterval > 0 ? remaining / effInterval : 0;
        const daysEst = Math.round(remaining / vehicle.velocity);

        let status = "ok";
        if (remaining < 0) status = "danger";
        else if (ratioRemaining <= 0.2) status = "warn";

        return {
          status,
          pctUsed: Math.min(1, Math.max(0, pctUsed)),
          urgency: pctUsed,
          remaining,
          daysEst,
          effInterval,
        };
      }

      // Time-based document item
      const elapsedDays = addedKm / vehicle.velocity;
      const daysLeft = Math.round(item.daysLeftAtBase - elapsedDays);
      const pctUsed = Math.min(1, Math.max(0, (item.intervalDays - daysLeft) / item.intervalDays));
      let status = "ok";
      if (daysLeft < 0) status = "danger";
      else if (daysLeft <= 30) status = "warn";

      return {
        status,
        pctUsed,
        urgency: status === "danger" ? 1.2 + Math.abs(daysLeft) / 365 : status === "warn" ? 0.85 : pctUsed,
        daysLeft,
      };
    }

    function setGaugeVisual(pctUsed, status) {
      const clamped = Math.min(1, Math.max(0, pctUsed));
      const offset = GAUGE_ARC_LEN * (1 - clamped);
      const deg = -125 + clamped * 250;
      const color =
        status === "danger" ? "var(--danger)" : status === "warn" ? "var(--warn)" : "var(--ok)";

      if (gaugeArc) {
        gaugeArc.style.strokeDashoffset = offset.toFixed(2);
        gaugeArc.style.stroke = color;
      }
      if (gaugeNeedle) {
        gaugeNeedle.style.setProperty("--needle-deg", `${deg.toFixed(1)}deg`);
      }
    }

    function applyFocusHighlight() {
      pinsMount.querySelectorAll(".veh-pin").forEach((pin) => {
        pin.classList.toggle("is-focused", pin.getAttribute("data-item") === focusedItemId);
      });
      serviceGrid.querySelectorAll(".svc-row").forEach((row) => {
        row.classList.toggle("is-focused", row.getAttribute("data-item") === focusedItemId);
      });
    }

    function renderVehicleBase() {
      const v = vehicles[activeVehicleId];
      svgMount.innerHTML = v.svg;
      const svgEl = svgMount.querySelector("svg");
      if (svgEl) {
        svgEl.setAttribute("aria-label", v.ariaLabel[currentLang]);
      }

      pinsMount.innerHTML = "";
      v.items.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "veh-pin";
        btn.setAttribute("data-item", item.id);
        btn.setAttribute("data-status", "ok");
        btn.style.setProperty("--x", `${item.pin.x}%`);
        btn.style.setProperty("--y", `${item.pin.y}%`);
        btn.setAttribute("aria-label", item.name[currentLang]);
        btn.addEventListener("mouseenter", () => {
          focusedItemId = item.id;
          applyFocusHighlight();
        });
        btn.addEventListener("mouseleave", () => {
          focusedItemId = null;
          applyFocusHighlight();
        });
        btn.addEventListener("focus", () => {
          focusedItemId = item.id;
          applyFocusHighlight();
        });
        btn.addEventListener("blur", () => {
          focusedItemId = null;
          applyFocusHighlight();
        });
        btn.addEventListener("click", () => {
          focusedItemId = item.id;
          applyFocusHighlight();
          const row = serviceGrid.querySelector(`.svc-row[data-item="${item.id}"]`);
          if (row) row.focus();
        });
        pinsMount.appendChild(btn);
      });
    }

    function renderState(skipGaugeSweep = false) {
      const v = vehicles[activeVehicleId];
      const rt = RUNTIME_TEXT[currentLang];

      vehModelEl.textContent = v.label[currentLang];
      vehSpecEl.textContent = v.spec[currentLang];

      const svgEl = svgMount.querySelector("svg");
      if (svgEl) svgEl.setAttribute("aria-label", v.ariaLabel[currentLang]);

      updateOdoDrum(v.baseOdo + addedKm);
      syncSliderVars();

      // Update jump button localized units
      jumpButtons.forEach((btn) => {
        const val = Number(btn.getAttribute("data-jump"));
        if (val > 0) {
          btn.textContent = `+${formatNumber(val, currentLang)} ${rt.jump_unit}`;
        }
      });

      // Workshop banner
      workshopBanner.hidden = activeMode !== "workshop";
      wkItem.textContent = v.warrantyCard.item[currentLang];
      wkMeta.textContent = v.warrantyCard.meta[currentLang];
      wkValid.textContent = v.warrantyCard.valid[currentLang];

      // Evaluate all items
      let mostUrgent = null;
      const rowsHtml = [];

      v.items.forEach((item) => {
        const evalRes = evaluateItem(item, v);
        if (!mostUrgent || evalRes.urgency > mostUrgent.evalRes.urgency) {
          mostUrgent = { item, evalRes };
        }

        const pinEl = pinsMount.querySelector(`.veh-pin[data-item="${item.id}"]`);
        if (pinEl) {
          pinEl.setAttribute("data-status", evalRes.status);
          pinEl.setAttribute("aria-label", `${item.name[currentLang]} — ${rt["status_" + evalRes.status]}`);
        }

        const chipLabel = rt["status_" + evalRes.status];
        const barWidth = Math.round(evalRes.pctUsed * 100);
        let rightDetail = "";
        let leftDetail = "";

        if (item.kind === "distance") {
          const sevNote = severeMode && item.severeAffected ? ` · ${rt.severe_tag}` : "";
          leftDetail = `${rt.interval_lbl}: ${formatNumber(evalRes.effInterval, currentLang)} km${sevNote}`;
          if (evalRes.remaining >= 0) {
            rightDetail = `${formatNumber(evalRes.remaining, currentLang)} km ${rt.left_km} (${rt.est_days} ~${formatNumber(evalRes.daysEst, currentLang)} ${rt.days_word})`;
          } else {
            rightDetail = `${formatNumber(Math.abs(evalRes.remaining), currentLang)} km ${rt.over_km} (~${formatNumber(Math.abs(evalRes.daysEst), currentLang)} ${rt.days_over})`;
          }
        } else {
          leftDetail = `${rt.interval_lbl}: ${item.intervalDays} ${rt.days_word}`;
          if (evalRes.daysLeft >= 0) {
            rightDetail = `${formatNumber(evalRes.daysLeft, currentLang)} ${rt.days_left}`;
          } else {
            rightDetail = `${formatNumber(Math.abs(evalRes.daysLeft), currentLang)} ${rt.days_over}`;
          }
        }

        rowsHtml.push(
          `<button type="button" class="svc-row${focusedItemId === item.id ? " is-focused" : ""}" data-item="${item.id}">
            <div class="svc-row-top">
              <div>
                <div class="svc-name">${item.name[currentLang]}</div>
                <div class="svc-meta">${item.note[currentLang]}</div>
              </div>
              <span class="svc-chip" data-status="${evalRes.status}">${chipLabel}</span>
            </div>
            <div class="svc-bar" aria-hidden="true">
              <div class="svc-bar-fill" data-status="${evalRes.status}" style="width: ${barWidth}%;"></div>
            </div>
            <div class="svc-detail">
              <span>${leftDetail}</span>
              <span>${rightDetail}</span>
            </div>
          </button>`
        );
      });

      serviceGrid.innerHTML = rowsHtml.join("");
      serviceGrid.querySelectorAll(".svc-row").forEach((row) => {
        const id = row.getAttribute("data-item");
        row.addEventListener("mouseenter", () => {
          focusedItemId = id;
          applyFocusHighlight();
        });
        row.addEventListener("mouseleave", () => {
          focusedItemId = null;
          applyFocusHighlight();
        });
        row.addEventListener("focus", () => {
          focusedItemId = id;
          applyFocusHighlight();
        });
        row.addEventListener("blur", () => {
          focusedItemId = null;
          applyFocusHighlight();
        });
      });

      if (mostUrgent) {
        const { item, evalRes } = mostUrgent;
        const st = evalRes.status;
        gaugeStatus.setAttribute("data-status", st);
        gaugeStatus.textContent = rt["status_" + st];
        const prefix = st === "danger" ? rt.urgent_overdue : rt.next_check;
        gaugeCaption.textContent = `${prefix} ${item.name[currentLang]}`;
        if (!skipGaugeSweep) {
          setGaugeVisual(evalRes.pctUsed, st);
        }
      }

      applyFocusHighlight();
    }

    function runIgnitionSweep() {
      if (ignitionDone) return;
      ignitionDone = true;
      const v = vehicles[activeVehicleId];
      let targetPct = 0.5;
      let targetStatus = "ok";
      let maxU = -1;
      v.items.forEach((item) => {
        const r = evaluateItem(item, v);
        if (r.urgency > maxU) {
          maxU = r.urgency;
          targetPct = r.pctUsed;
          targetStatus = r.status;
        }
      });

      if (prefersReduced) {
        setGaugeVisual(targetPct, targetStatus);
        return;
      }

      setGaugeVisual(0.02, "ok");
      window.setTimeout(() => {
        setGaugeVisual(0.94, "warn");
      }, 120);
      window.setTimeout(() => {
        setGaugeVisual(targetPct, targetStatus);
      }, 540);
    }

    // Event bindings
    vehButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextId = btn.getAttribute("data-vehicle");
        if (!nextId || !vehicles[nextId] || nextId === activeVehicleId) return;
        activeVehicleId = nextId;
        focusedItemId = null;
        vehButtons.forEach((b) => {
          b.setAttribute("aria-pressed", String(b.getAttribute("data-vehicle") === activeVehicleId));
        });
        positionSwitcherPill();
        renderVehicleBase();
        renderState(false);
      });
    });

    modeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.getAttribute("data-mode");
        if (!nextMode || nextMode === activeMode) return;
        activeMode = nextMode;
        modeButtons.forEach((b) => {
          b.setAttribute("aria-pressed", String(b.getAttribute("data-mode") === activeMode));
        });
        renderState(false);
      });
    });

    if (slider) {
      slider.addEventListener("input", () => {
        addedKm = Number(slider.value) || 0;
        renderState(false);
      });
    }

    jumpButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        addedKm = Number(btn.getAttribute("data-jump")) || 0;
        if (slider) slider.value = String(addedKm);
        renderState(false);
      });
    });

    function toggleSevere() {
      severeMode = !severeMode;
      severeBtn.setAttribute("aria-checked", String(severeMode));
      renderState(false);
    }

    if (severeBtn) {
      severeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleSevere();
      });
    }
    if (severeWrap) {
      severeWrap.addEventListener("click", (e) => {
        if (e.target !== severeBtn) toggleSevere();
      });
    }

    window.addEventListener("resize", () => {
      positionSwitcherPill();
    });

    // Hook language switch updates
    onLangChanged = () => {
      renderState(false);
      // Allow font width settle before repositioning active pill
      window.requestAnimationFrame(positionSwitcherPill);
    };

    // Initial mount
    buildOdoDrum();
    renderVehicleBase();
    renderState(true);
    window.requestAnimationFrame(() => {
      positionSwitcherPill();
      runIgnitionSweep();
    });
  }

  /* =========================================================
     4. Precision Mechanical Motion Choreography & Story Stage
     ========================================================= */
  function initStoryAndMotion() {
    const steps = Array.from(document.querySelectorAll(".story-step[data-step-index]"));
    const scenes = Array.from(document.querySelectorAll(".stage-scene[data-scene-index]"));

    function setActiveStory(idx) {
      steps.forEach((el) => {
        el.classList.toggle("is-active", Number(el.getAttribute("data-step-index")) === idx);
      });
      scenes.forEach((el) => {
        el.classList.toggle("is-active", Number(el.getAttribute("data-scene-index")) === idx);
      });
    }

    const radarLine = document.getElementById("radar-line");

    if (
      typeof window.gsap !== "undefined" &&
      typeof window.ScrollTrigger !== "undefined" &&
      !prefersReduced
    ) {
      const gsap = window.gsap;
      const ScrollTrigger = window.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      // Subtle hero arrival without hiding content before JS executes
      gsap.from(".hero-top h1", { y: 20, opacity: 0.01, duration: 0.65, ease: "power3.out", clearProps: "transform,opacity" });
      gsap.from(".hero-side", { y: 16, opacity: 0.01, duration: 0.6, delay: 0.08, ease: "power3.out", clearProps: "transform,opacity" });
      gsap.from("#cockpit", { y: 28, opacity: 0.01, duration: 0.72, delay: 0.14, ease: "power3.out", clearProps: "transform,opacity" });

      // Radar efficiency SVG line draw once on enter
      if (radarLine && typeof radarLine.getTotalLength === "function") {
        const len = radarLine.getTotalLength();
        gsap.set(radarLine, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(radarLine, {
          strokeDashoffset: 0,
          duration: 0.72,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#radar",
            start: "top 75%",
            once: true,
          },
        });
      }

      // 1 Sticky Scroll-Driven Ownership Story on desktop (>= 960px)
      const mm = gsap.matchMedia();
      mm.add("(min-width: 960px)", () => {
        steps.forEach((stepEl) => {
          const idx = Number(stepEl.getAttribute("data-step-index"));
          ScrollTrigger.create({
            trigger: stepEl,
            start: "top 58%",
            end: "bottom 42%",
            onEnter: () => setActiveStory(idx),
            onEnterBack: () => setActiveStory(idx),
          });
        });
      });

      // Allow keyboard/click activation of story steps
      steps.forEach((stepEl) => {
        stepEl.addEventListener("click", () => {
          setActiveStory(Number(stepEl.getAttribute("data-step-index")));
        });
      });
      return;
    }

    // Fallback without GSAP (or reduced motion): IntersectionObserver + click
    if (steps.length > 0 && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveStory(Number(entry.target.getAttribute("data-step-index")));
            }
          });
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
      );
      steps.forEach((stepEl) => {
        io.observe(stepEl);
        stepEl.addEventListener("click", () => {
          setActiveStory(Number(stepEl.getAttribute("data-step-index")));
        });
      });
    }
  }

  /* =========================================================
     5. Accessible Waitlist Form Validation & Apps Script POST
     ========================================================= */
  function initWaitlistForm() {
    const form = document.getElementById("waitlist-form");
    const statusEl = document.getElementById("wl-status");
    if (!form || !statusEl) return;

    const controls = Array.from(form.querySelectorAll("input, select, textarea")).filter(
      (el) => el.hasAttribute("data-error")
    );
    const hasNativeUserInvalid =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("selector(:user-invalid)");

    const touched = new WeakSet();
    const announced = new WeakSet();
    let announceTimer = null;

    const liveRegion = document.createElement("div");
    liveRegion.className = "visually-hidden";
    liveRegion.setAttribute("aria-live", "polite");
    liveRegion.setAttribute("aria-atomic", "true");
    document.body.appendChild(liveRegion);

    function announcePolite(message) {
      if (announceTimer) {
        clearTimeout(announceTimer);
        announceTimer = null;
      }
      liveRegion.textContent = "";
      if (!message) return;
      announceTimer = window.setTimeout(() => {
        liveRegion.textContent = message;
        announceTimer = null;
      }, 500);
    }

    function updateDescribedBy(el, errId, attach) {
      const existing = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errId);
      if (attach && errId) existing.push(errId);
      if (existing.length > 0) {
        el.setAttribute("aria-describedby", existing.join(" "));
      } else {
        el.removeAttribute("aria-describedby");
      }
    }

    function setVisualInvalid(el, invalid) {
      if (!hasNativeUserInvalid || invalid) {
        el.classList.toggle("user-invalid-fallback", invalid);
      }
      if (!invalid) {
        el.classList.remove("user-invalid-fallback");
      }
    }

    function syncAria(el, shouldAnnounce) {
      const errId = el.getAttribute("data-error");
      const errEl = errId ? document.getElementById(errId) : null;
      const isInvalid = !el.validity.valid;

      if (isInvalid && (touched.has(el) || el.matches(".user-invalid-fallback"))) {
        el.setAttribute("aria-invalid", "true");
        if (errId) updateDescribedBy(el, errId, true);
        setVisualInvalid(el, true);
        if (shouldAnnounce && errEl && !announced.has(el)) {
          announced.add(el);
          announcePolite(errEl.textContent.trim());
        }
      } else {
        el.setAttribute("aria-invalid", "false");
        if (errId) updateDescribedBy(el, errId, false);
        setVisualInvalid(el, false);
        announced.delete(el);
      }
    }

    controls.forEach((el) => {
      el.addEventListener("blur", () => {
        if (el.value !== "" || touched.has(el)) {
          touched.add(el);
          syncAria(el, true);
        }
      });
      el.addEventListener("input", () => {
        if (el.validity.valid) syncAria(el, false);
      });
      el.addEventListener("change", () => {
        touched.add(el);
        syncAria(el, true);
      });
      el.addEventListener("invalid", () => {
        touched.add(el);
        announced.add(el);
        syncAria(el, false);
      });
    });

    let suppressResetStatus = false;

    form.addEventListener("reset", () => {
      const keepStatus = suppressResetStatus;
      suppressResetStatus = false;
      window.setTimeout(() => {
        controls.forEach((el) => {
          touched.delete(el);
          announced.delete(el);
          el.classList.remove("user-invalid-fallback");
          syncAria(el, false);
        });
        if (!keepStatus) {
          statusEl.hidden = true;
          statusEl.className = "form-status";
          statusEl.textContent = "";
        }
      }, 0);
    });

    function showStatus(variant, message, linkHref, linkLabel) {
      statusEl.hidden = false;
      statusEl.className = `form-status ${variant}`;
      statusEl.textContent = "";
      statusEl.appendChild(document.createTextNode(message));
      if (linkHref && linkLabel) {
        statusEl.appendChild(document.createTextNode(" "));
        const link = document.createElement("a");
        link.href = linkHref;
        link.textContent = linkLabel;
        statusEl.appendChild(link);
      }
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const rt = RUNTIME_TEXT[currentLang];

      let firstInvalid = null;
      controls.forEach((el) => {
        touched.add(el);
        if (!el.validity.valid && !firstInvalid) firstInvalid = el;
        syncAria(el, false);
      });

      if (firstInvalid) {
        firstInvalid.focus();
        const errId = firstInvalid.getAttribute("data-error");
        const errEl = errId ? document.getElementById(errId) : null;
        announcePolite(errEl ? errEl.textContent.trim() : rt.wl_invalid_summary);
        return;
      }

      const emailInput = form.querySelector("#wl-email");
      const platformSelect = form.querySelector("#wl-platform");
      const testerCheck = form.querySelector("#wl-tester");
      const honeypotInput = form.querySelector("#wl-website");
      const selectedVehicles = Array.from(
        form.querySelectorAll('input[name="vehicles"]:checked')
      ).map((cb) => cb.value);

      const payload = {
        email: emailInput ? emailInput.value.trim() : "",
        platform: platformSelect ? platformSelect.value : "",
        vehicles: selectedVehicles,
        android_tester: Boolean(testerCheck && testerCheck.checked),
        language: currentLang,
        source: "motofolio-web",
        website: honeypotInput ? honeypotInput.value : "",
      };

      const endpoint = WAITLIST_ENDPOINT.trim();
      const submitBtn = form.querySelector('button[type="submit"]');

      if (endpoint) {
        if (submitBtn) submitBtn.disabled = true;
        showStatus("info", rt.wl_sending);
        try {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain;charset=utf-8",
            },
            body: JSON.stringify(payload),
          });
          const result = await response.json().catch(() => ({ ok: true }));
          if (!response.ok || result.ok === false) {
            throw new Error(`HTTP ${response.status}`);
          }
          suppressResetStatus = true;
          form.reset();
          showStatus("ok", rt.wl_success);
          announcePolite(rt.wl_success);
        } catch (_) {
          showStatus("info", rt.wl_error_send, `mailto:${CONTACT_EMAIL}`, CONTACT_EMAIL);
          announcePolite(rt.wl_error_send);
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
        return;
      }

      const vehiclesText = selectedVehicles.length > 0 ? selectedVehicles.join(", ") : rt.wl_none;
      const testerText = payload.android_tester ? rt.wl_yes : rt.wl_no;
      const bodyLines = [
        `Email: ${payload.email}`,
        `Platform: ${payload.platform}`,
        `Vehicles: ${vehiclesText}`,
        `Android 14-day beta: ${testerText}`,
        `Language: ${payload.language}`,
      ];
      const mailtoHref =
        `mailto:${CONTACT_EMAIL}` +
        `?subject=${encodeURIComponent(rt.wl_subject)}` +
        `&body=${encodeURIComponent(bodyLines.join("\n"))}`;

      showStatus("info", rt.wl_mailto_intro, mailtoHref, rt.wl_mailto_cta);
      announcePolite(rt.wl_mailto_intro);
    });
  }

  // Boot
  applyLanguage(currentLang, false);
  initCockpit();
  initStoryAndMotion();
  initWaitlistForm();

  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
})();
