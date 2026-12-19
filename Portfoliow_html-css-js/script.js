// 0. Interactive Page-Load Logo Intro Splash
const introLoader = document.getElementById('intro-loader');
const introLogoWrap = document.getElementById('intro-logo-wrap');
const introSkipBtn = document.getElementById('intro-skip-btn');

if (introLoader) {
  const dismissIntro = () => {
    introLoader.classList.add('hide');
  };

  // Interactive 3D tilt on mouse move over the intro splash
  introLoader.addEventListener('mousemove', (e) => {
    if (!introLogoWrap) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 14;
    const y = (e.clientY / window.innerHeight - 0.5) * -14;
    introLogoWrap.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg)`;
  });

  // Click logo or Enter button to enter immediately
  if (introLogoWrap) {
    introLogoWrap.addEventListener('click', dismissIntro);
  }
  if (introSkipBtn) {
    introSkipBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dismissIntro();
    });
  }

  // Auto-dismiss cleanly after progress bar completes
  setTimeout(dismissIntro, 2300);
}

// 1. Mobile Navigation Toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// 2. Rotating Hero Role Text
const roles = [
  'Cybersecurity & SOC / WAPT Intern',
  'Cloud Infrastructure & Linux Learner',
  'Full-Stack Web & UI/UX Developer',
  'Technical Content & Video Editor'
];
const roleElement = document.getElementById('rotating-role');
let roleIndex = 0;

if (roleElement) {
  setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleElement.textContent = roles[roleIndex];
  }, 2800);
}

// 3. Scroll Reveal Observer
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => observer.observe(el));

// 4. Portfolio Category Filter
const projectButtons = document.querySelectorAll('#project-filters .filter-btn');
const projectCards = document.querySelectorAll('.project-card');

projectButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    projectButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');

    projectCards.forEach((card) => {
      const cat = card.getAttribute('data-category');
      if (filter === 'all' || cat === filter) {
        card.classList.remove('hidden-item');
      } else {
        card.classList.add('hidden-item');
      }
    });
  });
});

// 5. Certificates Category Filter
const certButtons = document.querySelectorAll('#cert-filters .filter-btn');
const certRows = document.querySelectorAll('.cert-row');

certButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    certButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const type = btn.getAttribute('data-cert');

    certRows.forEach((row) => {
      const rowType = row.getAttribute('data-type');
      if (type === 'all' || rowType === type) {
        row.classList.remove('hidden-item');
      } else {
        row.classList.add('hidden-item');
      }
    });
  });
});

// 6. Client-Side vCard (.vcf) Download
function downloadVCard() {
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Rokde;Harshal;Rajesh;;',
    'FN:Harshal Rajesh Rokde',
    'TITLE:B.Tech CSE · Cybersecurity, Cloud & Full-Stack Intern',
    'TEL;TYPE=CELL,VOICE:+91 7387553077',
    'EMAIL;TYPE=INTERNET,PREF:harshalrokde23@gmail.com',
    'ADR;TYPE=HOME:;;Nagpur, Maharashtra, India;;;;',
    'URL;TYPE=GitHub:https://github.com/zaid4569-hrr',
    'URL;TYPE=LinkedIn:https://www.linkedin.com/in/harshal-rokde-78a8022b6/',
    'END:VCARD'
  ].join('\r\n');

  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Harshal_Rokde_Contact.vcf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

const vcardHeroBtn = document.getElementById('download-vcard-hero');
const vcardContactBtn = document.getElementById('download-vcard-contact');
if (vcardHeroBtn) vcardHeroBtn.addEventListener('click', downloadVCard);
if (vcardContactBtn) vcardContactBtn.addEventListener('click', downloadVCard);

// 7. Copy Email Button
const copyBtn = document.getElementById('copy-email-btn');
if (copyBtn) {
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText('harshalrokde23@gmail.com');
    copyBtn.textContent = 'Copied!';
    setTimeout(() => {
      copyBtn.textContent = 'Copy';
    }, 2000);
  });
}

// 8. Contact Form Mailto Handler
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const track = document.getElementById('hiring-track').value;
    const name = document.getElementById('sender-name').value.trim();
    const email = document.getElementById('sender-email').value.trim();
    const msg = document.getElementById('sender-message').value.trim();

    if (!name || !email || !msg) return;

    const subject = encodeURIComponent(`[${track}] Inquiry from ${name}`);
    const body = encodeURIComponent(`Track: ${track}\nName: ${name}\nEmail: ${email}\n\n${msg}`);
    window.location.href = `mailto:harshalrokde23@gmail.com?subject=${subject}&body=${body}`;

    if (formFeedback) {
      formFeedback.textContent = 'Email client opened! Thank you for reaching out.';
    }
    contactForm.reset();
  });
}

// 9. Simple Interactive Terminal Modal
const termModal = document.getElementById('terminal-modal');
const openTermBtn = document.getElementById('open-terminal-btn');
const closeTermBtn = document.getElementById('close-terminal-btn');
const termForm = document.getElementById('terminal-form');
const termInput = document.getElementById('terminal-input');
const termOutput = document.getElementById('terminal-output');

if (openTermBtn && termModal) {
  openTermBtn.addEventListener('click', () => {
    termModal.classList.remove('hidden');
    if (termInput) termInput.focus();
  });
}

if (closeTermBtn && termModal) {
  closeTermBtn.addEventListener('click', () => termModal.classList.add('hidden'));
}

if (termForm && termInput && termOutput) {
  termForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const cmd = termInput.value.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      termOutput.innerHTML = '';
      termInput.value = '';
      return;
    }

    const responses = {
      help: 'Commands: whoami, skills, projects, certs, contact, clear',
      whoami: 'Harshal Rokde — B.Tech CSE (SRPCE Nagpur) | Cybersecurity, Cloud & Full-Stack Intern',
      skills: 'OWASP Top 10, Burp Suite, Splunk/Wazuh, AWS/GCP, Linux, React, Python, Java, C',
      projects: '1) NetGuard AI (SIH 2026)  2) Space Simulation (2nd Place HYPERTHON)  3) Network Lab',
      certs: 'Ethical Hacking (98.67%), Networking (97.28%), Linux (96.88%), AWS Essentials, NPTEL C, Tata IAM',
      contact: 'Email: harshalrokde23@gmail.com | Phone: +91 7387553077 | GitHub: @zaid4569-hrr'
    };

    const userLine = document.createElement('p');
    userLine.className = 'term-green';
    userLine.textContent = `$ ${cmd}`;
    termOutput.appendChild(userLine);

    const outLine = document.createElement('p');
    outLine.textContent = responses[cmd] || `Command not found: ${cmd}. Type "help".`;
    termOutput.appendChild(outLine);

    termOutput.scrollTop = termOutput.scrollHeight;
    termInput.value = '';
  });
}
