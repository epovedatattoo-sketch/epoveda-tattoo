document.addEventListener('DOMContentLoaded', () => {
  // Año automático en el footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Barra de progreso de lectura
  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    if (!scrollProgress) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    scrollProgress.style.width = `${pct}%`;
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
  window.addEventListener('scroll', () => {
    updateScrollProgress();
    const scrollY = window.scrollY;
    if (heroBg && scrollY < 900) {
      heroBg.style.transform = `scale(1.04) translateY(${scrollY * 0.14}px)`;
    }
  }, { passive: true });
  updateScrollProgress();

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

  // Filtros interactivos en "Mi trabajo" (Animales y Plantas / Ilustrativo/Surrealismo / Tinta Roja)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workCards = Array.from(document.querySelectorAll('.gallery-grid .gallery-item'));

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      workCards.forEach(card => {
        const matches = selected === 'all' || card.dataset.category === selected;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  // Selección rápida de un diseño Flash hacia el formulario de reserva
  const tipoSelect = document.getElementById('tipo');
  const ideaTextarea = document.getElementById('idea');
  const reservaSection = document.getElementById('reserva');

  document.querySelectorAll('.flash-pick-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const code = btn.dataset.flashCode;
      if (tipoSelect) tipoSelect.value = 'Diseño disponible (Flash)';
      if (ideaTextarea) {
        const current = ideaTextarea.value.trim();
        if (!current.includes(code)) {
          ideaTextarea.value = current ? `${code} — ${current}` : `Me interesa reservar el diseño ${code}.`;
        }
      }
      if (reservaSection) {
        reservaSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Chips rápidos para zona / domicilio y tamaño
  document.querySelectorAll('.quick-chips').forEach(group => {
    const targetInput = document.getElementById(group.dataset.target);
    if (!targetInput) return;
    group.querySelectorAll('.chip-btn').forEach(chip => {
      chip.addEventListener('click', () => {
        const current = targetInput.value.trim();
        if (!current) {
          targetInput.value = chip.dataset.value;
        } else if (!current.toLowerCase().includes(chip.dataset.value.toLowerCase())) {
          targetInput.value = `${current}, ${chip.dataset.value}`;
        }
        targetInput.focus();
      });
    });
  });

  // Lightbox con navegación en carrusel y gesto táctil
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  const galleryCards = Array.from(
    document.querySelectorAll('.hero-identity-clean, .gallery-item, .flash-card, .puzzle-piece, .about-photo-frame')
  );

  let currentIndex = 0;

  function renderLightboxItem(index) {
    if (!galleryCards.length) return;
    currentIndex = (index + galleryCards.length) % galleryCards.length;
    const card = galleryCards[currentIndex];
    const img = card.querySelector('img');
    if (!img) return;

    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = card.dataset.caption || '';
    if (lightboxCounter) {
      lightboxCounter.textContent = `${currentIndex + 1} / ${galleryCards.length}`;
    }
  }

  function openLightboxAt(index) {
    renderLightboxItem(index);
    if (lightbox) {
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
    }
  }

  function closeLightbox() {
    if (lightbox) {
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  }

  galleryCards.forEach((card, idx) => {
    card.addEventListener('click', () => openLightboxAt(idx));
  });

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      renderLightboxItem(currentIndex - 1);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
      e.stopPropagation();
      renderLightboxItem(currentIndex + 1);
    });
  }

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Navegación con teclado (flechas y Escape)
  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'ArrowLeft') renderLightboxItem(currentIndex - 1);
    if (e.key === 'ArrowRight') renderLightboxItem(currentIndex + 1);
    if (e.key === 'Escape') closeLightbox();
  });

  // Deslizar horizontalmente con dedo en pantalla táctil
  let touchStartX = 0;
  if (lightboxImg) {
    lightboxImg.addEventListener('touchstart', (e) => {
      if (e.changedTouches.length) {
        touchStartX = e.changedTouches[0].clientX;
      }
    }, { passive: true });

    lightboxImg.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const diffX = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diffX) > 45) {
        if (diffX < 0) renderLightboxItem(currentIndex + 1);
        else renderLightboxItem(currentIndex - 1);
      }
    }, { passive: true });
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

  // Formulario de Reserva -> WhatsApp o Email directo con Formspree
  const bookingForm = document.getElementById('bookingForm');
  const sendEmailBtn = document.getElementById('sendEmailBtn');
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xeakodlz';

  function getFormData() {
    return {
      nombre: document.getElementById('nombre').value.trim(),
      tipo: document.getElementById('tipo').value,
      zona: document.getElementById('zona').value.trim(),
      tamano: document.getElementById('tamano').value.trim(),
      idea: document.getElementById('idea').value.trim(),
      disponibilidad: document.getElementById('disponibilidad').value.trim() || 'Flexible'
    };
  }

  function buildMessage(datos = getFormData()) {
    return `Hola Eric, me gustaría pedir cita para un tatuaje:\n\n` +
           `• Nombre: ${datos.nombre}\n` +
           `• Tipo: ${datos.tipo}\n` +
           `• Zona / Modalidad: ${datos.zona}\n` +
           `• Tamaño aprox.: ${datos.tamano}\n` +
           `• Idea / Flash: ${datos.idea}\n` +
           `• Disponibilidad: ${datos.disponibilidad}`;
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const message = encodeURIComponent(buildMessage());
      window.open(`https://wa.me/34638176221?text=${message}`, '_blank');
    });
  }

  if (sendEmailBtn && bookingForm) {
    sendEmailBtn.addEventListener('click', async () => {
      if (!bookingForm.reportValidity()) return;

      const datos = getFormData();
      const originalText = sendEmailBtn.textContent;
      sendEmailBtn.disabled = true;
      sendEmailBtn.textContent = 'Enviando...';

      try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            ...datos,
            _subject: 'Solicitud de cita de tatuaje - Web',
            mensaje: buildMessage(datos)
          })
        });

        if (!response.ok) {
          throw new Error('Error al enviar la solicitud a Formspree');
        }

        alert('Solicitud enviada por correo. Te responderé lo antes posible.');
        bookingForm.reset();
      } catch (error) {
        console.error('Error al enviar por correo:', error);
        alert('No se pudo enviar el correo en este momento. Puedes enviarlo por WhatsApp.');
      } finally {
        sendEmailBtn.disabled = false;
        sendEmailBtn.textContent = originalText;
      }
    });
  }
});
