/**
 * landing.js
 * Animasi teks Hero, pratinjau/ganti foto pengembang, dan navigasi halaman utama.
 */

(function () {
  'use strict';

  // 1. Typing / Rotating Hero Text Animation
  const wordEl = document.getElementById('heroAnimatedWord');
  const phrases = [
    'Percabangan (If / Else)',
    'Perulangan (For & While)',
    'Struktur Data Array',
    'Alur Kode Baris per Baris'
  ];

  if (wordEl) {
    let phraseIdx = 0;
    let charIdx = phrases[0].length;
    let deleting = false;
    let pauseTicks = 18;

    setInterval(() => {
      const current = phrases[phraseIdx];
      if (pauseTicks > 0) {
        pauseTicks--;
        return;
      }

      if (!deleting) {
        charIdx++;
        wordEl.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          pauseTicks = 22;
        }
      } else {
        charIdx--;
        wordEl.textContent = current.slice(0, Math.max(0, charIdx));
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          pauseTicks = 4;
        }
      }
    }, 65);
  }

  // 2. Creator Photo Preview & Optional Local Picker (saved in localStorage)
  const photoImg = document.getElementById('creatorPhotoImg');
  const photoInput = document.getElementById('photoUploadInput');
  const STORAGE_KEY = 'code_visualizer_creator_photo';

  if (photoImg) {
    try {
      const savedPhoto = localStorage.getItem(STORAGE_KEY);
      if (savedPhoto) {
        photoImg.src = savedPhoto;
      }
    } catch (_) {
      // Ignore storage errors in restricted modes
    }

    if (photoInput) {
      photoInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            photoImg.src = reader.result;
            try {
              localStorage.setItem(STORAGE_KEY, reader.result);
            } catch (_) {
              // Ignore quota error for large images
            }
          }
        };
        reader.readAsDataURL(file);
      });
    }
  }

  // 3. Mobile Nav Toggle & Scroll Spy
  const navLinks = document.getElementById('navLinks');
  const navToggle = document.getElementById('navToggle');
  const navItems = document.querySelectorAll('.nav-link[data-section]');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const sections = ['hero', 'identitas', 'petunjuk', 'evaluasi']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateActiveNav() {
    if (!sections.length) return;
    const pos = window.scrollY + 110;
    let activeId = sections[0].id;
    sections.forEach((sec) => {
      if (sec.offsetTop <= pos) {
        activeId = sec.id;
      }
    });
    navItems.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === activeId);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
})();
