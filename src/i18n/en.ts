import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    title: 'VibeMusic — Ad-free YouTube Music & local music player',
    skipToContent: 'Skip to main content',
  },
  nav: {
    audio: 'Sound',
    lyrics: 'Lyrics',
    privacy: 'Privacy',
    download: 'Download',
    faq: 'FAQ',
    contact: 'Contact',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    languageLabel: 'Language',
    sectionRailLabel: 'Page sections',
    sections: [
      { id: 'hero', label: 'Overview' },
      { id: 'audio', label: 'Sound & Equalizer' },
      { id: 'lyrics', label: 'Lyrics & Shazam' },
      { id: 'privacy', label: 'Offline & Privacy' },
      { id: 'download', label: 'Download' },
      { id: 'faq', label: 'FAQ' },
      { id: 'contact', label: 'Contact' },
    ],
  },
  hero: {
    headline: 'Listen to YouTube Music and your own songs, without ads',
    subtitle:
      'Keep music playing with the screen off, enjoy songs saved on your phone, adjust bass and vocals with an equalizer, and follow live lyrics — ready right away with no login needed.',
    primaryCta: 'Download for Android',
    secondaryCta: 'See features',
    sceneAltDark: 'Dark metal turntable edge and volume dial under soft blue light',
    sceneAltLight: 'Brushed silver turntable and light ceramic panel in soft morning daylight',
    bottomSpecs: [
      { label: 'Streaming', value: 'Ad-free · Background play' },
      { label: 'Phone songs', value: 'MP3 · FLAC · WAV · M4A' },
      { label: 'Sound tuner', value: 'Built-in Equalizer' },
      { label: 'Lyrics', value: 'Live lyrics & song finder' },
      { label: 'Getting started', value: 'No login · Android 7.0+' },
    ],
    player: {
      nowPlaying: 'Now playing',
      upNext: 'Up next',
      playLabel: 'Play preview song',
      pauseLabel: 'Pause preview song',
      prevLabel: 'Previous preview song',
      nextLabel: 'Next preview song',
      scrubLabel: 'Song playback position',
      sampleTag: 'Try the player',
      eqTag: 'Equalizer · On',
      volumeTag: 'Volume · 82%',
      tracks: [
        {
          title: 'Midnight Drift',
          artist: 'Harbor Tape Collective',
          album: 'Coastal Sessions',
          qualityLabel: 'Clear audio · Streaming',
          durationSec: 234,
          cover: './assets/covers/cover-midnight-drift.jpg',
          coverAlt: 'Soft blue mist over calm dark ocean water at dusk',
        },
        {
          title: 'Yoru no Kaze',
          artist: 'Aoi Takahashi',
          album: 'Rain Window LP',
          qualityLabel: 'Original quality · On phone',
          durationSec: 268,
          cover: './assets/covers/cover-tokyo-rain.jpg',
          coverAlt: 'Rainy night window reflecting soft blue and warm city lights',
        },
        {
          title: 'Quiet Vinyl No. 4',
          artist: 'Nils Halvorsen',
          album: 'Evening Sessions',
          qualityLabel: 'Clear audio · Streaming',
          durationSec: 211,
          cover: './assets/covers/cover-analog-study.jpg',
          coverAlt: 'Close-up photograph of a dark turntable arm over a vinyl record',
        },
      ],
    },
  },
  audio: {
    headline: 'Adjust the sound to match your ears and headphones',
    subtitle:
      'Use the built-in Equalizer (VibeEQ) to raise bass or make voices clearer, play albums with no pauses between tracks, keep volume steady, and set a sleep timer.',
    features: [
      {
        title: 'Smooth transitions (Gapless & Crossfade)',
        detail: 'Play album tracks back-to-back with no pause (gapless), or gently fade one song into the next for 1 to 15 seconds (crossfade).',
      },
      {
        title: 'Headphone sound profiles (AutoEQ)',
        detail: 'Pick ready-made sound settings tuned for your headphone model (AutoEQ), or load your own .txt sound profile.',
      },
      {
        title: 'Steady volume, speed & sleep timer',
        detail: 'Keep quiet and loud songs at a similar volume, skip silent gaps, change song speed or voice pitch, and stop music automatically when you sleep.',
      },
    ],
    eq: {
      title: 'VibeEQ (Equalizer)',
      subtitle: 'Pick a sound preset or drag the sliders below',
      balanceLabel: 'Auto-balance',
      resetLabel: 'Reset',
      loudnessLabel: 'Volume level',
      loudnessProfiles: [
        { id: 'quiet', label: 'Soft' },
        { id: 'balanced', label: 'Balanced' },
        { id: 'loud', label: 'Loud' },
        { id: 'aggressive', label: 'Strong' },
      ],
      crossfadeLabel: 'Song blend (Crossfade)',
      crossfadeUnit: 's',
      gaplessLabel: 'No pause (Gapless)',
      bandLabels: ['Deep bass', 'Bass', 'Vocals', 'Clarity', 'Treble'],
      presets: [
        { id: 'studio', label: 'Balanced', summary: 'Gentle bass warmth with clear vocals and details' },
        { id: 'warmBass', label: 'Extra bass', summary: 'Deeper low notes without making the sound harsh' },
        { id: 'vocal', label: 'Clear voice', summary: 'Brings singing and podcast voices forward' },
        { id: 'flat', label: 'Original', summary: 'Plays the song exactly as recorded without changes' },
      ],
    },
  },
  lyrics: {
    headline: 'Follow lyrics in time, read foreign songs, and find song titles',
    subtitle:
      'Lyrics highlight automatically as the song plays from 10+ online sources. Read foreign alphabets in regular A–Z letters offline, view translations below each line, or identify music playing around you.',
    highlights: [
      {
        title: 'Romanization (read foreign lyrics offline)',
        detail: 'Shows how to pronounce Japanese, Korean, Mandarin, Arabic, Thai, Hindi, and Russian lyrics using everyday A–Z letters, even without internet.',
      },
      {
        title: 'Built-in lyric translation',
        detail: 'Translate foreign lyrics right underneath each line for free, or connect your own AI account if you want.',
      },
      {
        title: 'Song finder (Shazam)',
        detail: 'Hear a song nearby? Tap Shazam to listen through your microphone or phone audio and find its title right away.',
      },
    ],
    scriptsLabel: 'Supported foreign alphabets',
    capabilitiesLabel: 'Included lyric tools',
    capabilities: [
      '10+ online lyric sources',
      'Adjust lyric timing',
      'Edit lyrics yourself',
      'Save lyric image card',
    ],
    stage: {
      sourceLabel: 'Live lyrics · Auto-matched',
      romanizeToggle: 'Romanization',
      translateToggle: 'Translation',
      shazamIdle: 'Shazam ready to identify a song',
      shazamListening: 'Listening to the music…',
      shazamMatched: 'Song found · Yoru no Kaze (Aoi Takahashi)',
      shazamButtonIdle: 'Try scan',
      shazamButtonListening: 'Listening',
      shazamDetail: 'Works with microphone or Android 10+ phone audio',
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
    headline: 'Your music stays on your phone, private and easy to back up',
    subtitle:
      'Use VibeMusic right away without signing in. Connect your YouTube Music account only if you want your playlists synced, and save everything automatically in a backup file.',
    importersLabel: 'Move playlists from other apps',
    tabs: [
      {
        id: 'guest',
        label: 'No login',
        headline: 'Use all main features without an account',
        description:
          'Search songs, play with the screen off, download for offline listening, use the equalizer, read lyrics, and create playlists without signing in or setting up anything extra.',
        flowTitle: 'How Guest Mode keeps you private',
        flowNodes: [
          { label: 'YouTube Music songs', sublabel: 'Stream without ads · No sign-in required', active: true },
          { label: 'Saved on your phone', sublabel: 'Your playlists, downloads, lyrics & history stay local', active: true },
          { label: 'Tracking & analytics', sublabel: 'Turned off · Your listening data is not collected', active: false },
        ],
        specs: [
          { label: 'Account needed', value: 'No' },
          { label: 'Activity tracking', value: 'None' },
          { label: 'Podcast & content filters', value: 'SponsorBlock (skips podcast ads) & hide AI songs' },
        ],
        guarantees: [
          'No hidden trackers collecting your listening habits',
          'Pause play history, pause search history, or block screenshots anytime',
          'Hide explicit songs, YouTube Shorts, or non-music videos',
        ],
      },
      {
        id: 'sync',
        label: 'YouTube sync',
        headline: 'Optional two-way YouTube Music sync',
        description:
          'Sign in with Google whenever you want your Liked Songs, Playlists, Albums, Artists, and Podcasts kept in sync between VibeMusic and YouTube Music — without touching songs saved on your phone.',
        flowTitle: 'How optional sync protects your account',
        flowNodes: [
          { label: 'Phone security lock', sublabel: 'Your sign-in details stay protected on your device', active: true },
          { label: 'Smart two-way sync', sublabel: 'Updates only what changed, without extra clutter', active: true },
          { label: 'Songs saved on your phone', sublabel: 'Kept separate and untouched by online playlists', active: true },
        ],
        specs: [
          { label: 'Login security', value: 'Protected by phone built-in lock' },
          { label: 'Sync behavior', value: 'Updates only changed items' },
          { label: 'Multiple channels', value: 'Switch YouTube channels easily' },
        ],
        guarantees: [
          'Keeps your YouTube Music playlists clean without random suggested shelves',
          'Songs stored on your phone stay separate from your online playlists',
          'Private login details are automatically hidden if you ever share a bug report',
        ],
      },
      {
        id: 'local',
        label: 'Phone & backup',
        headline: 'Play phone music files & auto-backup playlists',
        description:
          'Play MP3, FLAC, M4A, AAC, OGG, Opus, and WAV files stored on your phone. Keep your playlists, history, and settings safe in one backup file (.vibemusic.zip) saved automatically every 24 hours.',
        flowTitle: 'How local files & backups work',
        flowNodes: [
          { label: 'Your phone music folders', sublabel: 'Reads MP3, FLAC, M4A, WAV without altering files', active: true },
          { label: 'VibeMusic library list', sublabel: 'Removing a song from the app keeps the original file safe', active: true },
          { label: 'Backup file (.vibemusic.zip)', sublabel: 'Auto-saved every 24 hours for easy phone transfers', active: true },
        ],
        specs: [
          { label: 'Supported music files', value: 'MP3 · FLAC · M4A · WAV · OGG · Opus' },
          { label: 'Automatic backup', value: '.vibemusic.zip file (every 24 hours)' },
          { label: 'Playlist transfer', value: 'CSV, M3U files & 6 music services' },
        ],
        guarantees: [
          'Removing a song from VibeMusic never deletes the original file from your phone',
          'Safely checks your backup file before restoring so your data never gets corrupted',
          'Bring playlists over from Spotify, Apple Music, Deezer, Tidal, or playlist files',
        ],
      },
    ],
  },
  download: {
    headline: 'Download VibeMusic for your phone',
    subtitle:
      'Get the official Android installer file (APK — the standard app file for Android) directly from GitHub. Everything works right away with no login needed.',
    phonePreview: {
      homeTitle: 'Home',
      badgeText: 'Ad-free',
      speedDial: 'Quick access',
      quickPicks: 'Quick picks',
      tabs: ['Home', 'Explore', 'Search', 'Library'],
    },
    android: {
      title: 'Android',
      status: 'Available now',
      requirement: 'Android 7.0 or newer',
      releaseMeta: 'Free download · v1.0.0',
      summary: 'Download the Android app file (APK) with background playback, Android Auto for cars, and 4 home screen widgets.',
      cta: 'Download Android APK',
      highlights: [
        'Works right away — no login needed',
        'Android Auto & resumes when Bluetooth connects',
        '4 home screen widgets including quick song finder',
      ],
    },
    ios: {
      title: 'iPhone & iPad (iOS)',
      status: 'Coming soon',
      requirement: 'iOS 15 or newer',
      summary: 'The iPhone version is being prepared with lockscreen playback controls and home screen widgets, and will be released after Android.',
      cta: 'Check updates on GitHub',
      highlights: [
        'Background play & lockscreen controls',
        'Home screen music widgets',
        'Public release planned after Android',
      ],
    },
    stepsTitle: 'How to install in 3 steps',
    steps: [
      {
        title: 'Download the APK file',
        detail: 'Tap the download button to get the latest Android installer file from GitHub.',
      },
      {
        title: 'Open to install',
        detail: 'Tap the downloaded file on your phone (allow installing apps from browser if asked).',
      },
      {
        title: 'Start listening',
        detail: 'Open VibeMusic to play right away, sign in to YouTube Music, or add songs from your phone.',
      },
    ],
  },
  faq: {
    headline: 'Frequently asked questions',
    subtitle:
      'Straight answers about how VibeMusic works, music copyright, APK safety, updates, and supported devices.',
    contactPrompt: 'Still have a question that is not listed here?',
    contactCta: 'Send us a message',
    items: [
      {
        id: 'piracy',
        question: 'Does VibeMusic pirate music or host illegal downloads?',
        answer:
          'No. VibeMusic does not host, upload, or distribute any copyrighted music files on its own servers. It works as a third-party music player that streams audio directly from publicly available YouTube Music streams and plays local audio files (MP3, FLAC, WAV) already stored on your phone. Users should follow local copyright laws and support artists through official channels.',
      },
      {
        id: 'free-playstore',
        question: 'Is VibeMusic free, and why is it not on Google Play Store?',
        answer:
          'Yes, VibeMusic is completely free with no subscription and no ads. Google Play Store policies do not allow third-party YouTube clients that play audio in the background without ads, so official Android releases (APK) are published directly on GitHub Releases.',
      },
      {
        id: 'safe-login',
        question: 'Is it safe to install the APK and sign in with my Google account?',
        answer:
          'You can use VibeMusic without logging in at all (Guest Mode). Signing in with Google is completely optional and only used to sync your YouTube Music playlists and liked songs directly between your phone and YouTube — your login details stay protected on your device and are never sent to any developer server.',
      },
      {
        id: 'which-apk',
        question: 'Which APK file should I download on GitHub Releases?',
        answer:
          'For most modern Android phones, pick the arm64-v8a file (~28 MB) for the smallest download. Older 32-bit Android phones use armeabi-v7a (~27 MB), emulators use x86_64 (~30 MB), and the universal file (vibemusic-v1.0.0.apk, ~78 MB) works on any Android phone if you are unsure.',
      },
      {
        id: 'updates',
        question: 'How do app updates work when a new version is released?',
        answer:
          'VibeMusic automatically checks GitHub Releases for new versions and shows a notice once per new release. You can also check manually in Settings → About & Help, download and install updates right inside the app, and VibeMusic automatically deletes the temporary installer file after updating to keep your storage clean.',
      },
      {
        id: 'offline-ios',
        question: 'Can I listen offline, move playlists from Spotify, or use it on iPhone?',
        answer:
          'Yes — you can save songs for offline playback, play MP3/FLAC/WAV files from your phone, and bring playlists over from Spotify, Apple Music, Deezer, Tidal, or CSV/M3U files. Android 7.0+ is available now, while the iPhone (iOS) version is planned to follow.',
      },
    ],
  },
  contact: {
    headline: 'Send a message to the creator',
    subtitle:
      'Have a question, found a bug, or want to suggest a feature? Pick a quick topic or write your own subject and message below to email auni4040@gmail.com.',
    directEmailLabel: 'Email address',
    copyEmail: 'Copy email',
    copiedEmail: 'Copied',
    githubLabel: 'Official downloads page',
    githubLinkText: 'github.com/Khairul2991/vibemusic',
    helperNote:
      'When you tap the button, your email app opens automatically with auni4040@gmail.com, your subject, and your message already filled in.',
    topicsLabel: 'Quick subject',
    topics: [
      { label: 'Report a bug', subject: 'VibeMusic Bug Report' },
      { label: 'Suggest a feature', subject: 'VibeMusic Feature Idea' },
      { label: 'Download help', subject: 'Question about Downloading VibeMusic' },
      { label: 'Say hello', subject: 'Message about VibeMusic' },
    ],
    form: {
      nameLabel: 'Your name',
      namePlaceholder: 'Alex Rivera',
      emailLabel: 'Your email',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Question or feedback about VibeMusic',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your question, suggestion, or issue here',
      optionalTag: 'Optional',
      requiredTag: 'Required',
      submitCta: 'Open in email app',
      copyMessageCta: 'Copy message',
      copiedMessage: 'Message copied',
      openedHint: 'Your email app should open with auni4040@gmail.com pre-filled. If nothing opened, tap Copy message or Copy email and paste it into your email app.',
      errorSubjectRequired: 'Please enter a subject so your email has a clear title.',
      errorMessageRequired: 'Please write a message before opening your email app.',
      errorEmailInvalid: 'Please enter a valid email address or leave this blank.',
    },
    footer: {
      tagline: 'VibeMusic — Ad-free YouTube Music & phone music player',
      releasesLink: 'Official Downloads',
      privacyNote: 'Free of ads · No tracking',
    },
  },
};
