/**
 * ============================================================
 * FAJAR YOGA BORNEO — Landing Page JavaScript
 * Fitur: Navbar scroll, Hamburger menu, Scroll animations,
 *        Form validation, Back-to-top, Stagger reveal
 * ============================================================
 */

/* ============================================================
   1. NAVBAR — Scrolled state + active link
   ============================================================ */
const navbar    = document.getElementById('navbar');
const navLinks  = document.querySelectorAll('.nav-link');
const sections  = document.querySelectorAll('section[id]');

/**
 * Tambah/hapus class 'scrolled' saat user scroll
 */
function handleNavbarScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

/**
 * Tandai nav link aktif sesuai section yang terlihat
 */
function updateActiveNavLink() {
  let currentSection = '';

  sections.forEach(section => {
    const sectionTop    = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', () => {
  handleNavbarScroll();
  updateActiveNavLink();
});

// Jalankan sekali saat load
handleNavbarScroll();

/* ============================================================
   2. HAMBURGER MENU (Mobile)
   ============================================================ */
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

/**
 * Toggle menu hamburger
 */
function toggleMenu() {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
  // Cegah scroll body saat menu terbuka
  document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
}

hamburger.addEventListener('click', toggleMenu);

// Tutup menu saat nav link diklik
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Tutup menu saat klik di luar
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target) && navMenu.classList.contains('open')) {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* ============================================================
   3. SCROLL REVEAL ANIMATION (IntersectionObserver)
   ============================================================ */
const revealElements = document.querySelectorAll('.reveal');

/**
 * Observer untuk animasi elemen saat masuk viewport
 */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Tambahkan sedikit delay berdasarkan posisi sibling
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
        const siblingIndex = siblings.indexOf(entry.target);
        const delay = siblingIndex * 80; // 80ms stagger

        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);

        // Hentikan observasi setelah muncul (animasi hanya sekali)
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,    // Muncul saat 12% elemen terlihat
    rootMargin: '0px 0px -40px 0px'  // Trigger sedikit sebelum tepian
  }
);

revealElements.forEach(el => revealObserver.observe(el));

/* ============================================================
   4. BACK TO TOP BUTTON
   ============================================================ */
const backToTopBtn = document.getElementById('backToTop');

/**
 * Tombol back-to-top: tampil saat scroll > 500px
 */
function handleBackToTop() {
  if (window.scrollY > 500) {
    backToTopBtn.style.opacity = '1';
    backToTopBtn.style.pointerEvents = 'auto';
  } else {
    backToTopBtn.style.opacity = '0';
    backToTopBtn.style.pointerEvents = 'none';
  }
}

// Set opacity awal ke 0
backToTopBtn.style.opacity = '0';
backToTopBtn.style.pointerEvents = 'none';
backToTopBtn.style.transition = 'opacity 0.3s ease';

window.addEventListener('scroll', handleBackToTop);

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================================
   5. FORM VALIDATION & SUBMISSION
   ============================================================ */
const contactForm   = document.getElementById('contactForm');
const nameInput     = document.getElementById('name');
const emailInput    = document.getElementById('email');
const messageInput  = document.getElementById('message');
const formSuccess   = document.getElementById('formSuccess');

// Error elements
const nameError     = document.getElementById('nameError');
const emailError    = document.getElementById('emailError');
const messageError  = document.getElementById('messageError');

/**
 * Validasi format email menggunakan regex
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Tampilkan error pada field tertentu
 * @param {HTMLElement} input    - Element input/textarea
 * @param {HTMLElement} errorEl  - Element span error
 * @param {string} message       - Pesan error
 */
function showError(input, errorEl, message) {
  input.classList.add('error');
  errorEl.textContent = message;
}

/**
 * Hapus error dari field tertentu
 * @param {HTMLElement} input    - Element input/textarea
 * @param {HTMLElement} errorEl  - Element span error
 */
function clearError(input, errorEl) {
  input.classList.remove('error');
  errorEl.textContent = '';
}

/**
 * Validasi seluruh form, kembalikan true jika valid
 * @returns {boolean}
 */
