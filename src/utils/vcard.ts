import type { SiteConfig } from '../types';

/** Strip CR/LF and ASCII control characters to prevent vCard line injection. */
function cleanVCardField(value: string): string {
  return Array.from(value)
    .map((ch) => {
      const code = ch.charCodeAt(0);
      return code < 32 || code === 127 ? ' ' : ch;
    })
    .join('')
    .trim();
}

/**
 * Generates and downloads a standard vCard (.vcf) 3.0 file purely client-side via Blob.
 */
export function downloadVCard(config: SiteConfig): void {
  const { profile, socials } = config;
  const phone = cleanVCardField(profile.phone || '');
  const email = cleanVCardField(profile.email || '');
  const location = cleanVCardField(profile.location || '');
  const github = cleanVCardField(socials.github || '');
  const linkedin = cleanVCardField(socials.linkedin || '');
  const credly = cleanVCardField(socials.credly || '');

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Rokde;Harshal;Rajesh;;',
    'FN:Harshal Rajesh Rokde',
    'TITLE:B.Tech CSE · Cybersecurity, Cloud & Full-Stack Intern',
    'ORG:Smt. Radhikatai Pandav College of Engineering',
    phone ? `TEL;TYPE=CELL,VOICE:${phone}` : '',
    email ? `EMAIL;TYPE=INTERNET,PREF:${email}` : '',
    `ADR;TYPE=HOME:;;${location};;;;`,
    github ? `URL;TYPE=GitHub:${github}` : '',
    linkedin ? `URL;TYPE=LinkedIn:${linkedin}` : '',
    credly ? `URL;TYPE=Credly:${credly}` : '',
    'NOTE:Cybersecurity & WAPT | Cloud (AWS/GCP) | Full-Stack Web & UI/UX | Video Editing',
    'END:VCARD'
  ]
    .filter(Boolean)
    .join('\r\n');

  const blob = new Blob([lines], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Harshal_Rokde_Contact.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
