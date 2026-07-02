'use strict';

/* ─── Storage keys (shared with React version) ─────────── */
const STORAGE_KEY = 'elsa-portfolio-content';
const IMAGES_KEY  = 'elsa-portfolio-images';

/* ─── Default content ────────────────────────────────────── */
const DEFAULT = {
  nav: { logo: 'Elsa' },
  hero: {
    badge: 'Product Designer',
    name:  'Elsa Diaz Yamila',
    headline: 'Designing Meaningful Experiences Through Research and Visual Storytelling',
    subheadline: 'I transform complex user problems into intuitive digital products through thoughtful design, user research, and strategic problem solving.'
  },
  about: {
    heading: 'About Me',
    bio: 'I am a Product Designer, UI/UX Designer, Industrial Engineering Graduate, and UI/UX Design Bootcamp Graduate. I am a research-driven problem solver and human-centered thinker with a passion for creating intuitive experiences that balance business goals and user needs.',
    stats: [
      { value:'5+',       label:'UX Projects' },
      { value:'10+',      label:'Design Case Studies' },
      { value:'Bootcamp', label:'Graduate' },
      { value:'Open',     label:'to Opportunities' }
    ]
  },
  skills: [
    { category:'Product Design', items:['User Research','Competitive Analysis','User Journey Mapping','Information Architecture','Design Strategy'] },
    { category:'UX Design',      items:['Wireframing','Prototyping','Usability Testing','User Flow Design','Interaction Design'] },
    { category:'UI Design',      items:['Visual Design','Mobile App Design','Web Design','Responsive Design','Design Systems'] },
    { category:'Tools',          items:['Figma','FigJam'] }
  ],
  projects: [
    {
      id:'01', color:'p1-bg',
      title:'InDrive Redesign \u2013 Improving Ride Booking Transparency',
      tags:['Product Design','Mobile App','UX Research'],
      description:'Redesigning the ride-booking experience to improve driver acceptance rates, reduce booking abandonment, and create a more transparent ride negotiation process.',
      highlights:['Brand Background','User Journey Mapping','Wireframing','UI Design','Responsive Design'],
      sections:[
        {title:'Brand Background',content:'InDrive is a ride-hailing platform that differentiates itself through its unique fare negotiation system, allowing passengers and drivers to agree on pricing before a ride begins. While this approach provides flexibility, it also introduces usability challenges related to transparency, trust, and booking efficiency.'},
        {title:'Problem Statement',content:'Users often experience confusion during fare negotiation and uncertainty throughout the booking process. Critical information is not always presented clearly, resulting in increased cognitive load and reduced confidence when requesting rides.\n\nKey Pain Points:\n\u2022 Confusing negotiation flow\n\u2022 Lack of pricing clarity\n\u2022 Unclear ride status updates\n\u2022 Too many decision points'},
        {title:'Audience Analysis',content:'Primary Users:\n\u2022 Daily commuters\n\u2022 Students\n\u2022 Budget-conscious travelers\n\u2022 Users who frequently compare ride prices\n\nUser Needs:\n\u2022 Transparent pricing\n\u2022 Faster booking experience\n\u2022 Clear ride information\n\u2022 Increased trust and control'},
        {title:'Visual Exploration',content:'The visual exploration focused on creating a cleaner and more trustworthy experience by simplifying layouts, improving information hierarchy, and emphasizing key actions.\n\nDesign Directions:\n\u2022 Minimal and intuitive interface\n\u2022 Reduced visual clutter\n\u2022 Clear fare presentation\n\u2022 Accessible interaction patterns'},
        {title:'User Journey Map',content:'Stages:\n\u2022 Open Application\n\u2022 Enter Destination\n\u2022 Set Fare\n\u2022 Review Driver Offers\n\u2022 Confirm Ride\n\u2022 Complete Payment\n\nOpportunities:\n\u2022 Reduce negotiation friction\n\u2022 Improve visibility of ride details\n\u2022 Simplify confirmation flow'},
        {title:'Wireframe',content:'Low-fidelity wireframes were created to test different booking and negotiation flows before moving into visual design.\n\nKey Screens:\n\u2022 Home\n\u2022 Fare Selection\n\u2022 Driver Matching\n\u2022 Ride Confirmation\n\u2022 Payment'},
        {title:'UI Design',content:'The final interface uses a structured information hierarchy and intuitive interaction patterns to guide users through the booking process.\n\nFocus Areas:\n\u2022 Improved navigation\n\u2022 Clear visual feedback\n\u2022 Consistent design language\n\u2022 Better accessibility'},
        {title:'Responsive Design',content:'The design was optimized for multiple screen sizes to ensure a consistent experience across various smartphone devices.'},
        {title:'Final Design',content:'The redesigned solution provides a more transparent booking experience while maintaining InDrive\'s unique fare negotiation model.'},
        {title:'Key Outcomes',content:'\u2022 Improved ride booking clarity\n\u2022 Reduced user confusion\n\u2022 Enhanced trust in pricing decisions\n\u2022 Streamlined booking journey\n\u2022 Better overall user experience'}
      ]
    },
    {
      id:'02', color:'p2-bg',
      title:'FaelTwist Landing Page \u2013 Emotional Commerce for Handmade Gifts',
      tags:['Landing Page','UI Design','Brand Experience'],
      description:'A soft and emotionally engaging landing page designed for FaelTwist, a handmade crochet gift brand that creates personalized products to celebrate meaningful moments.',
      highlights:['Brand Story','Visual Design','Responsive Design','Emotional Storytelling','Conversion-Focused'],
      sections:[
        {title:'Brand Background',content:'FaelTwist is a handmade crochet gift brand that creates personalized products designed to celebrate meaningful moments. The brand emphasizes craftsmanship, warmth, and emotional connection through every handmade creation.'},
        {title:'Problem Statement',content:'The existing online presence lacked a compelling narrative and did not effectively communicate the uniqueness and emotional value behind the products, resulting in limited user engagement.\n\nKey Pain Points:\n\u2022 Generic e-commerce experiences\n\u2022 Lack of storytelling\n\u2022 Difficulty understanding product uniqueness'},
        {title:'Audience Analysis',content:'Primary Users:\n\u2022 Gift buyers\n\u2022 Young adults\n\u2022 Handmade product enthusiasts\n\u2022 Customers seeking personalized gifts\n\nUser Needs:\n\u2022 Emotional connection\n\u2022 Product authenticity\n\u2022 Easy browsing experience\n\u2022 Trust in product quality'},
        {title:'Visual Exploration',content:'The visual direction explored soft pastel tones, warm photography, and editorial-inspired layouts to create an inviting shopping experience.\n\nDesign Principles:\n\u2022 Emotional storytelling\n\u2022 Handmade aesthetic\n\u2022 Clean visual hierarchy\n\u2022 Soft and approachable interface'},
        {title:'User Journey Map',content:'Stages:\n\u2022 Discover Brand\n\u2022 Explore Products\n\u2022 Learn Product Story\n\u2022 Select Product\n\u2022 Purchase\n\u2022 Share Experience\n\nOpportunities:\n\u2022 Strengthen emotional engagement\n\u2022 Improve product discovery\n\u2022 Increase purchase confidence'},
        {title:'Wireframe',content:'Wireframes focused on content hierarchy and storytelling placement throughout the landing page.\n\nKey Sections:\n\u2022 Hero Banner\n\u2022 Brand Story\n\u2022 Product Showcase\n\u2022 Testimonials\n\u2022 CTA Section'},
        {title:'UI Design',content:'The final UI uses warm colors, soft illustrations, and elegant typography to create an emotionally engaging digital experience.\n\nFocus Areas:\n\u2022 Improved navigation\n\u2022 Clear visual feedback\n\u2022 Consistent design language\n\u2022 Better accessibility'},
        {title:'Responsive Design',content:'The landing page was designed to provide a seamless browsing experience across desktop, tablet, and mobile devices.'},
        {title:'Final Design',content:'The final solution transforms FaelTwist into a visually compelling brand experience that highlights craftsmanship and personalization.'},
        {title:'Key Outcomes',content:'\u2022 Stronger brand identity\n\u2022 Improved storytelling\n\u2022 Enhanced product discoverability\n\u2022 Increased emotional engagement\n\u2022 Better conversion potential'}
      ]
    },
    {
      id:'03', color:'p3-bg',
      title:'Error E-Wallet Bank Transfer \u2013 Designing Trust During Failure',
      tags:['Fintech','UX Design','Error Handling'],
      description:'A fintech-focused UX project aimed at improving the user experience when bank transfer transactions fail. The solution provides clear communication, actionable recovery paths, and reassuring feedback.',
      highlights:['Fintech UX','Error Recovery','Trust Building','UX Writing','Problem Solving'],
      sections:[
        {title:'Brand Background',content:'Digital wallet applications have become essential tools for daily financial transactions. However, failed bank transfers remain one of the most frustrating experiences users encounter during critical payment activities.'},
        {title:'Problem Statement',content:'When transfers fail, users often receive unclear error messages that provide little guidance, increasing anxiety and reducing trust in the platform.\n\nKey Pain Points:\n\u2022 Generic error messages\n\u2022 Lack of next steps\n\u2022 Uncertainty about transaction status\n\u2022 Fear of financial loss'},
        {title:'Audience Analysis',content:'Primary Users:\n\u2022 Digital banking users\n\u2022 E-wallet users\n\u2022 Online shoppers\n\u2022 Daily transaction users\n\nUser Needs:\n\u2022 Immediate clarity\n\u2022 Transaction transparency\n\u2022 Recovery guidance\n\u2022 Reassurance'},
        {title:'Visual Exploration',content:'The visual exploration focused on creating reassuring interfaces that balance urgency with clarity.\n\nDesign Principles:\n\u2022 Calm communication\n\u2022 Clear guidance\n\u2022 Human-centered messaging\n\u2022 Trust-focused visual language'},
        {title:'User Journey Map',content:'Stages:\n\u2022 Initiate Transfer\n\u2022 Processing\n\u2022 Transfer Failure\n\u2022 Error Notification\n\u2022 Recovery Action\n\u2022 Resolution\n\nOpportunities:\n\u2022 Improve communication\n\u2022 Reduce uncertainty\n\u2022 Support recovery process'},
        {title:'Wireframe',content:'Wireframes explored different approaches to displaying transaction status, error explanations, and recovery actions.'},
        {title:'UI Design',content:'The final UI provides actionable error messages and recovery options while maintaining a consistent financial design system.'},
        {title:'Responsive Design',content:'Designed to function effectively across multiple mobile devices and banking interfaces.'},
        {title:'Final Design',content:'The redesigned error experience transforms a frustrating failure point into a guided recovery journey.'},
        {title:'Key Outcomes',content:'\u2022 Reduced user anxiety\n\u2022 Improved transaction transparency\n\u2022 Better recovery success rate\n\u2022 Increased user trust\n\u2022 Stronger financial experience'}
      ]
    },
    {
      id:'04', color:'p4-bg',
      title:'Silent Drop-Off \u2013 Reducing Commuter Anxiety Through UX',
      tags:['Mobility','UX Strategy','Concept Design'],
      description:'A concept transportation experience designed to reduce commuter anxiety during ride journeys. The solution introduces subtle communication tools, real-time safety indicators, and a distraction-free interface.',
      highlights:['Transportation UX','Safety Design','Calm Interface','Human-Centered Mobility','Anxiety Reduction'],
      sections:[
        {title:'Brand Background',content:'Silent Drop-Off is a conceptual transportation experience designed to address emotional discomfort and safety concerns that commuters may experience during ride journeys.'},
        {title:'Problem Statement',content:'Many users experience anxiety when traveling alone, especially during unfamiliar routes or late-night trips. Existing transportation solutions often prioritize functionality while overlooking emotional comfort and perceived safety.\n\nKey Pain Points:\n\u2022 Travel anxiety\n\u2022 Lack of safety visibility\n\u2022 Uncomfortable interactions\n\u2022 Limited communication options'},
        {title:'Audience Analysis',content:'Primary Users:\n\u2022 Solo travelers\n\u2022 Female commuters\n\u2022 Students\n\u2022 Night-shift workers\n\nUser Needs:\n\u2022 Safety reassurance\n\u2022 Journey transparency\n\u2022 Reduced social pressure\n\u2022 Emotional comfort'},
        {title:'Visual Exploration',content:'The visual language was designed around calmness, trust, and reassurance using soft colors, minimal layouts, and non-intrusive interactions.\n\nDesign Principles:\n\u2022 Calm UX\n\u2022 Safety-first approach\n\u2022 Minimal cognitive load\n\u2022 Comfort-focused interactions'},
        {title:'User Journey Map',content:'Stages:\n\u2022 Book Ride\n\u2022 Driver Assignment\n\u2022 Begin Journey\n\u2022 Monitor Progress\n\u2022 Reach Destination\n\u2022 Complete Ride\n\nOpportunities:\n\u2022 Improve perceived safety\n\u2022 Increase control\n\u2022 Reduce uncertainty'},
        {title:'Wireframe',content:'Wireframes focused on integrating safety indicators, silent communication tools, and journey monitoring features.'},
        {title:'UI Design',content:'The interface prioritizes calm interactions through simplified navigation, reassuring feedback, and accessible safety features.'},
        {title:'Responsive Design',content:'The concept was designed for seamless mobile usage during active transportation journeys.'},
        {title:'Final Design',content:'The final solution provides users with a calmer and safer commuting experience while minimizing unnecessary interaction.'},
        {title:'Key Outcomes',content:'\u2022 Reduced commuter anxiety\n\u2022 Improved sense of safety\n\u2022 Enhanced user confidence\n\u2022 Better journey transparency\n\u2022 More comfortable travel experience'}
      ]
    }
  ],
  testimonials: [
    'Elsa consistently demonstrates strong problem-solving skills and thoughtful design decisions.',
    'Her ability to transform research insights into intuitive user experiences is impressive.',
    'She combines analytical thinking with strong visual execution.'
  ],
  contact: {
    heading:    "Let's Build Something Meaningful Together",
    subheadline:'Open to Product Design, UI/UX Design, and creative collaboration opportunities.',
    email:      'elsaaz.co@gmail.com'
  },
  footer: {
    name:'Elsa Diaz Yamila',
    role:'Product Designer',
    copyright:'\u00a9 2026 Elsa Diaz Yamila. All rights reserved.'
  },
  images: {
    portrait:'/static/images/Elsa_portfolio-2.png',
    'project-01':'/static/images/project-01-cover.png',
    'project-02':'/static/images/project-02-cover.png',
    'project-03':'/static/images/project-03-cover.png',
    'project-04':'/static/images/project-04-cover.png'
  }
};

