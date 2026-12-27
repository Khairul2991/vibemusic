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
      'Putar musik tanpa iklan, dengarkan koleksi FLAC dan MP3 lokal, atur suara dengan equalizer parametrik, dan baca lirik tersinkronisasi — tanpa API key atau wajib login.',
    primaryCta: 'Unduh APK',
    secondaryCta: 'Lihat fitur',
    specLine: 'Android 7.0+ · Tanpa API key · Pustaka offline-first',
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
    headline: 'Pemrosesan audio presisi langsung di dalam pemutar',
    subtitle:
      'VibeEQ Pro berjalan langsung di jalur audio bersama pemutaran gapless, crossfade equal-power, normalisasi loudness, serta kontrol tempo dan pitch terpisah.',
    features: [
      {
        title: 'True gapless & crossfade',
        detail: 'Transisi antar lagu dalam album tanpa jeda atau crossfade halus yang bisa diatur 1 sampai 15 detik.',
      },
      {
        title: 'AutoEQ & impor parametrik',
        detail: 'Cari profil headphone dari AutoEQ atau impor kurva ParametricEQ .txt kustom Anda.',
      },
      {
        title: 'Loudness & kontrol putar',
        detail: 'Empat profil loudness, lewati hening, tempo 0.5x–2.0x, geser pitch per semitone, dan sleep timer.',
      },
    ],
    eq: {
      title: 'VibeEQ Pro',
      subtitle: 'Coba preset atau geser tiap pita frekuensi',
      preampLabel: 'Preamp',
      resetLabel: 'Reset',
      presets: [
        { id: 'studio', label: 'Studio', summary: 'Kehangatan sub-bass seimbang dengan detail vokal jernih' },
        { id: 'warmBass', label: 'Bass hangat', summary: 'Dorongan frekuensi rendah terukur dengan perlindungan peak limiter' },
        { id: 'vocal', label: 'Vokal', summary: 'Kejernihan midrange untuk lagu akustik dan podcast' },
        { id: 'flat', label: 'Flat', summary: 'Respons referensi netral 0.0 dB di seluruh frekuensi' },
      ],
    },
  },
  lyrics: {
    headline: 'Lirik tersinkronisasi, romanisasi offline, dan kenali lagu',
    subtitle:
      'Ambil lirik berwaktu dari 10+ sumber seperti LRCLIB, BetterLyrics, dan YouTube Native. Baca aksara Jepang, Korea, Mandarin, Arab, atau Thailand secara offline, lalu kenali lagu di sekitar lewat Shazam.',
    highlights: [
      {
        title: 'Romanisasi multi-aksara offline',
        detail: 'Baris pelafalan instan untuk 7 sistem aksara dengan opsi menampilkan romanisasi sebagai baris utama.',
      },
      {
        title: 'Terjemahan gratis & AI kustom',
        detail: 'Terjemahkan lirik langsung lewat penyedia gratis atau hubungkan kunci OpenRouter, OpenAI, maupun Gemini.',
      },
      {
        title: 'Kenali lagu lewat audio',
        detail: 'Deteksi lagu dari mikrofon atau audio internal Android 10+, tersedia juga di Quick Settings Tile.',
      },
    ],
    stage: {
      sourceLabel: 'LRCLIB · Sinkron per kata',
      romanizeToggle: 'Romanisasi',
      translateToggle: 'Terjemahan',
      shazamReady: 'Shazam siap memindai',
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
      'Langsung dengarkan dalam Mode Tamu tanpa akun. Masuk hanya saat ingin sinkronisasi dua arah YouTube Music, dan lindungi seluruh playlist dengan cadangan otomatis.',
    tabs: [
      {
        id: 'guest',
        label: 'Mode tamu',
        headline: 'Fitur inti berjalan penuh tanpa login',
        description:
          'Cari lagu YouTube Music, putar di latar belakang, simpan cache offline, pakai VibeEQ, baca lirik tersinkronisasi, dan susun playlist tanpa perlu akun ataupun API key.',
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
          'Masuk lewat halaman Google atau tempel cookie sesi untuk menyinkronkan Liked Songs, Playlist, Album, Artis, dan Podcast secara bertahap tanpa mengacak file lokal.',
        specs: [
          { label: 'Penyimpanan kredensial', value: 'Android Keystore / iOS Keychain' },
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
          'Pindai file MP3, M4A, AAC, FLAC, OGG, Opus, dan WAV lengkap dengan metadata ID3/MP4. Amankan database SQLite dan pengaturan lewat ekspor manual atau auto-backup tiap 24 jam.',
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
        title: 'Sinkron atau tambah file lokal',
        detail: 'Masuk ke YouTube Music bila perlu sinkronisasi atau pindai folder FLAC/MP3 di perangkat.',
      },
    ],
  },
  contact: {
    headline: 'Kirim pesan ke pembuatnya',
    subtitle:
      'Pertanyaan seputar rilis, laporan bug, saran fitur, atau kolaborasi — tulis judul dan pesan Anda di sini untuk langsung membuka email tertuju ke auni4040@gmail.com.',
    directEmailLabel: 'Email langsung',
    copyEmail: 'Salin email',
    copiedEmail: 'Tersalin',
    githubLabel: 'Repo publik & rilis',
    githubLinkText: 'github.com/Khairul2991/vibemusic',
    helperNote:
      'Menekan kirim akan membuka aplikasi email bawaan Anda dengan tujuan, judul, dan pesan terisi otomatis — tanpa batas kuota dan tanpa pihak ketiga.',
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
