// Sidebar functionality
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  sidebar.classList.add("active");
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeSidebar() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
  document.body.style.overflow = "auto";
}

// Section navigation
function showSection(sectionId) {
  // Hide all sections
  const sections = document.querySelectorAll(".section");
  sections.forEach((section) => {
    section.classList.remove("active");
  });

  // Show selected section
  document.getElementById(sectionId).classList.add("active");

  // Update active menu item
  const menuItems = document.querySelectorAll(".sidebar-menu a");
  menuItems.forEach((item) => {
    item.classList.remove("active");
  });
  event.target.classList.add("active");

  // Close sidebar on mobile
  closeSidebar();

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Selecciona el formulario de lavado
document.addEventListener('DOMContentLoaded', function () {
  const numero = '573182246423';

  // LAVADO
  const formLavado = document.getElementById('formLavado');
  if (formLavado) {
    formLavado.addEventListener('submit', function (e) {
      e.preventDefault();
      const { nombre, telefono, tipoLavado, observaciones } = formLavado;
      let mensaje = `Hola, quiero reservar un lavado de moto:%0A`;
      mensaje += `*Nombre:* ${nombre.value}%0A`;
      mensaje += `*Teléfono:* ${telefono.value}%0A`;
      mensaje += `*Tipo de lavado:* ${tipoLavado.value}%0A`;
      mensaje += `*Observaciones:* ${observaciones.value || 'Ninguna'}`;
      window.open(`https://wa.me/${numero}?text=${mensaje}`, '_blank');
    });
  }

  // TALLER
  const formTaller = document.getElementById('formTaller');
  if (formTaller) {
    formTaller.addEventListener('submit', function (e) {
      e.preventDefault();
      const { nombre, telefono, marca, descripcion } = formTaller;
      let mensaje = `Hola, quiero agendar cita en el taller:%0A`;
      mensaje += `*Nombre:* ${nombre.value}%0A`;
      mensaje += `*Teléfono:* ${telefono.value}%0A`;
      mensaje += `*Marca de la moto:* ${marca.value}%0A`;
      mensaje += `*Descripción:* ${descripcion.value}`;
      window.open(`https://wa.me/${numero}?text=${mensaje}`, '_blank');
    });
  }

  // ALMACÉN
  const formAlmacen = document.getElementById('formAlmacen');
  if (formAlmacen) {
    formAlmacen.addEventListener('submit', function (e) {
      e.preventDefault();
      const { nombre, telefono, marca, modelo, repuesto } = formAlmacen;
      let mensaje = `Hola, quiero cotizar un repuesto:%0A`;
      mensaje += `*Nombre:* ${nombre.value}%0A`;
      mensaje += `*Teléfono:* ${telefono.value}%0A`;
      mensaje += `*Marca de la moto:* ${marca.value}%0A`;
      mensaje += `*Modelo y año:* ${modelo.value}%0A`;
      mensaje += `*Repuesto necesario:* ${repuesto.value}`;
      window.open(`https://wa.me/${numero}?text=${mensaje}`, '_blank');
    });
  }

  // CONTACTO
  const formContacto = document.getElementById('formContacto');
  if (formContacto) {
    formContacto.addEventListener('submit', function (e) {
      e.preventDefault();
      const { nombre, email, telefono, asunto, mensaje } = formContacto;
      let texto = `Hola, quiero contactarme con Fratelli:%0A`;
      texto += `*Nombre:* ${nombre.value}%0A`;
      texto += `*Email:* ${email.value}%0A`;
      texto += `*Teléfono:* ${telefono.value}%0A`;
      texto += `*Asunto:* ${asunto.value}%0A`;
      texto += `*Mensaje:* ${mensaje.value}`;
      window.open(`https://wa.me/${numero}?text=${texto}`, '_blank');
    });
  }
});


// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Add loading animation to buttons
document.querySelectorAll(".submit-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const originalText = this.textContent;
    this.textContent = "Enviando...";
    this.disabled = true;

    setTimeout(() => {
      this.textContent = originalText;
      this.disabled = false;
    }, 2000);
  });
});

// Add hover effects to cards
document.querySelectorAll(".card, .moto-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-5px) scale(1.02)";
  });

  card.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) scale(1)";
  });
});

// Initialize page
document.addEventListener("DOMContentLoaded", function () {
  // Set home as active section
  showSection("home");

  // Add fade-in animation to elements
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe all cards and form containers
  document
    .querySelectorAll(".card, .form-container, .moto-card")
    .forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(el);
    });
});

// Close sidebar when clicking outside
document.addEventListener("click", function (e) {
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.querySelector(".menu-toggle");

  if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
    closeSidebar();
  }
});

// Keyboard navigation
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeSidebar();
  }
});
