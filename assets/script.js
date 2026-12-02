const projects = {
  lakbaylokal: {
    title: 'LakbayLokal',
    badge: 'Web App',
    badgeClass: 'web-design',
    desc: 'LakbayLokal is a Philippine travel booking platform that allows users to discover local destinations, book hotels, and create personalized travel itineraries — all in one place. Built as a capstone project using PHP and MySQL.',
    features: [
      'Browse and search Philippine travel destinations',
      'Hotel booking with availability and pricing',
      'Personalized itinerary builder per destination',
      'User authentication (register, login, sessions)',
      'Admin dashboard for managing destinations and bookings',
    ],
    images: ['assets/img/lakbaylokal/lakbaylokal.png', 'assets/img/lakbaylokal/destinations.png', 'assets/img/lakbaylokal/hotels.png', 'assets/img/lakbaylokal/hotel-view.png'],
    placeholderLabels: ['Home Page', 'Destinations', 'Hotel View', 'Itinerary', 'Booking'],
    placeholderIcon: 'fa-map-location-dot',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Bootstrap 5'],
    github: 'https://github.com/lakbaylokal/LakbayLokal',
    demo: null,
  },
  tagpo: {
    title: 'Tagpo',
    badge: 'Web App',
    badgeClass: 'web-design',
    desc: 'Tagpo is an event venue booking system that lets users browse and reserve venues for specific events. It features an intuitive booking flow with add-ons, event type filtering, and an admin management panel.',
    features: [
      'Venue listing with filters by event type',
      'Add-on selection during booking (catering, equipment, etc.)',
      'Cart and booking management per user',
      'Payment recording and booking history',
      'Review and ratings system for venues',
    ],
    images: ['assets/img/tagpo/tagpo.png', 'assets/img/tagpo/venues.png', 'assets/img/tagpo/venue-detail.png', 'assets/img/tagpo/cart.png', 'assets/img/tagpo/booking-summary.png'],
    placeholderLabels: ['Landing Page', 'Venue List', 'Venue Detail', 'Book a Venue', 'Booking Summary'],
    placeholderIcon: 'fa-calendar-check',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Bootstrap 5'],
    github: 'https://github.com/NWJSZ/Tagpo',
    demo: null,
  },
  yawnzzn: {
    title: 'Yawnzzn',
    badge: 'Web + Python',
    badgeClass: 'python',
    desc: 'Yawnzzn is a fashion-themed e-commerce website built with Python and SQLite3. It features a product catalog, cart system, and responsive design — combining aesthetic design with functional backend development.',
    features: [
      'Fashion product catalog with categories',
      'Shopping cart and checkout flow',
      'SQLite3 database for product and order management',
      'Responsive desktop and mobile layout',
      'User account and order history',
    ],
    images: ['assets/img/yawnzzn/yawnzzn.png', 'assets/img/yawnzzn/spotlight.png', 'assets/img/yawnzzn/products.png', 'assets/img/yawnzzn/product-detail.png'],
    placeholderLabels: ['Home', 'Shop', 'Product Page', 'Cart', 'Checkout'],
    placeholderIcon: 'fa-shirt',
    tags: ['HTML', 'CSS', 'Python', 'SQLite3', 'Flask'],
    github: 'https://github.com/jenmaeilao/yawnzzn',
    demo: null,
  },
  project01: {
    title: 'Project 01 – Bento Layout',
    badge: 'HTML & CSS',
    badgeClass: 'web-design',
    desc: 'A class activity where I recreated a bento-style layout — a clean grid of different-sized boxes — using only HTML and CSS. It was my practice in CSS Grid, spacing, and keeping a layout balanced and responsive.',
    features: [
      'Bento-style grid built with CSS Grid',
      'Boxes of different sizes arranged into one balanced layout',
      'Consistent spacing, colors, and rounded corners',
      'Responsive layout that adjusts on smaller screens',
    ],
    images: ['assets/img/project-01.jpg'],
    placeholderLabels: ['Bento Layout'],
    placeholderIcon: 'fa-laptop-code',
    tags: ['HTML', 'CSS'],
    github: 'https://github.com/jenmaeilao/web-development',
    demo: 'https://jenmaeilao.github.io/web-development/activity-01-bento',
  },
  project02: {
    title: 'Project 02 – JSON',
    badge: 'HTML, CSS & JS',
    badgeClass: 'web-design',
    desc: 'A class activity about working with JSON data. The page reads data from a JSON structure with JavaScript and displays it dynamically on the page, styled with HTML and CSS.',
    features: [
      'Data stored in a JSON structure',
      'JavaScript reads the data and renders it on the page',
      'Content generated dynamically instead of hard-coded in HTML',
      'Styled and organized with CSS',
    ],
    images: ['assets/img/project-02.jpg'],
    placeholderLabels: ['JSON Activity'],
    placeholderIcon: 'fa-laptop-code',
    tags: ['HTML', 'CSS', 'JavaScript', 'JSON'],
    github: 'https://github.com/jenmaeilao/web-development',
    demo: 'https://jenmaeilao.github.io/web-development/activity-02-json',
  },
  project03: {
    title: 'Project 03 – API Integration',
    badge: 'HTML, CSS & JS',
    badgeClass: 'web-design',
    desc: 'A midterm project about integrating with a REST API. The page fetches data from an external API NASA and displays it dynamically on the page, styled with HTML and CSS.',
    features: [
      'Data fetched from a REST API',
      'JavaScript processes the API response and renders it on the page',
      'Content generated dynamically instead of hard-coded in HTML',
      'Styled and organized with CSS',
    ],
    images: ['assets/img/midterms.png'],
    placeholderLabels: ['API Integration'],
    placeholderIcon: 'fa-laptop-code',
    tags: ['HTML', 'CSS', 'JavaScript', 'API'],
    github: 'https://github.com/jenmaeilao/web-development',
    demo: 'https://jenmaeilao.github.io/web-development/midterm-api',
  },
};

