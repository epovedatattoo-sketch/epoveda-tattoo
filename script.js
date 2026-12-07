document.addEventListener('DOMContentLoaded', () => {
  // Año automático en el footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Menú móvil
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // Efecto parallax suave en la fotografía de fondo flash-2.jpg
  const heroBg = document.getElementById('heroBg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY < 900) {
        heroBg.style.transform = `scale(1.04) translateY(${scrollY * 0.14}px)`;
      }
    }, { passive: true });
  }

  // Aparición dinámica de apartados al hacer scroll
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(el => observer.observe(el));
  } else {
    revealItems.forEach(el => el.classList.add('visible'));
  }

  // Lightbox para trabajos, diseños flash y retrato en Quién soy
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item, .flash-card, .puzzle-piece, .about-photo-frame').forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      if (!img) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = card.dataset.caption || '';
      lightbox.classList.add('active');
    });
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.classList.remove('active');
    });
  }

  // Modal Política de Privacidad
  const privacyModal = document.getElementById('privacyModal');
  const openPrivacyBtn = document.getElementById('openPrivacyBtn');
  const closePrivacyBtn = document.getElementById('closePrivacyBtn');

  if (openPrivacyBtn && privacyModal) {
    openPrivacyBtn.addEventListener('click', () => privacyModal.classList.add('active'));
  }
  if (closePrivacyBtn && privacyModal) {
    closePrivacyBtn.addEventListener('click', () => privacyModal.classList.remove('active'));
    privacyModal.addEventListener('click', (e) => {
      if (e.target === privacyModal) privacyModal.classList.remove('active');
    });
  }

  // Formulario de Reserva -> WhatsApp o Email
  const bookingForm = document.getElementById('bookingForm');
  const sendEmailBtn = document.getElementById('sendEmailBtn');

  function buildMessage() {
    const nombre = document.getElementById('nombre').value.trim();
    const tipo = document.getElementById('tipo').value;
    const zona = document.getElementById('zona').value.trim();
    const tamano = document.getElementById('tamano').value.trim();
    const idea = document.getElementById('idea').value.trim();
    const disponibilidad = document.getElementById('disponibilidad').value.trim() || 'Flexible';

    return `Hola Eric, me gustaría pedir cita para un tatuaje:\n\n` +
           `• Nombre: ${nombre}\n` +
           `• Tipo: ${tipo}\n` +
           `• Zona: ${zona}\n` +
           `• Tamaño aprox.: ${tamano}\n` +
           `• Idea / Flash: ${idea}\n` +
           `• Disponibilidad: ${disponibilidad}`;
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const message = encodeURIComponent(buildMessage());
      window.open(`https://wa.me/34638176221?text=${message}`, '_blank');
    });
  }

  if (sendEmailBtn && bookingForm) {
    sendEmailBtn.addEventListener('click', () => {
      if (!bookingForm.reportValidity()) return;
      const subject = encodeURIComponent('Solicitud de cita de tatuaje - Web');
      const body = encodeURIComponent(buildMessage());
      window.location.href = `mailto:epovedatattoo@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});
