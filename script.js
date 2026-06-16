// ===== Navbar scroll effect =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Hamburger menu =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  hamburger.classList.toggle('active');
});
// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ===== Typing effect =====
const titles = ['مصمم UI/UX', 'مصمم جرافيك', 'مطوّر واجهات تفاعلية', 'مبتكر تجارب رقمية'];
let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typed-title');

function type() {
  const current = titles[titleIndex];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  if (!isDeleting && charIndex === current.length) {
    setTimeout(() => { isDeleting = true; }, 1800);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    titleIndex = (titleIndex + 1) % titles.length;
  }

  setTimeout(type, isDeleting ? 60 : 100);
}
type();

// ===== Scroll animations =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(
  '.skill-card, .project-card, .timeline-card, .about-grid, .contact-grid, .section-header'
).forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// ===== Skill bars animation =====
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skills-grid').forEach(grid => {
  skillObserver.observe(grid);
});

// ===== Project filter =====
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = '';
        card.style.animation = 'fadeIn 0.4s ease';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ===== EmailJS Setup =====
// استبدل القيم أدناه ببيانات حسابك على EmailJS
const EMAILJS_SERVICE_ID  = 'service_ts8lue9';
const EMAILJS_TEMPLATE_ID = 'template_lxim1j4';
const EMAILJS_PUBLIC_KEY  = 'Bg_pCDh0a8GHIBef_';

emailjs.init(EMAILJS_PUBLIC_KEY);

// ===== Contact form =====
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = contactForm.querySelector('button[type="submit"]');
  const original = btn.innerHTML;

  // حالة الإرسال
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
  btn.disabled = true;

  const fields = contactForm.querySelectorAll('input, textarea');
  const templateParams = {
    from_name:  fields[0].value,
    from_email: fields[1].value,
    subject:    fields[2].value,
    message:    fields[3].value,
  };

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
    .then(() => {
      btn.innerHTML = '<i class="fas fa-check"></i> تم الإرسال بنجاح';
      btn.style.background = 'linear-gradient(135deg, #43E97B, #38F9D7)';
      contactForm.reset();
      setTimeout(() => {
        btn.innerHTML = original;
        btn.style.background = '';
        btn.disabled = false;
      }, 3500);
    })
    .catch((err) => {
      console.error('EmailJS error:', err);
      btn.innerHTML = '<i class="fas fa-times"></i> حدث خطأ، حاول مجدداً';
      btn.style.background = 'linear-gradient(135deg, #ff6584, #ff4757)';
      setTimeout(() => {
        btn.innerHTML = original;
        btn.style.background = '';
        btn.disabled = false;
      }, 3500);
    });
});

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Active nav link on scroll =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === '#' + current) {
      a.style.color = 'var(--primary)';
    }
  });
});

// ===== Smooth reveal for hero on load =====
window.addEventListener('load', () => {
  document.querySelector('.hero-content').style.animation = 'none';
  const heroElements = document.querySelectorAll('.greeting, .hero-name, .hero-title-wrapper, .hero-desc, .hero-btns, .hero-social, .hero-avatar');
  heroElements.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`;
    requestAnimationFrame(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  });
});

// ===== Lightbox =====
function openLightbox(src, caption) {
  const lb      = document.getElementById('lightbox');
  const img     = document.getElementById('lightbox-img');
  const cap     = document.getElementById('lightbox-caption');
  const dlBtn   = document.getElementById('lightbox-download');

  img.src        = src;
  img.alt        = caption;
  cap.textContent = caption;
  dlBtn.href     = src;
  dlBtn.download = src;

  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  lb.classList.remove('active');
  document.body.style.overflow = '';
}

// Close lightbox with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// Keyboard support for clickable cards
document.querySelectorAll('.project-card--clickable').forEach(card => {
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.click();
    }
  });
});
