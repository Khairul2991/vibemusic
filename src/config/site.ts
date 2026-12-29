export const SITE_CONFIG = {
  appName: 'VibeMusic',
  repoUrl: 'https://github.com/Khairul2991/vibemusic',
  releasesUrl: 'https://github.com/Khairul2991/vibemusic/releases/latest',
  contactEmail: 'auni4040@gmail.com',
  androidMinVersion: 'Android 7.0+ (API 24)',
  iosMinVersion: 'iOS 15.0+',
  versionLabel: 'v1.3.0',
} as const;

export function buildMailtoHref(params: {
  subject: string;
  message: string;
  senderName?: string;
  senderEmail?: string;
}): string {
  const parts: string[] = [];
  if (params.senderName?.trim()) {
    parts.push(`From: ${params.senderName.trim()}`);
  }
  if (params.senderEmail?.trim()) {
    parts.push(`Reply-to: ${params.senderEmail.trim()}`);
  }
  if (parts.length > 0) {
    parts.push('');
  }
  parts.push(params.message.trim());

  const subject = encodeURIComponent(params.subject.trim());
  const body = encodeURIComponent(parts.join('\n'));
  return `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
}
