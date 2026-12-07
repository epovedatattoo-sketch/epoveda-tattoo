document.addEventListener('DOMContentLoaded', () => {
  // Año automático en el footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Menú móvil
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // Lightbox para galería de trabajos y flash
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = item.dataset.caption || '';
      lightbox.classList.add('active');
    });
  });

  lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('active');
  });

  // Modal Política de Privacidad
  const privacyModal = document.getElementById('privacyModal');
  document.getElementById('openPrivacyBtn').addEventListener('click', () => {
    privacyModal.classList.add('active');
  });
  document.getElementById('closePrivacyBtn').addEventListener('click', () => {
    privacyModal.classList.remove('active');
  });
  privacyModal.addEventListener('click', (e) => {
    if (e.target === privacyModal) privacyModal.classList.remove('active');
  });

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

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = encodeURIComponent(buildMessage());
    window.open(`https://wa.me/34638176221?text=${message}`, '_blank');
  });

  sendEmailBtn.addEventListener('click', () => {
    if (!bookingForm.reportValidity()) return;
    const subject = encodeURIComponent('Solicitud de cita de tatuaje - Web');
    const body = encodeURIComponent(buildMessage());
    window.location.href = `mailto:epovedatattoo@gmail.com?subject=${subject}&body=${body}`;
  });
});