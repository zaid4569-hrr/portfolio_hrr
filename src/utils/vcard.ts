import type { SiteConfig } from '../types';

/**
 * Generates and downloads a standard vCard (.vcf) 3.0 file purely client-side via Blob.
 */
export function downloadVCard(config: SiteConfig): void {
  const { profile, socials } = config;
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Rokde;Harshal;Rajesh;;',
    'FN:Harshal Rajesh Rokde',
    'TITLE:B.Tech CSE · Cybersecurity, Cloud & Full-Stack Intern',
    'ORG:Smt. Radhikatai Pandav College of Engineering',
    profile.phone ? `TEL;TYPE=CELL,VOICE:${profile.phone}` : '',
    profile.email ? `EMAIL;TYPE=INTERNET,PREF:${profile.email}` : '',
    `ADR;TYPE=HOME:;;${profile.location};;;;`,
    socials.github ? `URL;TYPE=GitHub:${socials.github}` : '',
    socials.linkedin ? `URL;TYPE=LinkedIn:${socials.linkedin}` : '',
    socials.credly ? `URL;TYPE=Credly:${socials.credly}` : '',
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
