import type { Dictionary } from './types';

export const id: Dictionary = {
  meta: {
    title: 'VibeMusic — Pemutar studio tenang untuk YouTube Music & audio lokal',
    skipToContent: 'Lewati ke konten utama',
  },
  nav: {
    audio: 'Audio',
    lyrics: 'Lirik',
    privacy: 'Privasi',
    download: 'Unduh',
    contact: 'Kontak',
    openMenu: 'Buka menu navigasi',
    closeMenu: 'Tutup menu navigasi',
    switchToLight: 'Ganti ke mode terang',
    switchToDark: 'Ganti ke mode gelap',
    languageLabel: 'Bahasa',
    sectionRailLabel: 'Bagian halaman',
    sections: [
      { id: 'hero', label: 'Ringkasan' },
      { id: 'audio', label: 'Audio & VibeEQ' },
      { id: 'lyrics', label: 'Lirik & Shazam' },
      { id: 'privacy', label: 'Offline & Sinkron' },
      { id: 'download', label: 'Unduh' },
      { id: 'contact', label: 'Kontak' },
    ],
  },
  hero: {
    headline: 'YouTube Music dan audio lokal, dirancang layaknya konsol studio',
    subtitle:
      'Putar musik tanpa iklan, dengarkan koleksi FLAC dan MP3 lokal Anda, bentuk suara dengan equalizer parametrik, dan baca lirik tersinkronisasi — tanpa API key atau wajib login.',
    primaryCta: 'Unduh APK',
    secondaryCta: 'Jelajahi studio',
    sceneAltDark: 'Konsol turntable hi-fi aluminium gelap dengan pencahayaan tepi biru langit lembut',
    sceneAltLight: 'Turntable hi-fi perak sikat dan panel akustik keramik dalam cahaya pagi lembut',
    bottomSpecs: [
      { label: 'Streaming', value: 'OPUS 160K · Bebas iklan' },
      { label: 'Audio lokal', value: 'FLAC · MP3 · WAV' },
      { label: 'DSP Audio', value: 'VibeEQ Pro + AutoEQ' },
      { label: 'Lirik', value: '10+ sumber · 7 aksara' },
      { label: 'Akses', value: 'Tanpa API key · Android 7.0+' },
    ],
    player: {
      nowPlaying: 'Sedang diputar',
      upNext: 'Mini player tersemat',
      playLabel: 'Putar pratinjau lagu',
      pauseLabel: 'Jeda pratinjau lagu',
      prevLabel: 'Lagu pratinjau sebelumnya',
      nextLabel: 'Lagu pratinjau berikutnya',
      scrubLabel: 'Posisi pemutaran lagu',
      sampleTag: 'Pratinjau interaktif',
      tracks: [
        {
          title: 'Midnight Drift',
          artist: 'Harbor Tape Collective',
          album: 'Coastal Sessions',
          codec: 'OPUS · 160 KBPS · 48 KHZ',
          durationSec: 234,
          cover: './assets/covers/cover-midnight-drift.jpg',
          coverAlt: 'Kabut pantai biru senja di atas cakrawala laut yang tenang',
        },
        {
          title: 'Yoru no Kaze',
          artist: 'Aoi Takahashi',
          album: 'Rain Window LP',
          codec: 'FLAC · 942 KBPS · 44.1 KHZ',
          durationSec: 268,
          cover: './assets/covers/cover-tokyo-rain.jpg',
          coverAlt: 'Jendela malam hujan memantulkan cahaya kota biru dan amber lembut',
        },
        {
          title: 'Anodized Study No. 4',
          artist: 'Nils Halvorsen',
          album: 'Console Drawings',
          codec: 'OPUS · 160 KBPS · 48 KHZ',
          durationSec: 211,
          cover: './assets/covers/cover-analog-study.jpg',
          coverAlt: 'Foto makro studio lengan turntable aluminium gelap dengan cahaya biru lembut',
        },
      ],
    },
  },
  audio: {
    headline: 'Pemrosesan audio presisi menyatu di jalur pemutaran',
    subtitle:
      'VibeEQ Pro berjalan langsung di pipa audio bersama transisi album gapless, crossfade equal-power, empat profil loudness, serta kontrol tempo dan pitch terpisah.',
    features: [
      {
        title: 'True gapless & crossfade',
        detail: 'Pemutaran album tanpa jeda atau crossfade equal-power halus yang dapat diatur 1 hingga 15 detik.',
      },
      {
        title: 'AutoEQ & impor parametrik',
        detail: 'Cari profil koreksi headphone dari AutoEQ atau impor kurva ParametricEQ .txt kustom Anda.',
      },
      {
        title: 'Loudness, tempo & pitch',
        detail: 'Normalisasi loudness PCM aman, lewati hening, tempo 0.5x–2.0x, geser pitch per semitone, dan sleep timer.',
      },
    ],
    eq: {
      title: 'VibeEQ Pro',
      subtitle: 'Coba preset atau geser tiap pita frekuensi secara langsung',
      preampLabel: 'Preamp',
      resetLabel: 'Reset',
      loudnessLabel: 'Loudness',
      loudnessProfiles: [
        { id: 'quiet', label: 'Quiet' },
        { id: 'balanced', label: 'Balanced' },
        { id: 'loud', label: 'Loud' },
        { id: 'aggressive', label: 'Aggressive' },
      ],
      crossfadeLabel: 'Crossfade',
      gaplessLabel: 'Gapless',
      presets: [
        { id: 'studio', label: 'Studio', summary: 'Kehangatan sub-bass seimbang dengan detail vokal jernih' },
        { id: 'warmBass', label: 'Bass hangat', summary: 'Dorongan frekuensi rendah terukur dengan perlindungan peak limiter' },
        { id: 'vocal', label: 'Vokal', summary: 'Kejernihan midrange untuk lagu akustik dan podcast' },
        { id: 'flat', label: 'Flat', summary: 'Respons referensi netral 0.0 dB di seluruh frekuensi' },
      ],
    },
  },
  lyrics: {
    headline: 'Lirik tersinkronisasi, romanisasi offline, dan pengenal lagu Shazam',
    subtitle:
      'Tarik lirik berwaktu dari 10+ sumber lengkap dengan pengaturan offset waktu dan editor bawaan. Baca tujuh sistem aksara secara offline, terjemahkan langsung, atau kenali lagu di sekitar.',
    highlights: [
      {
        title: 'Romanisasi multi-aksara offline',
        detail: 'Baris pelafalan instan untuk 7 sistem aksara dengan opsi menampilkan romanisasi di baris utama.',
      },
      {
        title: 'Terjemahan gratis & AI kustom',
        detail: 'Terjemahkan lirik langsung lewat penyedia gratis atau hubungkan OpenRouter, OpenAI, maupun Gemini.',
      },
      {
        title: 'Pengenal lagu lewat audio',
        detail: 'Deteksi lagu sekitar lewat mikrofon atau audio internal Android 10+, plus Quick Settings Tile.',
      },
    ],
    scriptsLabel: 'Aksara romanisasi offline',
    providersLabel: 'Sumber lirik tersinkronisasi',
    stage: {
      sourceLabel: 'LRCLIB · Sinkron per kata',
      romanizeToggle: 'Romanisasi',
      translateToggle: 'Terjemahan',
      shazamIdle: 'Shazam siap memindai audio',
      shazamListening: 'Mengambil sidik audio 16 kHz…',
      shazamMatched: 'Cocok · Yoru no Kaze (Aoi Takahashi)',
      shazamButtonIdle: 'Tes pindai',
      shazamButtonListening: 'Memindai',
      shazamDetail: 'Mikrofon & audio internal Android 10+',
      lines: [
        {
          time: '00:42',
          original: '夜の風が窓をたたく',
          romanized: 'Yoru no kaze ga mado wo tataku',
          translated: 'Angin malam mengetuk kaca jendela',
        },
        {
          time: '00:47',
          original: '静かな部屋に音が満ちる',
          romanized: 'Shizuka na heya ni oto ga michiru',
          translated: 'Alunan nada memenuhi ruang yang sunyi',
        },
        {
          time: '00:53',
          original: '針が落ちるその瞬間まで',
          romanized: 'Hari ga ochiru sono shunkan made',
          translated: 'Hingga detik jarum piringan menyentuh alur',
        },
        {
          time: '00:58',
          original: '青い光が波を照らす',
          romanized: 'Aoi hikari ga nami wo terasu',
          translated: 'Cahaya biru lembut menyinari permukaan ombak',
        },
      ],
    },
  },
  privacy: {
    headline: 'Pustaka Anda tetap lokal, terenkripsi, dan mudah dipindahkan',
    subtitle:
      'Mulai di Mode Tamu tanpa telemetri. Hubungkan YouTube Music hanya saat ingin sinkronisasi dua arah, dan lindungi data Anda lewat cadangan terjadwal .vibemusic.zip.',
    importersLabel: 'Impor playlist & pustaka',
    tabs: [
      {
        id: 'guest',
        label: 'Mode tamu',
        headline: 'Fitur inti berjalan penuh tanpa login',
        description:
          'Cari katalog YouTube Music, putar di latar belakang, simpan cache offline, pakai VibeEQ, baca lirik tersinkronisasi, dan susun playlist tanpa akun ataupun API key.',
        flowTitle: 'Alur data Mode Tamu',
        flowNodes: [
          { label: 'Katalog YouTube Music', sublabel: 'Stream anonim · tanpa API key', active: true },
          { label: 'SQLite di perangkat (25 tabel)', sublabel: 'Playlist, cache, lirik & riwayat', active: true },
          { label: 'Telemetri & akun cloud', sublabel: 'Terputus · 0 byte dikirim', active: false },
        ],
        specs: [
          { label: 'Wajib akun', value: 'Tidak' },
          { label: 'Telemetri bawaan', value: '0 byte' },
          { label: 'Filter konten', value: 'SponsorBlock & filter musik AI' },
        ],
        guarantees: [
          'Tanpa analitik atau pelacak tersembunyi secara bawaan',
          'Bisa jeda riwayat putar, riwayat pencarian, dan blokir tangkapan layar',
          'Sembunyikan lagu eksplisit, Shorts, atau video non-musik',
        ],
      },
      {
        id: 'sync',
        label: 'Sinkron YouTube',
        headline: 'Sinkronisasi dua arah khusus perubahan (diff-only)',
        description:
          'Masuk lewat Google atau cookie sesi untuk menyinkronkan Liked Songs, Playlist, Album, Artis, dan Podcast secara bertahap tanpa mengacak file lokal.',
        flowTitle: 'Alur sinkronisasi terenkripsi',
        flowNodes: [
          { label: 'Android Keystore / iOS Keychain', sublabel: 'Token sesi terenkripsi lokal', active: true },
          { label: 'Sinkron dua arah diff-only', sublabel: 'Perbarui perubahan tanpa rak saran', active: true },
          { label: 'Indeks audio lokal', sublabel: 'Terpisah aman dari perubahan cloud', active: true },
        ],
        specs: [
          { label: 'Penyimpanan kredensial', value: 'Keystore / Keychain' },
          { label: 'Strategi sinkron', value: 'Diff-only bertahap' },
          { label: 'Brand Account', value: 'Dukungan ganti channel YouTube' },
        ],
        guarantees: [
          'Membersihkan playlist YouTube Music agar sesuai isi asli tanpa rak rekomendasi',
          'Indeks file audio lokal perangkat tetap aman terpisah dari playlist cloud',
          'Penyaringan log otomatis menghapus cookie dan token dari diagnostik',
        ],
      },
      {
        id: 'local',
        label: 'Lokal & cadangan',
        headline: 'Pemutar audio lokal & cadangan .vibemusic.zip',
        description:
          'Pindai file MP3, M4A, AAC, FLAC, OGG, Opus, dan WAV dengan metadata ID3/MP4. Amankan database SQLite dan pengaturan lewat ekspor manual atau auto-backup tiap 24 jam.',
        flowTitle: 'Alur penyimpanan lokal & arsip',
        flowNodes: [
          { label: 'Folder musik perangkat', sublabel: 'FLAC · OPUS · MP3 · M4A · WAV (baca saja)', active: true },
          { label: 'Indeks SQLite lokal', sublabel: 'Menghapus indeks tidak menghapus file asli', active: true },
          { label: 'Arsip .vibemusic.zip', sublabel: 'Auto-backup 24 jam dengan rollback aman', active: true },
        ],
        specs: [
          { label: 'Format lokal', value: 'FLAC · OPUS · MP3 · M4A · WAV' },
          { label: 'Arsip cadangan', value: '.vibemusic.zip (otomatis 24 jam)' },
          { label: 'Impor playlist', value: 'CSV, M3U, JSON & 6 layanan' },
        ],
        guarantees: [
          'Menghapus lagu dari indeks lokal tidak menghapus file asli di penyimpanan',
          'Validasi skema bertahap dengan rollback otomatis saat memulihkan cadangan',
          'Impor playlist dari Spotify, Apple Music, Deezer, Tidal, maupun file lokal',
        ],
      },
    ],
  },
  download: {
    headline: 'Pasang VibeMusic di perangkat Anda',
    subtitle:
      'Rilis APK Android tersedia langsung melalui halaman Releases repo publik VibeMusic di GitHub. Streaming, lirik, VibeEQ, Shazam, unduhan offline, dan audio lokal langsung siap pakai.',
    phonePreview: {
      homeTitle: 'Beranda',
      speedDial: 'Akses cepat',
      quickPicks: 'Pilihan cepat',
      tabs: ['Beranda', 'Jelajah', 'Cari', 'Pustaka'],
    },
    android: {
      title: 'Android',
      status: 'Tersedia sekarang',
      requirement: 'Android 7.0+ (API 24)',
      summary: 'Unduh APK langsung dari GitHub Releases lengkap dengan pemutaran latar belakang, Android Auto, dan 4 widget layar utama.',
      cta: 'Unduh APK terbaru',
      highlights: [
        'Tanpa API key maupun wajib login',
        'Android Auto & auto-resume Bluetooth',
        'Widget Pemutar, Ringkas, Playlist & Shazam',
      ],
    },
    ios: {
      title: 'iOS',
      status: 'Segera hadir',
      requirement: 'iOS 15.0+',
      summary: 'Dukungan native AVAudioSession, WidgetKit, dan iOS Keychain sudah tersedia di codebase Flutter. Distribusi publik akan menyusul setelah rilis Android.',
      cta: 'Pantau rilis di GitHub',
      highlights: [
        'AVAudioSession & kontrol layar kunci',
        'Integrasi WidgetKit & App Groups',
        'Mendukung build mandiri lewat Flutter',
      ],
    },
    stepsTitle: 'Mulai cepat',
    steps: [
      {
        title: 'Unduh file APK',
        detail: 'Ambil rilis terbaru dari halaman GitHub Releases repo publik vibemusic.',
      },
      {
        title: 'Pasang dan putar',
        detail: 'Buka VibeMusic langsung di Mode Tamu — cari lagu, putar, dan atur VibeEQ seketika.',
      },
      {
        title: 'Sinkron atau pindai file lokal',
        detail: 'Hubungkan YouTube Music bila perlu sinkronisasi atau pindai folder FLAC/MP3 lokal.',
      },
    ],
  },
  contact: {
    headline: 'Kirim pesan ke pembuatnya',
    subtitle:
      'Pertanyaan rilis, laporan bug, saran fitur, atau kolaborasi — pilih topik cepat atau tulis judul dan pesan Anda untuk langsung tertuju ke auni4040@gmail.com.',
    directEmailLabel: 'Email langsung',
    copyEmail: 'Salin email',
    copiedEmail: 'Tersalin',
    githubLabel: 'Repo publik & rilis',
    githubLinkText: 'github.com/Khairul2991/vibemusic',
    helperNote:
      'Menekan kirim akan membuka aplikasi email bawaan dengan tujuan, judul, dan pesan terisi otomatis — tanpa batas kuota dan tanpa server pihak ketiga.',
    topicsLabel: 'Topik cepat',
    topics: [
      { label: 'Laporan bug', subject: 'Laporan Bug VibeMusic' },
      { label: 'Saran fitur', subject: 'Saran Fitur VibeMusic' },
      { label: 'Tanya rilis', subject: 'Pertanyaan Rilis VibeMusic' },
      { label: 'Kolaborasi', subject: 'Kolaborasi VibeMusic' },
    ],
    form: {
      nameLabel: 'Nama Anda',
      namePlaceholder: 'Budi Santoso',
      emailLabel: 'Email balasan',
      emailPlaceholder: 'nama@contoh.com',
      subjectLabel: 'Judul pesan',
      subjectPlaceholder: 'Masukan untuk rilis VibeMusic Android',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Tulis pertanyaan, masukan, atau detail kendala Anda di sini',
      optionalTag: 'Opsional',
      requiredTag: 'Wajib',
      submitCta: 'Buka di aplikasi email',
      copyMessageCta: 'Salin pesan',
      copiedMessage: 'Pesan tersalin',
      openedHint: 'Aplikasi email Anda akan terbuka dengan tujuan auni4040@gmail.com yang sudah terisi. Jika belum terbuka, salin pesan atau alamat email secara langsung.',
      errorSubjectRequired: 'Mohon isi judul pesan agar email Anda memiliki subjek yang jelas.',
      errorMessageRequired: 'Mohon tulis isi pesan sebelum membuka aplikasi email.',
      errorEmailInvalid: 'Mohon masukkan format email yang valid atau kosongkan kolom ini.',
    },
    footer: {
      tagline: 'VibeMusic — Pemutar studio tenang untuk YouTube Music & audio lokal',
      releasesLink: 'GitHub Releases',
      privacyNote: 'Halaman statis · Tanpa skrip pelacak',
    },
  },
};
