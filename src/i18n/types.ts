export type LanguageCode = 'en' | 'id';

export interface SectionNavItem {
  id: string;
  label: string;
}

export interface EqPresetCopy {
  id: 'studio' | 'warmBass' | 'vocal' | 'flat';
  label: string;
  summary: string;
}

export interface PrivacyFlowNode {
  label: string;
  sublabel: string;
  active: boolean;
}

export interface PrivacyTabCopy {
  id: 'guest' | 'sync' | 'local';
  label: string;
  headline: string;
  description: string;
  flowTitle: string;
  flowNodes: PrivacyFlowNode[];
  specs: { label: string; value: string }[];
  guarantees: string[];
}

export interface FaqItemCopy {
  id: string;
  question: string;
  answer: string;
}

export interface Dictionary {
  meta: {
    title: string;
    skipToContent: string;
  };
  nav: {
    audio: string;
    lyrics: string;
    privacy: string;
    download: string;
    faq: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    switchToLight: string;
    switchToDark: string;
    languageLabel: string;
    sectionRailLabel: string;
    sections: SectionNavItem[];
  };
  hero: {
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    sceneAltDark: string;
    sceneAltLight: string;
    bottomSpecs: { label: string; value: string }[];
    player: {
      nowPlaying: string;
      upNext: string;
      playLabel: string;
      pauseLabel: string;
      prevLabel: string;
      nextLabel: string;
      scrubLabel: string;
      sampleTag: string;
      eqTag: string;
      volumeTag: string;
      tracks: {
        title: string;
        artist: string;
        album: string;
        qualityLabel: string;
        durationSec: number;
        cover: string;
        coverAlt: string;
      }[];
    };
  };
  audio: {
    headline: string;
    subtitle: string;
    features: { title: string; detail: string }[];
    eq: {
      title: string;
      subtitle: string;
      balanceLabel: string;
      resetLabel: string;
      loudnessLabel: string;
      loudnessProfiles: { id: 'quiet' | 'balanced' | 'loud' | 'aggressive'; label: string }[];
      crossfadeLabel: string;
      crossfadeUnit: string;
      gaplessLabel: string;
      bandLabels: [string, string, string, string, string];
      presets: EqPresetCopy[];
    };
  };
  lyrics: {
    headline: string;
    subtitle: string;
    highlights: { title: string; detail: string }[];
    scriptsLabel: string;
    capabilitiesLabel: string;
    capabilities: string[];
    stage: {
      sourceLabel: string;
      romanizeToggle: string;
      translateToggle: string;
      shazamIdle: string;
      shazamListening: string;
      shazamMatched: string;
      shazamButtonIdle: string;
      shazamButtonListening: string;
      shazamDetail: string;
      lines: {
        time: string;
        original: string;
        romanized: string;
        translated: string;
      }[];
    };
  };
  privacy: {
    headline: string;
    subtitle: string;
    importersLabel: string;
    tabs: PrivacyTabCopy[];
  };
  download: {
    headline: string;
    subtitle: string;
    phonePreview: {
      homeTitle: string;
      badgeText: string;
      speedDial: string;
      quickPicks: string;
      tabs: [string, string, string, string];
    };
    android: {
      title: string;
      status: string;
      requirement: string;
      releaseMeta: string;
      summary: string;
      cta: string;
      highlights: string[];
    };
    ios: {
      title: string;
      status: string;
      requirement: string;
      summary: string;
      cta: string;
      highlights: string[];
    };
    stepsTitle: string;
    steps: { title: string; detail: string }[];
  };
  faq: {
    headline: string;
    subtitle: string;
    contactPrompt: string;
    contactCta: string;
    items: FaqItemCopy[];
  };
  contact: {
    headline: string;
    subtitle: string;
    directEmailLabel: string;
    copyEmail: string;
    copiedEmail: string;
    githubLabel: string;
    githubLinkText: string;
    helperNote: string;
    topicsLabel: string;
    topics: { label: string; subject: string }[];
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      optionalTag: string;
      requiredTag: string;
      submitCta: string;
      copyMessageCta: string;
      copiedMessage: string;
      openedHint: string;
      errorSubjectRequired: string;
      errorMessageRequired: string;
      errorEmailInvalid: string;
    };
    footer: {
      tagline: string;
      releasesLink: string;
      privacyNote: string;
    };
  };
}
