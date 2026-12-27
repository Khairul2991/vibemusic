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

export interface PrivacyTabCopy {
  id: 'guest' | 'sync' | 'local';
  label: string;
  headline: string;
  description: string;
  specs: { label: string; value: string }[];
  guarantees: string[];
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
    specLine: string;
    player: {
      nowPlaying: string;
      upNext: string;
      playLabel: string;
      pauseLabel: string;
      prevLabel: string;
      nextLabel: string;
      scrubLabel: string;
      sampleTag: string;
      tracks: {
        title: string;
        artist: string;
        album: string;
        codec: string;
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
      preampLabel: string;
      resetLabel: string;
      presets: EqPresetCopy[];
    };
  };
  lyrics: {
    headline: string;
    subtitle: string;
    highlights: { title: string; detail: string }[];
    stage: {
      sourceLabel: string;
      romanizeToggle: string;
      translateToggle: string;
      shazamReady: string;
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
    tabs: PrivacyTabCopy[];
  };
  download: {
    headline: string;
    subtitle: string;
    android: {
      title: string;
      status: string;
      requirement: string;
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
  contact: {
    headline: string;
    subtitle: string;
    directEmailLabel: string;
    copyEmail: string;
    copiedEmail: string;
    githubLabel: string;
    githubLinkText: string;
    helperNote: string;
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