// Modal Logic
let currentSlide = 0;
let totalSlides = 0;

function openModal(id) {
  const p = projects[id];
  if (!p) return;

  // Badge
  const badge = document.getElementById('modalBadge');
  badge.textContent = p.badge;
  badge.className = `modal-project-badge ${p.badgeClass}`;

  // Title + desc
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalDesc').textContent = p.desc;

  // Features
  const featList = document.getElementById('modalFeatures');
  featList.innerHTML = p.features.map(f => `<li>${f}</li>`).join('');

  // Tags
  document.getElementById('modalTags').innerHTML =
    p.tags.map(t => `<span class="tag">${t}</span>`).join('');

  // Links
  let linksHTML = '';
  if (p.github) linksHTML += `<a href="${p.github}" target="_blank" class="modal-link github"><i class="fa-brands fa-github"></i> GitHub</a>`;
  if (p.demo) linksHTML += `<a href="${p.demo}" target="_blank" class="modal-link demo"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>`;
  if (!p.github && !p.demo) linksHTML = `<span style="font-size:12px;color:var(--light-text);">Links coming soon!</span>`;
  document.getElementById('modalLinks').innerHTML = linksHTML;

// Gallery slides / Live Preview
  const gallery = document.getElementById('modalGallery');
  gallery.querySelectorAll('.gallery-slide').forEach(s => s.remove());

  const prevBtn = gallery.querySelector('.gallery-prev');
  const nextBtn = gallery.querySelector('.gallery-next');
  const dots = document.getElementById('galleryDots');

  if (p.demo) {
    // Live scrollable website preview via iframe
    totalSlides = 1;
    currentSlide = 0;

    const slide = document.createElement('div');
    slide.className = 'gallery-slide active is-live-preview';
    slide.innerHTML = `
      <iframe
        src="${p.demo}"
        title="${p.title} Live Preview"
        loading="lazy"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups">
      </iframe>
    `;
    gallery.insertBefore(slide, prevBtn);

    prevBtn.style.display = 'none';
    nextBtn.style.display = 'none';
    dots.style.display = 'none';
    dots.innerHTML = '';
  } else {
    // Default image slideshow for projects without live demo
    totalSlides = p.images.length;
    p.images.forEach((src, i) => {
      const slide = document.createElement('div');
      slide.className = `gallery-slide${i === 0 ? ' active' : ''}`;

      if (src) {
        slide.innerHTML = `<img src="${src}" alt="${p.title} screenshot ${i + 1}">`;
        slide.querySelector('img').onerror = () => {
          slide.innerHTML = `
            <div class="gallery-placeholder">
              <i class="fa-solid ${p.placeholderIcon}"></i>
              <div class="slide-num">0${i + 1}</div>
              <p>${p.placeholderLabels[i] || 'Screenshot ' + (i + 1)}</p>
            </div>`;
        };
      } else {
        slide.innerHTML = `
          <div class="gallery-placeholder">
            <i class="fa-solid ${p.placeholderIcon}"></i>
            <div class="slide-num">0${i + 1}</div>
            <p>${p.placeholderLabels[i] || 'Screenshot ' + (i + 1)}</p>
          </div>`;
      }
      gallery.insertBefore(slide, prevBtn);
    });

    dots.innerHTML = p.images.map((_, i) =>
      `<button class="gallery-dot${i === 0 ? ' active' : ''}" onclick="goToSlide(${i})"></button>`
    ).join('');

    currentSlide = 0;

    const single = totalSlides <= 1;
    prevBtn.style.display = single ? 'none' : '';
    nextBtn.style.display = single ? 'none' : '';
    dots.style.display = single ? 'none' : '';
  }

  // Show modal
  document.getElementById('projectModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('projectModal').classList.remove('open');
  document.body.style.overflow = '';
  document.querySelectorAll('#modalGallery .gallery-slide').forEach(s => s.remove());
}

function handleOverlayClick(e) {
  if (e.target === document.getElementById('projectModal')) closeModal();
}

function slideGallery(dir) {
  goToSlide((currentSlide + dir + totalSlides) % totalSlides);
}

function goToSlide(n) {
  const slides = document.querySelectorAll('.gallery-slide');
  const dots = document.querySelectorAll('.gallery-dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = n;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

// Close on ESC
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Active link + breadcrumb on scroll
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');
const breadcrumb = document.getElementById('nav-breadcrumb');
const navbar = document.getElementById('navbar');

const sectionMeta = {
  home:      { num: '01', label: 'HOME' },
  about:     { num: '02', label: 'ABOUT' },
  portfolio: { num: '03', label: 'PORTFOLIO' },
  works:     { num: '04', label: 'WORKS' },
  contact:   { num: '05', label: 'CONTACT' },
};

function updateNav() {
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    const top = sec.offsetTop, height = sec.offsetHeight, id = sec.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[data-section="${id}"]`);
      if (active) active.classList.add('active');
      const meta = sectionMeta[id];
      if (meta) breadcrumb.textContent = `${meta.num}. ${meta.label}`;
    }
  });
  navbar.classList.toggle('scrolled', window.scrollY > 10);
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

navLinks.forEach(link => {
  if (!link.dataset.section) return;

  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Scroll Reveal
const revealEls = document.querySelectorAll(
  '.skill-card, .work-card, .ach-card, .edu-item, .project-item, .info-card, .about-body p'
);
revealEls.forEach(el => el.classList.add('reveal'));
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

(() => {
  const cards = document.querySelectorAll('#works .wk-card:not(.is-empty)');
  if (!cards.length) return;

  const QR_API = 'https://api.qrserver.com/v1/create-qr-code/';

  function generateQRCode(projectURL) {
    if (!projectURL || !projectURL.trim()) return null;
    try {
      const url = new URL(projectURL, document.baseURI);
      if (!['https:', 'http:'].includes(url.protocol)) return null;
      return `${QR_API}?data=${encodeURIComponent(url.href)}&size=300x300&color=ffffff&bgcolor=963f55&format=png&qzone=4`;
    } catch {
      return null;
    }
  }

  const bubble = document.createElement('div');
  bubble.className = 'project-qr-bubble';
  bubble.id = 'project-qr-bubble';
  bubble.hidden = true;
  bubble.setAttribute('role', 'region');
  bubble.innerHTML = `
    <div class="project-qr-image"></div>
    <p class="project-qr-status" role="status" aria-live="polite"></p>
    <span class="project-qr-label">SCAN TO OPEN</span>
  `;
  document.body.append(bubble);

  const imageContainer = bubble.querySelector('.project-qr-image');
  const status = bubble.querySelector('.project-qr-status');
  const images = new Map();
  let trigger = null;
  let pinned = false;
  let hideTimer;
  let exitTimer;

  function hideBubble() {
    clearTimeout(hideTimer);
    clearTimeout(exitTimer);
    trigger?.setAttribute('aria-expanded', 'false');
    bubble.classList.remove('is-visible');
    bubble.setAttribute('aria-hidden', 'true');
    exitTimer = window.setTimeout(() => {
      bubble.hidden = true;
    }, 200);
    trigger = null;
    pinned = false;
  }

  function positionBubble() {
    if (!trigger || bubble.hidden) return;
    const anchor = trigger.getBoundingClientRect();
    const gap = 8;
    const width = bubble.offsetWidth || 220;
    const height = bubble.offsetHeight || 240;
    const left = Math.max(8, Math.min(anchor.right - width, window.innerWidth - width - 8));
    const top = Math.max(8, anchor.top - height - gap);
    bubble.style.left = `${left}px`;
    bubble.style.top = `${top}px`;
  }

  function scheduleHide(event) {
    if (event.pointerType === 'touch' || pinned) return;
    clearTimeout(hideTimer);
    hideTimer = window.setTimeout(hideBubble, 180);
  }

  function getQRCodeImage(source, name) {
    if (images.has(source)) return images.get(source);
    const image = new Image(180, 180);
    image.alt = `QR code to open ${name}`;
    image.hidden = true;
    image.addEventListener('load', () => {
      image.hidden = false;
      if (imageContainer.contains(image)) {
        status.textContent = name;
        positionBubble();
      }
    });
    image.addEventListener('error', () => {
      images.delete(source);
      if (imageContainer.contains(image)) {
        status.textContent = 'QR unavailable. Try again.';
        positionBubble();
      }
    });
    images.set(source, image);
    image.src = source;
    return image;
  }

  function showBubble(card, button, name) {
    clearTimeout(hideTimer);
    if (trigger === button && !bubble.hidden) return;
    hideBubble();
    clearTimeout(exitTimer);
    trigger = button;
    button.setAttribute('aria-expanded', 'true');
    bubble.setAttribute('aria-label', `QR code for ${name}`);
    imageContainer.replaceChildren();
    bubble.hidden = false;
    bubble.removeAttribute('aria-hidden');

    const projectURL =
      card.querySelector('.wk-actions a.wk-demo')?.getAttribute('href') ||
      card.querySelector('.wk-actions a[href]')?.getAttribute('href');

    const source = generateQRCode(projectURL);
    status.textContent = source ? 'Loading QR code…' : 'Project URL unavailable.';

    if (source) {
      const image = getQRCodeImage(source, name);
      imageContainer.append(image);
      if (image.complete && image.naturalWidth) {
        image.hidden = false;
        status.textContent = name;
      }
    }

    positionBubble();
    void bubble.offsetHeight;
    bubble.classList.add('is-visible');
  }

  bubble.addEventListener('pointerenter', () => clearTimeout(hideTimer));
  bubble.addEventListener('pointerleave', scheduleHide);
  document.addEventListener('pointerdown', (event) => {
    if (!bubble.contains(event.target) && !trigger?.contains(event.target)) {
      hideBubble();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') hideBubble();
  });
  window.addEventListener('scroll', hideBubble, { passive: true });
  window.addEventListener('resize', hideBubble);

  cards.forEach((card) => {
    const actions = card.querySelector('.wk-actions');
    if (!actions) return;

    const name = card.querySelector('.wk-title')?.textContent.trim() || 'Project';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'wk-qr-btn';
    button.setAttribute('aria-label', `Show QR code for ${name}`);
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', bubble.id);
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><path d="M15 15h3v3h3v3h-6v-3M21 12v3M12 3v3M3 12h3M12 12h3M12 18v3"/></svg>';
    actions.append(button);

    button.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'touch') showBubble(card, button, name);
    });
    button.addEventListener('pointerleave', scheduleHide);
    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (trigger === button && pinned) {
        hideBubble();
      } else {
        showBubble(card, button, name);
        pinned = true;
      }
    });
  });
})();