function validateForm() {
  let isValid = true;

  // Validasi Nama
  if (nameInput.value.trim().length < 2) {
    showError(nameInput, nameError, 'Nama harus minimal 2 karakter.');
    isValid = false;
  } else {
    clearError(nameInput, nameError);
  }

  // Validasi Email
  if (!emailInput.value.trim()) {
    showError(emailInput, emailError, 'Email tidak boleh kosong.');
    isValid = false;
  } else if (!isValidEmail(emailInput.value.trim())) {
    showError(emailInput, emailError, 'Format email tidak valid.');
    isValid = false;
  } else {
    clearError(emailInput, emailError);
  }

  // Validasi Pesan
  if (messageInput.value.trim().length < 10) {
    showError(messageInput, messageError, 'Pesan harus minimal 10 karakter.');
    isValid = false;
  } else {
    clearError(messageInput, messageError);
  }

  return isValid;
}

// Live validation saat user mengetik
nameInput.addEventListener('input', () => {
  if (nameInput.value.trim().length >= 2) {
    clearError(nameInput, nameError);
  }
});

emailInput.addEventListener('input', () => {
  if (isValidEmail(emailInput.value.trim())) {
    clearError(emailInput, emailError);
  }
});

messageInput.addEventListener('input', () => {
  if (messageInput.value.trim().length >= 10) {
    clearError(messageInput, messageError);
  }
});

/**
 * Handle submit form
 * Simulasi pengiriman (tanpa backend sungguhan)
 */
contactForm.addEventListener('submit', function (e) {
  e.preventDefault(); // Cegah reload halaman

  if (!validateForm()) return;

  // Simulasi loading state pada tombol
  const submitBtn  = contactForm.querySelector('.btn-primary');
  const btnSpan    = submitBtn.querySelector('span');
  const originalText = btnSpan.textContent;

  submitBtn.disabled  = true;
  btnSpan.textContent = 'Mengirim...';

  // Simulasi delay pengiriman (1.5 detik)
  setTimeout(() => {
    // Reset form
    contactForm.reset();

    // Tampilkan pesan sukses
    formSuccess.classList.add('visible');

    // Reset tombol
    submitBtn.disabled  = false;
    btnSpan.textContent = originalText;

    // Sembunyikan pesan sukses setelah 5 detik
    setTimeout(() => {
      formSuccess.classList.remove('visible');
    }, 5000);
  }, 1500);
});

/* ============================================================
   6. SMOOTH SCROLL — Untuk browser lama (polyfill ringan)
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId  = this.getAttribute('href');
    const targetEl  = document.querySelector(targetId);

    if (targetEl) {
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const targetPos = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({
        top: targetPos,
        behavior: 'smooth'
      });
    }
  });
});

/* ============================================================
   7. SERVICE CARDS — Hover ripple effect
   ============================================================ */
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
  card.addEventListener('mouseenter', function (e) {
    this.style.setProperty('--mouse-x', `${e.offsetX}px`);
    this.style.setProperty('--mouse-y', `${e.offsetY}px`);
  });
});

/* ============================================================
   8. HERO TITLE — Subtle text split animation on load
   ============================================================ */
window.addEventListener('load', () => {
  // Animasikan hero content dengan delay sedikit
  const heroItems = document.querySelectorAll('.hero-content .reveal');

  heroItems.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('visible');
    }, 200 + i * 150);
  });
});

/* ============================================================
   9. STAT BADGES — Counter animation
   ============================================================ */
const statNums = document.querySelectorAll('.stat-num');

/**
 * Animasi angka naik dari 0 ke target
 * @param {HTMLElement} el       - Element yang ditarget
 * @param {number}      target   - Nilai akhir
 * @param {number}      duration - Durasi animasi (ms)
 */
function animateCounter(el, target, duration) {
  let start     = 0;
  const step    = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const current  = Math.floor(progress * target);

    el.textContent = current + (el.dataset.suffix || '+');

    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Observer untuk memicu counter saat stat badges terlihat
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const rawText = el.textContent;

        // Hanya animasikan angka (abaikan "∞")
        const numMatch = rawText.match(/\d+/);
        if (numMatch) {
          el.dataset.suffix = rawText.includes('+') ? '+' : '';
          animateCounter(el, parseInt(numMatch[0]), 1200);
        }

        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

statNums.forEach(el => counterObserver.observe(el));

/* ============================================================
   10. LOG — Tanda bahwa script berjalan dengan baik
   ============================================================ */
console.log('%c[FYB] Website loaded successfully! 🚀', 
  'color: #d4af37; font-weight: bold; font-size: 14px;');
console.log('%cFajar Yoga Borneo — Web Development Practice Project', 
  'color: #9997a3; font-size: 12px;');
