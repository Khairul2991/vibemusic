import type { Dictionary } from './types';

export const id: Dictionary = {
  meta: {
    title: 'VibeMusic — Pemutar YouTube Music & lagu HP tanpa iklan',
    skipToContent: 'Lewati ke konten utama',
  },
  nav: {
    audio: 'Suara',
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
      { id: 'audio', label: 'Suara & Equalizer' },
      { id: 'lyrics', label: 'Lirik & Shazam' },
      { id: 'privacy', label: 'Offline & Privasi' },
      { id: 'download', label: 'Unduh' },
      { id: 'contact', label: 'Kontak' },
    ],
  },
  hero: {
    headline: 'Dengarkan YouTube Music dan lagu di HP Anda, tanpa iklan',
    subtitle:
      'Putar musik meski layar mati, mainkan file lagu dari memori HP, atur bass dan vokal lewat equalizer, serta ikuti lirik langsung — bisa langsung dipakai tanpa perlu login.',
    primaryCta: 'Unduh untuk Android',
    secondaryCta: 'Lihat fitur',
    sceneAltDark: 'Tepi pemutar piringan hitam logam gelap dan tombol volume dengan cahaya biru lembut',
    sceneAltLight: 'Pemutar musik logam perak dan panel keramik terang dengan cahaya pagi lembut',
    bottomSpecs: [
      { label: 'Streaming', value: 'Bebas iklan · Layar mati jalan' },
      { label: 'Lagu di HP', value: 'MP3 · FLAC · WAV · M4A' },
      { label: 'Pengatur suara', value: 'Equalizer bawaan' },
      { label: 'Lirik', value: 'Lirik berjalan & cari judul lagu' },
      { label: 'Mulai pakai', value: 'Tanpa login · Android 7.0+' },
    ],
    player: {
      nowPlaying: 'Sedang diputar',
      upNext: 'Lagu berikutnya',
      playLabel: 'Putar contoh lagu',
      pauseLabel: 'Jeda contoh lagu',
      prevLabel: 'Contoh lagu sebelumnya',
      nextLabel: 'Contoh lagu berikutnya',
      scrubLabel: 'Posisi pemutaran lagu',
      sampleTag: 'Coba pemutarnya',
      eqTag: 'Equalizer · Aktif',
      volumeTag: 'Volume · 82%',
      tracks: [
        {
          title: 'Midnight Drift',
          artist: 'Harbor Tape Collective',
          album: 'Coastal Sessions',
          qualityLabel: 'Audio jernih · Streaming',
          durationSec: 234,
          cover: './assets/covers/cover-midnight-drift.jpg',
          coverAlt: 'Kabut biru lembut di atas permukaan laut yang tenang saat senja',
        },
        {
          title: 'Yoru no Kaze',
          artist: 'Aoi Takahashi',
          album: 'Rain Window LP',
          qualityLabel: 'Kualitas asli · Dari HP',
          durationSec: 268,
          cover: './assets/covers/cover-tokyo-rain.jpg',
          coverAlt: 'Jendela malam hujan memantulkan cahaya kota biru dan hangat',
        },
        {
          title: 'Quiet Vinyl No. 4',
          artist: 'Nils Halvorsen',
          album: 'Evening Sessions',
          qualityLabel: 'Audio jernih · Streaming',
          durationSec: 211,
          cover: './assets/covers/cover-analog-study.jpg',
          coverAlt: 'Foto dekat lengan pemutar piringan hitam gelap',
        },
      ],
    },
  },
  audio: {
    headline: 'Atur karakter suara sesuai telinga dan headphone Anda',
    subtitle:
      'Gunakan Equalizer (VibeEQ) bawaan untuk menebalkan bass atau memperjelas suara penyanyi, putar album tanpa jeda, jaga volume tetap seimbang, dan pasang pengatur waktu tidur.',
    features: [
      {
        title: 'Perpindahan lagu mulus (Gapless & Crossfade)',
        detail: 'Putar lagu dalam satu album tanpa jeda hening (gapless), atau padukan akhir lagu ke lagu berikutnya dengan halus selama 1 sampai 15 detik (crossfade).',
      },
      {
        title: 'Setelan khusus headphone (AutoEQ)',
        detail: 'Pilih setelan suara siap pakai sesuai model headphone Anda (AutoEQ), atau muat file setelan .txt buatan sendiri.',
      },
      {
        title: 'Volume stabil, kecepatan & timer tidur',
        detail: 'Jaga volume lagu pelan dan lantang tetap seimbang, lewati bagian hening, ubah kecepatan atau tinggi nada, dan matikan musik otomatis saat Anda tidur.',
      },
    ],
    eq: {
      title: 'VibeEQ (Equalizer)',
      subtitle: 'Pilih setelan suara atau geser tuas di bawah ini',
      balanceLabel: 'Penyeimbang',
      resetLabel: 'Reset',
      loudnessLabel: 'Tingkat volume',
      loudnessProfiles: [
        { id: 'quiet', label: 'Lembut' },
        { id: 'balanced', label: 'Seimbang' },
        { id: 'loud', label: 'Lantang' },
        { id: 'aggressive', label: 'Kuat' },
      ],
      crossfadeLabel: 'Transisi halus (Crossfade)',
      crossfadeUnit: ' dtk',
      gaplessLabel: 'Tanpa jeda (Gapless)',
      bandLabels: ['Sub-bass', 'Bass', 'Vokal', 'Detail', 'Treble'],
      presets: [
        { id: 'studio', label: 'Seimbang', summary: 'Bass hangat yang pas dengan vokal dan detail jelas' },
        { id: 'warmBass', label: 'Bass ekstra', summary: 'Suara bass lebih dalam tanpa membuat audio pecah' },
        { id: 'vocal', label: 'Vokal jelas', summary: 'Membuat suara penyanyi dan podcast lebih menonjol' },
        { id: 'flat', label: 'Asli', summary: 'Memutar lagu apa adanya sesuai rekaman asli' },
      ],
    },
  },
  lyrics: {
    headline: 'Ikuti lirik sesuai irama, baca lagu asing, dan kenali judul lagu',
    subtitle:
      'Lirik berjalan otomatis mengikuti lagu dari 10+ sumber daring. Baca aksara asing dalam huruf Latin tanpa internet, lihat terjemahan di bawah tiap baris, atau cari judul lagu di sekitar Anda.',
    highlights: [
      {
        title: 'Romanisasi (baca lirik asing tanpa internet)',
        detail: 'Menampilkan cara baca lirik Jepang, Korea, Mandarin, Arab, Thailand, Hindi, dan Rusia dalam huruf Latin A–Z, bahkan saat offline.',
      },
      {
        title: 'Terjemahan lirik langsung',
        detail: 'Terjemahkan lirik bahasa asing tepat di bawah tiap baris secara gratis, atau hubungkan akun AI pribadi jika diinginkan.',
      },
      {
        title: 'Pencari judul lagu (Shazam)',
        detail: 'Mendengar lagu bagus tapi tidak tahu judulnya? Tekan Shazam untuk mendengarkan lewat mikrofon atau suara HP dan langsung temukan judulnya.',
      },
    ],
    scriptsLabel: 'Aksara asing yang didukung',
    capabilitiesLabel: 'Fitur lirik bawaan',
    capabilities: [
      '10+ sumber lirik daring',
      'Geser waktu lirik manual',
      'Edit lirik sendiri',
      'Bagikan gambar kutipan lirik',
    ],
    stage: {
      sourceLabel: 'Lirik berjalan · Otomatis',
      romanizeToggle: 'Romanisasi',
      translateToggle: 'Terjemahan',
      shazamIdle: 'Shazam siap mengenali lagu',
      shazamListening: 'Mendengarkan musik…',
      shazamMatched: 'Lagu ditemukan · Yoru no Kaze (Aoi Takahashi)',
      shazamButtonIdle: 'Tes pindai',
      shazamButtonListening: 'Mendengarkan',
      shazamDetail: 'Bisa lewat mikrofon atau suara internal HP Android 10+',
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
    headline: 'Musik Anda tersimpan aman di HP, pribadi, dan mudah dicadangkan',
    subtitle:
      'Langsung pakai VibeMusic tanpa perlu akun. Masuk ke YouTube Music hanya jika ingin menyamakan playlist, dan simpan semua data otomatis dalam satu file cadangan.',
    importersLabel: 'Pindahkan playlist dari aplikasi lain',
    tabs: [
      {
        id: 'guest',
        label: 'Tanpa login',
        headline: 'Semua fitur utama jalan tanpa akun',
        description:
          'Cari lagu, putar saat layar mati, unduh untuk didengar offline, atur equalizer, baca lirik, dan buat playlist sendiri tanpa perlu login atau pengaturan rumit.',
        flowTitle: 'Cara Mode Tamu menjaga privasi Anda',
        flowNodes: [
          { label: 'Lagu YouTube Music', sublabel: 'Putar tanpa iklan · Tidak perlu masuk akun', active: true },
          { label: 'Tersimpan di HP Anda', sublabel: 'Playlist, unduhan, lirik & riwayat tetap di perangkat', active: true },
          { label: 'Pelacakan aktivitas', sublabel: 'Nonaktif · Kebiasaan dengar Anda tidak dikumpulkan', active: false },
        ],
        specs: [
          { label: 'Perlu akun', value: 'Tidak' },
          { label: 'Pelacakan data', value: 'Tidak ada' },
          { label: 'Filter podcast & lagu', value: 'SponsorBlock (lewati iklan podcast) & sembunyikan lagu AI' },
        ],
        guarantees: [
          'Tanpa pelacak tersembunyi yang merekam kebiasaan mendengarkan Anda',
          'Bisa menjeda riwayat putar, riwayat pencarian, atau memblokir screenshot kapan saja',
          'Sembunyikan lagu eksplisit, YouTube Shorts, atau video non-musik',
        ],
      },
      {
        id: 'sync',
        label: 'Sinkron YouTube',
        headline: 'Sinkronisasi YouTube Music dua arah (opsional)',
        description:
          'Masuk dengan akun Google kapan saja jika ingin Lagu Disukai, Playlist, Album, Artis, dan Podcast selalu sama dengan YouTube Music — tanpa mengganggu file lagu di memori HP.',
        flowTitle: 'Cara sinkronisasi menjaga keamanan akun',
        flowNodes: [
          { label: 'Kunci keamanan bawaan HP', sublabel: 'Data login Anda tersimpan aman di dalam perangkat', active: true },
          { label: 'Sinkronisasi pintar dua arah', sublabel: 'Hanya menyamakan perubahan tanpa menambah sampah', active: true },
          { label: 'Lagu dari memori HP', sublabel: 'Tetap terpisah dan aman dari perubahan playlist online', active: true },
        ],
        specs: [
          { label: 'Keamanan login', value: 'Dilindungi kunci keamanan HP' },
          { label: 'Cara sinkron', value: 'Hanya memperbarui bagian yang berubah' },
          { label: 'Banyak channel', value: 'Bisa ganti channel YouTube dengan mudah' },
        ],
        guarantees: [
          'Menjaga playlist YouTube Music tetap rapi tanpa selipan rak rekomendasi acak',
          'File lagu dari memori HP tetap terpisah dari playlist online Anda',
          'Info login pribadi otomatis disamarkan jika Anda pernah mengirim laporan kendala',
        ],
      },
      {
        id: 'local',
        label: 'HP & cadangan',
        headline: 'Putar file lagu di HP & cadangan otomatis',
        description:
          'Putar file MP3, FLAC, M4A, AAC, OGG, Opus, dan WAV yang sudah ada di memori HP. Simpan semua playlist, riwayat, dan pengaturan dalam satu file cadangan (.vibemusic.zip) otomatis tiap 24 jam.',
        flowTitle: 'Cara file lokal & cadangan bekerja',
        flowNodes: [
          { label: 'Folder musik di HP Anda', sublabel: 'Membaca MP3, FLAC, M4A, WAV tanpa mengubah file asli', active: true },
          { label: 'Daftar pustaka VibeMusic', sublabel: 'Menghapus lagu dari aplikasi tidak menghapus file di HP', active: true },
          { label: 'File cadangan (.vibemusic.zip)', sublabel: 'Tersimpan otomatis tiap 24 jam, praktis saat ganti HP', active: true },
        ],
        specs: [
          { label: 'Format file musik', value: 'MP3 · FLAC · M4A · WAV · OGG · Opus' },
          { label: 'Cadangan otomatis', value: 'File .vibemusic.zip (tiap 24 jam)' },
          { label: 'Pindah playlist', value: 'File CSV, M3U & 6 layanan musik' },
        ],
        guarantees: [
          'Menghapus lagu dari daftar VibeMusic tidak akan menghapus file asli di memori HP',
          'File cadangan diperiksa otomatis sebelum dipulihkan agar data tidak rusak',
          'Bisa memindahkan playlist dari Spotify, Apple Music, Deezer, Tidal, atau file daftar lagu',
        ],
      },
    ],
  },
  download: {
    headline: 'Unduh VibeMusic untuk HP Anda',
    subtitle:
      'Ambil file pemasang Android resmi (APK — file aplikasi standar untuk Android) langsung dari GitHub. Semua fitur langsung bisa dipakai tanpa perlu login.',
    phonePreview: {
      homeTitle: 'Beranda',
      badgeText: 'Bebas iklan',
      speedDial: 'Akses cepat',
      quickPicks: 'Pilihan cepat',
      tabs: ['Beranda', 'Jelajah', 'Cari', 'Pustaka'],
    },
    android: {
      title: 'Android',
      status: 'Tersedia sekarang',
      requirement: 'Android 7.0 ke atas',
      releaseMeta: 'Unduh gratis · v1.0.0',
      summary: 'Unduh file aplikasi Android (APK) lengkap dengan pemutaran layar mati, Android Auto untuk mobil, dan 4 widget layar utama.',
      cta: 'Unduh APK Android',
      highlights: [
        'Langsung jalan — tidak perlu login',
        'Android Auto & otomatis lanjut saat Bluetooth tersambung',
        '4 widget layar utama termasuk pintasan cari judul lagu',
      ],
    },
    ios: {
      title: 'iPhone & iPad (iOS)',
      status: 'Segera hadir',
      requirement: 'iOS 15 ke atas',
      summary: 'Versi iPhone sedang disiapkan lengkap dengan kontrol layar kunci dan widget layar utama, dan akan hadir menyusul setelah versi Android.',
      cta: 'Pantau update di GitHub',
      highlights: [
        'Pemutaran layar mati & kontrol layar kunci',
        'Widget musik di layar utama',
        'Rilis publik menyusul setelah versi Android',
      ],
    },
    stepsTitle: 'Cara pasang dalam 3 langkah',
    steps: [
      {
        title: 'Unduh file APK',
        detail: 'Tekan tombol unduh untuk mengambil file aplikasi Android terbaru dari GitHub.',
      },
      {
        title: 'Buka untuk memasang',
        detail: 'Ketuk file yang selesai diunduh di HP Anda (izinkan pasang aplikasi dari browser jika diminta).',
      },
      {
        title: 'Mulai mendengarkan',
        detail: 'Buka VibeMusic untuk langsung memutar lagu, login YouTube Music, atau tambah lagu dari memori HP.',
      },
    ],
  },
  contact: {
    headline: 'Kirim pesan langsung ke pembuatnya',
    subtitle:
      'Punya pertanyaan, menemukan kendala, atau ingin memberi saran fitur? Pilih topik cepat atau tulis judul dan pesan Anda di bawah untuk mengirim email ke auni4040@gmail.com.',
    directEmailLabel: 'Alamat email',
    copyEmail: 'Salin email',
    copiedEmail: 'Tersalin',
    githubLabel: 'Halaman unduhan resmi',
    githubLinkText: 'github.com/Khairul2991/vibemusic',
    helperNote:
      'Saat tombol ditekan, aplikasi email di perangkat Anda akan terbuka otomatis dengan tujuan auni4040@gmail.com, judul, dan pesan sudah terisi.',
    topicsLabel: 'Topik cepat',
    topics: [
      { label: 'Lapor kendala', subject: 'Laporan Kendala VibeMusic' },
      { label: 'Saran fitur', subject: 'Saran Fitur VibeMusic' },
      { label: 'Bantuan unduh', subject: 'Pertanyaan Cara Unduh VibeMusic' },
      { label: 'Sapa pembuat', subject: 'Pesan tentang VibeMusic' },
    ],
    form: {
      nameLabel: 'Nama Anda',
      namePlaceholder: 'Budi Santoso',
      emailLabel: 'Email Anda',
      emailPlaceholder: 'nama@contoh.com',
      subjectLabel: 'Judul pesan',
      subjectPlaceholder: 'Pertanyaan atau masukan untuk VibeMusic',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Tulis pertanyaan, saran, atau kendala yang Anda alami di sini',
      optionalTag: 'Opsional',
      requiredTag: 'Wajib',
      submitCta: 'Buka di aplikasi email',
      copyMessageCta: 'Salin pesan',
      copiedMessage: 'Pesan tersalin',
      openedHint: 'Aplikasi email Anda akan terbuka dengan tujuan auni4040@gmail.com yang sudah terisi. Jika belum terbuka, klik Salin pesan atau Salin email lalu tempel di aplikasi email Anda.',
      errorSubjectRequired: 'Mohon isi judul pesan agar email Anda memiliki subjek yang jelas.',
      errorMessageRequired: 'Mohon tulis isi pesan sebelum membuka aplikasi email.',
      errorEmailInvalid: 'Mohon masukkan alamat email yang benar atau kosongkan kolom ini.',
    },
    footer: {
      tagline: 'VibeMusic — Pemutar YouTube Music & lagu HP tanpa iklan',
      releasesLink: 'Unduhan Resmi',
      privacyNote: 'Bebas iklan · Tanpa pelacak',
    },
  },
};
