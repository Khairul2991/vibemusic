import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    title: 'VibeMusic — Calm studio player for YouTube Music & local audio',
    skipToContent: 'Skip to main content',
  },
  nav: {
    audio: 'Audio',
    lyrics: 'Lyrics',
    privacy: 'Privacy',
    download: 'Download',
    contact: 'Contact',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    languageLabel: 'Language',
    sectionRailLabel: 'Page sections',
    sections: [
      { id: 'hero', label: 'Overview' },
      { id: 'audio', label: 'Audio & VibeEQ' },
      { id: 'lyrics', label: 'Lyrics & Shazam' },
      { id: 'privacy', label: 'Offline & Sync' },
      { id: 'download', label: 'Download' },
      { id: 'contact', label: 'Contact' },
    ],
  },
  hero: {
    headline: 'YouTube Music and local audio, built like a calm studio console',
    subtitle:
      'Stream without ads, play your own FLAC and MP3 files, shape sound with a parametric equalizer, and read synced lyrics — no API keys or account required.',
    primaryCta: 'Download APK',
    secondaryCta: 'Explore features',
    specLine: 'Android 7.0+ · Zero API keys · Offline-first library',
    player: {
      nowPlaying: 'Now playing',
      upNext: 'Docked mini player',
      playLabel: 'Play preview track',
      pauseLabel: 'Pause preview track',
      prevLabel: 'Previous preview track',
      nextLabel: 'Next preview track',
      scrubLabel: 'Track playback position',
      sampleTag: 'Interactive preview',
      tracks: [
        {
          title: 'Midnight Drift',
          artist: 'Harbor Tape Collective',
          album: 'Coastal Sessions',
          codec: 'OPUS · 160 KBPS · 48 KHZ',
          durationSec: 234,
          cover: './assets/covers/cover-midnight-drift.jpg',
          coverAlt: 'Twilight slate-blue coastal mist over a calm dark ocean horizon',
        },
        {
          title: 'Yoru no Kaze',
          artist: 'Aoi Takahashi',
          album: 'Rain Window LP',
          codec: 'FLAC · 942 KBPS · 44.1 KHZ',
          durationSec: 268,
          cover: './assets/covers/cover-tokyo-rain.jpg',
          coverAlt: 'Rainy night window reflecting soft indigo and amber city light',
        },
        {
          title: 'Anodized Study No. 4',
          artist: 'Nils Halvorsen',
          album: 'Console Drawings',
          codec: 'OPUS · 160 KBPS · 48 KHZ',
          durationSec: 211,
          cover: './assets/covers/cover-analog-study.jpg',
          coverAlt: 'Close-up studio photograph of a dark anodized turntable tonearm',
        },
      ],
    },
  },
  audio: {
    headline: 'Precision audio DSP without leaving the player',
    subtitle:
      'VibeEQ Pro runs directly in the playback pipeline alongside gapless transitions, equal-power crossfade, loudness normalization, and independent tempo and pitch control.',
    features: [
      {
        title: 'True gapless & crossfade',
        detail: 'Zero-gap album playback or smooth equal-power crossfade configurable from 1 to 15 seconds.',
      },
      {
        title: 'AutoEQ & parametric import',
        detail: 'Search headphone profiles from AutoEQ or import custom ParametricEQ .txt curves.',
      },
      {
        title: 'Loudness & playback control',
        detail: 'Four loudness profiles, skip silence, 0.5x–2.0x tempo, semitone pitch shift, and sleep timer.',
      },
    ],
    eq: {
      title: 'VibeEQ Pro',
      subtitle: 'Try presets or adjust frequency bands',
      preampLabel: 'Preamp',
      resetLabel: 'Reset',
      presets: [
        { id: 'studio', label: 'Studio', summary: 'Balanced sub warmth with articulate upper presence' },
        { id: 'warmBass', label: 'Warm bass', summary: 'Measured low-end shelf with peak limiter protection' },
        { id: 'vocal', label: 'Vocal', summary: 'Lifted midrange clarity for acoustic tracks and podcasts' },
        { id: 'flat', label: 'Flat', summary: 'Neutral 0.0 dB reference response across all bands' },
      ],
    },
  },
  lyrics: {
    headline: 'Word-synced lyrics, offline romanization, and song recognition',
    subtitle:
      'Pull timed lyrics from 10+ sources including LRCLIB, BetterLyrics, and YouTube Native. Read Japanese, Korean, Mandarin, Arabic, or Thai scripts offline, or identify nearby songs with Shazam.',
    highlights: [
      {
        title: 'Offline multi-script romanization',
        detail: 'Instant pronunciation lines for 7 writing systems with an option to display romanization first.',
      },
      {
        title: 'Keyless & custom translation',
        detail: 'Translate lyrics inline via free providers or connect your own OpenRouter, OpenAI, or Gemini key.',
      },
      {
        title: 'Acoustic song recognition',
        detail: 'Identify songs through the microphone or Android internal audio, plus a Quick Settings tile.',
      },
    ],
    stage: {
      sourceLabel: 'LRCLIB · Word-synced',
      romanizeToggle: 'Romanization',
      translateToggle: 'Translation',
      shazamReady: 'Shazam match ready',
      shazamDetail: 'Mic & Android 10+ internal audio',
      lines: [
        {
          time: '00:42',
          original: '夜の風が窓をたたく',
          romanized: 'Yoru no kaze ga mado wo tataku',
          translated: 'The night wind taps against the glass',
        },
        {
          time: '00:47',
          original: '静かな部屋に音が満ちる',
          romanized: 'Shizuka na heya ni oto ga michiru',
          translated: 'Sound fills the quiet room',
        },
        {
          time: '00:53',
          original: '針が落ちるその瞬間まで',
          romanized: 'Hari ga ochiru sono shunkan made',
          translated: 'Until the moment the stylus drops',
        },
        {
          time: '00:58',
          original: '青い光が波を照らす',
          romanized: 'Aoi hikari ga nami wo terasu',
          translated: 'Pale blue light traces the quiet tide',
        },
      ],
    },
  },
  privacy: {
    headline: 'Your library stays local, encrypted, and portable',
    subtitle:
      'Start listening in Guest Mode immediately. Sign in only if you want two-way diff-only YouTube Music sync, and keep every playlist backed up in a portable archive.',
    tabs: [
      {
        id: 'guest',
        label: 'Guest mode',
        headline: 'Full core experience with zero sign-in',
        description:
          'Search YouTube Music, stream in the background, cache songs offline, use VibeEQ, read synced lyrics, and build playlists without connecting an account or entering any API key.',
        specs: [
          { label: 'Account required', value: 'None' },
          { label: 'Default telemetry', value: '0 bytes' },
          { label: 'Content filters', value: 'SponsorBlock & AI-music filter' },
        ],
        guarantees: [
          'Zero bundled analytics or crash trackers by default',
          'Pause play history, pause search history, and block screenshots',
          'Hide explicit tracks, Shorts, or non-musical videos',
        ],
      },
      {
        id: 'sync',
        label: 'YouTube sync',
        headline: 'Two-way diff-only library sync',
        description:
          'Sign in through Google or paste a session cookie when you want Liked Songs, Playlists, Albums, Artists, and Podcasts synced incrementally without flickering or disturbing local files.',
        specs: [
          { label: 'Credential storage', value: 'Android Keystore / iOS Keychain' },
          { label: 'Sync strategy', value: 'Diff-only incremental' },
          { label: 'Brand accounts', value: 'Channel switcher included' },
        ],
        guarantees: [
          'Keeps synced YouTube Music playlists clean without recommendation shelves',
          'Preserves your local device audio index separately from cloud playlists',
          'Strict diagnostic redaction strips cookies and tokens from logs',
        ],
      },
      {
        id: 'local',
        label: 'Local & backup',
        headline: 'Local audio files & .vibemusic.zip backups',
        description:
          'Scan MP3, M4A, AAC, FLAC, OGG, Opus, and WAV files with full ID3/MP4 tags. Protect your SQLite library and preferences with manual exports or scheduled 24-hour auto-backups.',
        specs: [
          { label: 'Local formats', value: 'FLAC · OPUS · MP3 · M4A · WAV' },
          { label: 'Backup archive', value: '.vibemusic.zip (auto every 24h)' },
          { label: 'Importers', value: 'CSV, M3U, JSON & 6 services' },
        ],
        guarantees: [
          'Removing a track from the local index never deletes the original file',
          'Staged schema validation with automatic rollback before restoring backups',
          'Import playlists from Spotify, Apple Music, Deezer, Tidal, and local files',
        ],
      },
    ],
  },
  download: {
    headline: 'Get VibeMusic on your device',
    subtitle:
      'Android APK releases are published directly on the public VibeMusic GitHub repository. Core streaming, lyrics, VibeEQ, Shazam, offline downloads, and local audio work out of the box.',
    android: {
      title: 'Android',
      status: 'Available now',
      requirement: 'Android 7.0+ (API 24)',
      summary: 'Direct signed APK from GitHub Releases with background playback, Android Auto, and 4 home screen widgets.',
      cta: 'Download latest APK',
      highlights: [
        'Zero API keys or account required',
        'Android Auto & Bluetooth auto-resume',
        'Player, Compact, Playlist & Shazam widgets',
      ],
    },
    ios: {
      title: 'iOS',
      status: 'Coming soon',
      requirement: 'iOS 15.0+',
      summary: 'Native AVAudioSession, WidgetKit, and iOS Keychain support are part of the Flutter codebase. Public distribution will follow Android releases.',
      cta: 'Follow releases on GitHub',
      highlights: [
        'AVAudioSession & lockscreen controls',
        'WidgetKit & App Group integration',
        'Private source build supported via Flutter',
      ],
    },
    stepsTitle: 'Quick start',
    steps: [
      {
        title: 'Download the APK',
        detail: 'Grab the latest release build from the public vibemusic GitHub Releases page.',
      },
      {
        title: 'Install and listen',
        detail: 'Open VibeMusic directly in Guest Mode — search, play, and tune VibeEQ immediately.',
      },
      {
        title: 'Sync or add local files',
        detail: 'Optionally connect YouTube Music for diff-only sync or add your local FLAC/MP3 folders.',
      },
    ],
  },
  contact: {
    headline: 'Send a note to the maker',
    subtitle:
      'Questions about releases, bug reports, feature feedback, or collaboration — compose your subject and message here to open it directly addressed to auni4040@gmail.com.',
    directEmailLabel: 'Direct email',
    copyEmail: 'Copy email',
    copiedEmail: 'Copied',
    githubLabel: 'Public repository & releases',
    githubLinkText: 'github.com/Khairul2991/vibemusic',
    helperNote:
      'Submitting opens your default email app with the recipient, subject, and message pre-filled — zero third-party limits and zero data stored on external servers.',
    form: {
      nameLabel: 'Your name',
      namePlaceholder: 'Alex Rivera',
      emailLabel: 'Reply-to email',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Feedback on VibeMusic Android release',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message, question, or bug details here',
      optionalTag: 'Optional',
      requiredTag: 'Required',
      submitCta: 'Open in email app',
      copyMessageCta: 'Copy message',
      copiedMessage: 'Message copied',
      openedHint: 'Your email app should open with auni4040@gmail.com pre-filled. If nothing opened, copy the message or email address directly.',
      errorSubjectRequired: 'Please enter a subject so your email has a clear title.',
      errorMessageRequired: 'Please write a message before opening your email app.',
      errorEmailInvalid: 'Please enter a valid email address or leave this field blank.',
    },
    footer: {
      tagline: 'VibeMusic — Calm studio player for YouTube Music & local audio',
      releasesLink: 'GitHub Releases',
      privacyNote: 'Static page · Zero tracking scripts',
    },
  },
};