/* ─── Helpers ────────────────────────────────────────────── */
function loadContent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT);
    const saved = JSON.parse(raw);
    const merged = structuredClone(DEFAULT);
    merged.images = { ...DEFAULT.images, ...(saved.images || {}) };
    if (saved.nav)    Object.assign(merged.nav, saved.nav);
    if (saved.hero)   Object.assign(merged.hero, saved.hero);
    if (saved.about)  Object.assign(merged.about, saved.about);
    if (saved.contact) Object.assign(merged.contact, saved.contact);
    if (saved.footer) Object.assign(merged.footer, saved.footer);
    if (Array.isArray(saved.skills))       merged.skills       = saved.skills;
    if (Array.isArray(saved.testimonials)) merged.testimonials = saved.testimonials;
    if (Array.isArray(saved.projects)) {
      merged.projects = saved.projects.map((p, i) => {
        const def = DEFAULT.projects[i] || {};
        const secs = Array.isArray(p.sections) ? p.sections.map((s) =>
          typeof s === 'string' ? { title: s, content: '' } : s
        ) : def.sections || [];
        return { ...def, ...p, sections: secs };
      });
    }
    return merged;
  } catch { return structuredClone(DEFAULT); }
}

function loadImages() {
  try {
    const saved = JSON.parse(localStorage.getItem(IMAGES_KEY) || '{}');
    return { ...DEFAULT.images, ...saved };
  } catch { return { ...DEFAULT.images }; }
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function setHref(id, value) {
  const el = document.getElementById(id);
  if (el) el.href = value;
}

/* ─── Populate static text ────────────────────────────────── */
function populateContent(c, imgs) {
  setText('nav-logo',          c.nav.logo);
  setText('hero-badge',        c.hero.badge);
  setText('hero-name',         c.hero.name);
  setText('hero-headline',     c.hero.headline);
  setText('hero-subheadline',  c.hero.subheadline);
  setText('about-heading',     c.about.heading);
  setText('about-bio',         c.about.bio);

  // Stats
  c.about.stats.forEach((s, i) => {
    setText('stat-val-' + i,   s.value);
    setText('stat-lbl-' + i,   s.label);
  });

  // Contact
  setText('contact-heading',     c.contact.heading);
  setText('contact-subheadline', c.contact.subheadline);
  const emailEl = document.getElementById('contact-email');
  if (emailEl) { emailEl.textContent = c.contact.email; emailEl.href = 'mailto:' + c.contact.email; }

  // Footer
  setText('footer-name',      c.footer.name);
  setText('footer-role',      c.footer.role);
  setText('footer-copyright', c.footer.copyright);

  // Portrait
  const portrait = document.getElementById('hero-portrait');
  if (portrait) {
    const src = imgs['portrait'] || 'images/Elsa_portfolio-2.png';
    if (src) { portrait.innerHTML = `<img src="${src}" alt="Elsa Diaz Yamila">`; }
  }

  // Render dynamic sections
  renderSkills(c.skills);
  renderProjects(c.projects, imgs);
  renderModals(c.projects, imgs);
  initTestimonials(c.testimonials);
}

/* ─── Skills ─────────────────────────────────────────────── */
function renderSkills(skills) {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;
  grid.innerHTML = skills.map((g, i) => `
    <div class="skill-card reveal" style="transition-delay:${i * 80}ms">
      <div class="skill-category">${esc(g.category)}</div>
      <div class="skill-tags">${g.items.map(it => `<span class="skill-tag">${esc(it)}</span>`).join('')}</div>
    </div>
  `).join('');
  observeReveal();
}

/* ─── Projects ───────────────────────────────────────────── */
function renderProjects(projects, imgs) {
  const list = document.getElementById('projects-list');
  if (!list) return;
  list.innerHTML = projects.map((p, i) => {
    const even = i % 2 === 0;
    const imgSrc = imgs[`project-${p.id}`] || imgs[`project-${p.id}-cover`];
    const imgHTML = imgSrc
      ? `<img src="${imgSrc}" alt="${esc(p.title)}">`
      : `<div class="project-img-placeholder ${p.color}"></div>`;
    return `
      <div class="project-row reveal ${even ? '' : 'reverse'}">
        <div class="project-img">${imgHTML}</div>
        <div class="project-info">
          <div style="display:flex;align-items:center;gap:1rem;margin-bottom:.75rem">
            <span class="project-num">${p.id}</span>
            <div class="project-tags">${p.tags.map(t => `<span class="project-tag">${esc(t)}</span>`).join('')}</div>
          </div>
          <h3 class="project-title">${esc(p.title)}</h3>
          <p class="project-desc">${esc(p.description)}</p>
          <ul class="project-highlights">${p.highlights.map(h => `<li>${esc(h)}</li>`).join('')}</ul>
          <button class="btn-case" data-modal="modal-${p.id}">View Case Study <span>\u2192</span></button>
        </div>
      </div>`;
  }).join('');

  list.querySelectorAll('.btn-case').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.modal));
  });
  observeReveal();
}

