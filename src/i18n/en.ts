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
      'Stream without ads, play your own FLAC and MP3 library, shape sound with a parametric equalizer, and read synced lyrics — no API keys or account required.',
    primaryCta: 'Download APK',
    secondaryCta: 'Explore studio',
    sceneAltDark: 'Dark anodized hi-fi audio turntable console under soft sky-blue studio rim light',
    sceneAltLight: 'Brushed silver hi-fi turntable and pale ceramic acoustic panel in soft morning daylight',
    bottomSpecs: [
      { label: 'Streaming', value: 'OPUS 160K · Ad-free' },
      { label: 'Local audio', value: 'FLAC · MP3 · WAV' },
      { label: 'Audio DSP', value: 'VibeEQ Pro + AutoEQ' },
      { label: 'Lyrics', value: '10+ sources · 7 scripts' },
      { label: 'Access', value: 'Zero API keys · Android 7.0+' },
    ],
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
    headline: 'Precision audio DSP built right into the playback chain',
    subtitle:
      'VibeEQ Pro runs directly in the audio pipeline alongside true gapless album transitions, equal-power crossfade, four loudness profiles, and independent tempo and pitch control.',
    features: [
      {
        title: 'True gapless & crossfade',
        detail: 'Zero-gap album playback or smooth equal-power crossfade configurable from 1 to 15 seconds.',
      },
      {
        title: 'AutoEQ & parametric import',
        detail: 'Search headphone correction profiles from AutoEQ or import ParametricEQ .txt curves.',
      },
      {
        title: 'Loudness, tempo & pitch',
        detail: 'Safe PCM loudness normalization, skip silence, 0.5x–2.0x tempo, semitone pitch shift, and sleep timer.',
      },
    ],
    eq: {
      title: 'VibeEQ Pro',
      subtitle: 'Try presets or adjust frequency bands live',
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
        { id: 'studio', label: 'Studio', summary: 'Balanced sub warmth with articulate upper presence' },
        { id: 'warmBass', label: 'Warm bass', summary: 'Measured low-end shelf with peak limiter protection' },
        { id: 'vocal', label: 'Vocal', summary: 'Lifted midrange clarity for acoustic tracks and podcasts' },
        { id: 'flat', label: 'Flat', summary: 'Neutral 0.0 dB reference response across all bands' },
      ],
    },
  },
  lyrics: {
    headline: 'Word-synced lyrics, offline romanization, and Shazam recognition',
    subtitle:
      'Pull timed lyrics from 10+ sources with manual timing offset and a built-in editor. Read seven writing systems offline, translate inline, or recognize songs playing nearby.',
    highlights: [
      {
        title: 'Offline multi-script romanization',
        detail: 'Instant pronunciation lines across 7 writing systems with an option to place romanization first.',
      },
      {
        title: 'Keyless & custom translation',
        detail: 'Translate lyrics inline via free providers or connect OpenRouter, OpenAI, or Gemini.',
      },
      {
        title: 'Acoustic song recognition',
        detail: 'Identify nearby tracks via microphone or Android 10+ internal audio, plus a Quick Settings tile.',
      },
    ],
    scriptsLabel: 'Offline romanization scripts',
    providersLabel: 'Synced lyric sources',
    stage: {
      sourceLabel: 'LRCLIB · Word-synced',
      romanizeToggle: 'Romanization',
      translateToggle: 'Translation',
      shazamIdle: 'Shazam acoustic match ready',
      shazamListening: 'Sampling 16 kHz fingerprint…',
      shazamMatched: 'Matched · Yoru no Kaze (Aoi Takahashi)',
      shazamButtonIdle: 'Test scan',
      shazamButtonListening: 'Listening',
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
      'Start in Guest Mode with zero telemetry. Connect YouTube Music only when you want diff-only two-way sync, and protect your data with scheduled .vibemusic.zip backups.',
    importersLabel: 'Playlist & library importers',
    tabs: [
      {
        id: 'guest',
        label: 'Guest mode',
        headline: 'Full core experience with zero sign-in',
        description:
          'Search YouTube Music, stream in the background, cache songs offline, tune VibeEQ, read synced lyrics, and build playlists without an account or API key.',
        flowTitle: 'Guest mode data path',
        flowNodes: [
          { label: 'YouTube Music catalog', sublabel: 'Anonymous stream · zero API keys', active: true },
          { label: 'On-device SQLite (25 tables)', sublabel: 'Playlists, cache, lyrics & history', active: true },
          { label: 'Telemetry & cloud account', sublabel: 'Disconnected · 0 bytes sent', active: false },
        ],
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
          'Sign in via Google or session cookie to incrementally sync Liked Songs, Playlists, Albums, Artists, and Podcasts without flickering or overwriting local files.',
        flowTitle: 'Encrypted diff-only sync path',
        flowNodes: [
          { label: 'Android Keystore / iOS Keychain', sublabel: 'Encrypted local session tokens', active: true },
          { label: 'Diff-only two-way sync', sublabel: 'Updates changes without shelf noise', active: true },
          { label: 'Local audio index', sublabel: 'Isolated safely from cloud changes', active: true },
        ],
        specs: [
          { label: 'Credential storage', value: 'Keystore / Keychain' },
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
          'Scan MP3, M4A, AAC, FLAC, OGG, Opus, and WAV files with ID3/MP4 metadata. Protect your SQLite library and preferences with manual or 24-hour auto-backups.',
        flowTitle: 'Local storage & archive pipeline',
        flowNodes: [
          { label: 'Device music folders', sublabel: 'FLAC · OPUS · MP3 · M4A · WAV (read-only)', active: true },
          { label: 'On-device SQLite index', sublabel: 'Removing index entry keeps original file', active: true },
          { label: '.vibemusic.zip archive', sublabel: '24h auto-backup with rollback safety', active: true },
        ],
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
      'Signed Android APK releases are published directly on the public VibeMusic GitHub repository. Streaming, lyrics, VibeEQ, Shazam, offline downloads, and local audio work out of the box.',
    phonePreview: {
      homeTitle: 'Home',
      speedDial: 'Speed dial',
      quickPicks: 'Quick picks',
      tabs: ['Home', 'Explore', 'Search', 'Library'],
    },
    android: {
      title: 'Android',
      status: 'Available now',
      requirement: 'Android 7.0+ (API 24)',
      summary: 'Direct APK from GitHub Releases with background playback, Android Auto, and 4 home screen widgets.',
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
      summary: 'Native AVAudioSession, WidgetKit, and iOS Keychain support live in the Flutter codebase. Public iOS builds will follow Android releases.',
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
        detail: 'Grab the latest build from the public vibemusic GitHub Releases page.',
      },
      {
        title: 'Install and listen',
        detail: 'Launch directly in Guest Mode — search, play, and tune VibeEQ immediately.',
      },
      {
        title: 'Sync or scan local audio',
        detail: 'Optionally connect YouTube Music or scan your device FLAC/MP3 folders.',
      },
    ],
  },
  contact: {
    headline: 'Send a note to the maker',
    subtitle:
      'Questions about releases, bug reports, feature feedback, or collaboration — pick a topic or write your own subject and message addressed directly to auni4040@gmail.com.',
    directEmailLabel: 'Direct email',
    copyEmail: 'Copy email',
    copiedEmail: 'Copied',
    githubLabel: 'Public repository & releases',
    githubLinkText: 'github.com/Khairul2991/vibemusic',
    helperNote:
      'Submitting opens your default email app with recipient, subject, and message pre-filled — zero third-party limits and zero data stored externally.',
    topicsLabel: 'Quick subject',
    topics: [
      { label: 'Bug report', subject: 'VibeMusic Bug Report' },
      { label: 'Feature idea', subject: 'VibeMusic Feature Feedback' },
      { label: 'Release question', subject: 'Question about VibeMusic Release' },
      { label: 'Collaboration', subject: 'VibeMusic Collaboration Inquiry' },
    ],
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