/* ─── Modals ─────────────────────────────────────────────── */
function renderModals(projects, imgs) {
  const container = document.getElementById('modals-container');
  if (!container) return;
  container.innerHTML = projects.map(p => {
    const coverSrc = imgs[`project-${p.id}-cover`] || imgs[`project-${p.id}`];
    const coverHTML = coverSrc
      ? `<img src="${coverSrc}" alt="cover">`
      : `<div style="width:100%;height:100%;background:linear-gradient(135deg,var(--c1),var(--c2),var(--c3))"></div>`;

    const sectionsHTML = p.sections.map((s, si) => {
      const sImgSrc = imgs[`project-${p.id}-section-${si}`];
      return `
        <div class="modal-section-item">
          <div class="modal-section-header">
            <span class="modal-section-num">${String(si + 1).padStart(2, '0')}</span>
            <h3 class="modal-section-title">${esc(s.title)}</h3>
          </div>
          ${s.content
            ? `<div class="modal-section-content">${esc(s.content)}</div>`
            : `<div class="modal-section-placeholder">Content coming soon</div>`}
          ${sImgSrc ? `<div class="modal-section-img"><img src="${sImgSrc}" alt="${esc(s.title)}"></div>` : ''}
        </div>`;
    }).join('');

    return `
      <div class="modal-overlay" id="modal-${p.id}" role="dialog" aria-modal="true">
        <div class="modal-box">
          <div class="modal-cover">${coverHTML}
            <button class="modal-close" aria-label="Close" onclick="closeModal('modal-${p.id}')">\u2715</button>
          </div>
          <div class="modal-body">
            <div class="modal-tags">${p.tags.map(t => `<span class="modal-tag">${esc(t)}</span>`).join('')}</div>
            <h2 class="modal-title">${esc(p.title)}</h2>
            <p class="modal-desc">${esc(p.description)}</p>
            <div class="modal-highlights">
              <h4>Project Highlights</h4>
              <ul>${p.highlights.map(h => `<li>${esc(h)}</li>`).join('')}</ul>
            </div>
            <div class="modal-sections">${sectionsHTML}</div>
            <div class="modal-footer">
              <button class="btn-modal-close" onclick="closeModal('modal-${p.id}')">Close Case Study</button>
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
}

function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('open');
  document.body.style.overflow = 'hidden';
  el.addEventListener('click', e => { if (e.target === el) closeModal(id); }, { once: true });
}

window.closeModal = function(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('open');
  document.body.style.overflow = '';
};

/* ─── Testimonials ────────────────────────────────────────── */
function initTestimonials(testimonials) {
  const textEl  = document.getElementById('testimonial-text');
  const dotsEl  = document.getElementById('testi-dots');
  if (!textEl || !dotsEl) return;

  let current = 0;
  let timer;

  function render() {
    textEl.innerHTML = `<p class="show">${esc(testimonials[current])}</p>`;
    dotsEl.innerHTML = testimonials.map((_, i) =>
      `<button class="testi-dot ${i === current ? 'active' : ''}" data-i="${i}" aria-label="Testimonial ${i+1}"></button>`
    ).join('');
    dotsEl.querySelectorAll('.testi-dot').forEach(btn => {
      btn.addEventListener('click', () => { current = +btn.dataset.i; render(); resetTimer(); });
    });
  }

  function next() { current = (current + 1) % testimonials.length; render(); }
  function resetTimer() { clearInterval(timer); timer = setInterval(next, 4500); }
  render();
  resetTimer();
}

/* ─── Scroll-reveal ──────────────────────────────────────── */
function observeReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => { if (!el.classList.contains('visible')) io.observe(el); });
}

/* ─── Stats counter ───────────────────────────────────────── */
function initCounters() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target;
      const val = el.textContent.trim();
      const num = parseInt(val);
      if (isNaN(num)) return;
      const suffix = val.replace(String(num), '');
      let start = 0;
      const step = Math.ceil(num / 30);
      const iv = setInterval(() => {
        start = Math.min(start + step, num);
        el.textContent = start + suffix;
        if (start >= num) clearInterval(iv);
      }, 40);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-value').forEach(el => io.observe(el));
}

/* ─── Process line ───────────────────────────────────────── */
function initProcessLine() {
  const fill = document.getElementById('process-line-fill');
  if (!fill) return;
  const io = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { fill.style.width = '100%'; io.disconnect(); }
  }, { threshold: 0.3 });
  const section = document.getElementById('process');
  if (section) io.observe(section);
}

/* ─── Nav scroll ─────────────────────────────────────────── */
function initNav() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

/* ─── Mobile menu ────────────────────────────────────────── */
function initMobileMenu() {
  const btn = document.getElementById('menu-btn');
  const menu = document.getElementById('mobile-nav');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => menu.classList.toggle('open'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
}

/* ─── Contact form ───────────────────────────────────────── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let valid = true;
    ['name','email','message'].forEach(field => {
      const input = document.getElementById('f-' + field);
      const err   = document.getElementById('e-' + field);
      if (!input || !err) return;
      let msg = '';
      if (!input.value.trim()) { msg = 'This field is required.'; }
      else if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) { msg = 'Please enter a valid email.'; }
      else if (field === 'name'    && input.value.trim().length < 2)  { msg = 'Name must be at least 2 characters.'; }
      else if (field === 'message' && input.value.trim().length < 10) { msg = 'Message must be at least 10 characters.'; }
      if (msg) { err.textContent = msg; err.classList.add('show'); valid = false; }
      else     { err.classList.remove('show'); }
    });
    if (!valid) return;
    const btn = form.querySelector('.btn-send');
    btn.disabled = true; btn.textContent = 'Sending\u2026';
    await new Promise(r => setTimeout(r, 1000));
    form.reset();
    btn.disabled = false; btn.textContent = 'Send Message';
    const ok = document.getElementById('form-success');
    if (ok) { ok.classList.add('show'); setTimeout(() => ok.classList.remove('show'), 5000); }
  });
}

/* ─── Back to top ────────────────────────────────────────── */
function initBackTop() {
  const btn = document.getElementById('back-top');
  if (btn) btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ─── Keyboard: close modal on Escape ────────────────────── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => closeModal(m.id));
  }
});

/* ─── HTML escaping ──────────────────────────────────────── */
function esc(str) {
  return String(str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

/* ─── Init ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const content = loadContent();
  const images  = loadImages();
  populateContent(content, images);
  observeReveal();
  initCounters();
  initProcessLine();
  initNav();
  initMobileMenu();
  initContactForm();
  initBackTop();
});
