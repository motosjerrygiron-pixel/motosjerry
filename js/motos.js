      // Datos de las motos (simula la carga desde JSON)
      const motosData = {
        motos: [
          {
            id: "sfs125",
            nombre: "FRATELLI SFS AUTOMÁTICA 125",
            precio: 6290000,
            precioTexto: "$6,290,000",
            categoria: "Scooter",
            imagen: "../images/motos/sfs125.png",
            descripcionCorta: "La más potente del mercado Scooter 125",
            descripcion:
              "Esta es nuestra moto SFS AUTOMATICA 125. Una motocicleta 4 tiempos. Una moto sin cambios. Solo Acelera y Frena",
            caracteristicas: [
              "Motocicleta 4 tiempos",
              "Transmisión automática - Sin cambios",
              "Solo acelera y frena",
              "La más potente del mercado Scooter 125",
              "Sensor de seguridad",
              "Luces de parqueo",
              "Garantía 20,000 km o 1 año",
            ],
            especificaciones: {
              motor: "4 tiempos 125cc",
              transmision: "Automática CVT",
              combustible: "Gasolina",
              arranque: "Eléctrico",
              garantia: "20,000 km o 1 año",
            },
            destacada: true,
            nuevo: true,
            disponible: true,
          },
          {
            id: "sfr125",
            nombre: "FRATELLI SFR 125",
            precio: 7090900,
            precioTexto: "$7,090,900",
            categoria: "Sport",
            imagen: "../images/motos/sfr125.png",
            descripcionCorta: "Diseño deportivo con tecnología avanzada",
            descripcion:
              "Motocicleta deportiva con excelente rendimiento y diseño agresivo ideal para ciudad y carretera",
            caracteristicas: [
              "Motor 4 tiempos refrigerado por aire",
              "Transmisión manual 5 velocidades",
              "Sistema de frenos disco delantero",
              "Suspensión telescópica",
              "Tablero digital",
              "Luces LED",
            ],
            especificaciones: {
              motor: "4 tiempos 125cc",
              transmision: "Manual 5 velocidades",
              combustible: "Gasolina",
              arranque: "Eléctrico/Kick",
              garantia: "1 año",
            },
            destacada: false,
            nuevo: true,
            disponible: true,
          },
          {
            id: "sfrx125",
            nombre: "FRATELLI SFRX 125",
            precio: 7990000,
            precioTexto: "$7,990,000",
            categoria: "Sport",
            imagen: "../images/motos/sfrx125.png",
            descripcionCorta: "La versión más premium de nuestra línea sport",
            descripcion:
              "Motocicleta sport premium con las mejores prestaciones y acabados de lujo",
            caracteristicas: [
              "Motor 4 tiempos alto rendimiento",
              "Transmisión manual 6 velocidades",
              "Frenos de disco delantero y trasero",
              "Suspensión deportiva ajustable",
              "Tablero digital completo",
              "Sistema de inyección",
            ],
            especificaciones: {
              motor: "4 tiempos 125cc HO",
              transmision: "Manual 6 velocidades",
              combustible: "Gasolina (Inyección)",
              arranque: "Eléctrico",
              garantia: "2 años",
            },
            destacada: true,
            nuevo: true,
            disponible: true,
          },
          {
            id: "ligera125",
            nombre: "FRATELLI LIGERA 125",
            precio: 4990000,
            precioTexto: "$4,990,000",
            categoria: "Urbana",
            imagen: "../images/motos/ligera125.png",
            descripcionCorta: "Perfecta para el uso diario en la ciudad",
            descripcion:
              "Motocicleta urbana económica y confiable, ideal para desplazamientos diarios",
            caracteristicas: [
              "Motor 4 tiempos económico",
              "Transmisión manual 4 velocidades",
              "Diseño ligero y maniobrable",
              "Bajo consumo de combustible",
              "Fácil mantenimiento",
              "Precio accesible",
            ],
            especificaciones: {
              motor: "4 tiempos 125cc",
              transmision: "Manual 4 velocidades",
              combustible: "Gasolina",
              arranque: "Kick/Eléctrico",
              garantia: "1 año",
            },
            destacada: false,
            nuevo: false,
            disponible: true,
          },
          {
            id: "enduro125",
            nombre: "FRATELLI ENDURO 125",
            precio: 8500000,
            precioTexto: "$8,500,000",
            categoria: "Enduro",
            imagen: "../images/motos/enduro125.png",
            descripcionCorta: "Aventura sin límites en cualquier terreno",
            descripcion:
              "Motocicleta enduro diseñada para conquistar cualquier terreno con potencia y resistencia",
            caracteristicas: [
              "Motor 4 tiempos 150cc",
              "Transmisión manual 5 velocidades",
              "Suspensión de largo recorrido",
              "Llantas mixtas on/off road",
              "Protecciones incluidas",
              "Tanque de gran capacidad",
            ],
            especificaciones: {
              motor: "4 tiempos 150cc",
              transmision: "Manual 5 velocidades",
              combustible: "Gasolina",
              arranque: "Eléctrico/Kick",
              garantia: "2 años",
            },
            destacada: true,
            nuevo: true,
            disponible: true,
          },
        ],
      };

      let currentFilter = "all";

      // Simular carga de datos
      function loadMotos() {
        setTimeout(() => {
          document.getElementById("loading").style.display = "none";
          renderMotos(motosData.motos);
          setupFilters();
        }, 50);
      }

      // Renderizar las motos
      function renderMotos(motos, animate = true) {
        const grid = document.getElementById("motosGrid");
        grid.innerHTML = "";

        motos.forEach((moto, index) => {
          const card = createMotoCard(moto, animate ? index : 0);
          grid.appendChild(card);
        });
      }

      // Crear card de moto
      function createMotoCard(moto, animationDelay = 0) {
        const card = document.createElement("div");
        card.className = "moto-card";
        card.style.animationDelay = `${animationDelay * 0.1}s`;

        card.innerHTML = `
                <div class="card-badges">
                    ${
                      moto.nuevo ? '<span class="badge nuevo">Nuevo</span>' : ""
                    }
                    ${
                      moto.destacada
                        ? '<span class="badge destacada">Destacada</span>'
                        : ""
                    }
                </div>
                
              <div class="moto-image">
    <img src="${moto.imagen}" alt="${
          moto.nombre
        }" onerror="this.style.display='none';this.parentNode.querySelector('.placeholder-image').style.display='block';">
    <div class="placeholder-image" style="display:none;">
        <i class="fas fa-motorcycle"></i>
    </div>
</div>
                
                <div class="moto-info">
                    <div class="moto-category">${moto.categoria}</div>
                    <h3 class="moto-name">${moto.nombre}</h3>
                    <p class="moto-description">${moto.descripcionCorta}</p>
                    
                    <div class="moto-price">${moto.precioTexto}</div>
                    <p class="price-note">Precio sin gasto de matrícula</p>
                    
                    <ul class="moto-features">
                        ${moto.caracteristicas
                          .slice(0, 3)
                          .map((feature) => `<li>${feature}</li>`)
                          .join("")}
                    </ul>
                    
                    <div class="card-actions">
                        <button class="btn btn-primary" onclick="showMotoDetails('${
                          moto.id
                        }')">
                            <i class="fas fa-info-circle"></i> Ver Detalles
                        </button>
                        <button class="btn btn-outline" onclick="contactWhatsApp('${
                          moto.nombre
                        }')">
                            <i class="fab fa-whatsapp"></i> Contactar
                        </button>
                    </div>
                </div>
            `;

        // Agregar evento de click para mostrar detalles
        card.addEventListener("click", (e) => {
          if (!e.target.closest(".card-actions")) {
            showMotoDetails(moto.id);
          }
        });

        return card;
      }

      // Configurar filtros
      function setupFilters() {
        const filterBtns = document.querySelectorAll(".filter-btn");

        filterBtns.forEach((btn) => {
          btn.addEventListener("click", () => {
            // Remover clase active de todos los botones
            filterBtns.forEach((b) => b.classList.remove("active"));
            // Agregar clase active al botón clickeado
            btn.classList.add("active");

            const filter = btn.dataset.filter;
            currentFilter = filter;
            filterMotos(filter);
          });
        });
      }

      // Filtrar motos
      function filterMotos(categoria) {
        let filteredMotos;

        if (categoria === "all") {
          filteredMotos = motosData.motos;
        } else {
          filteredMotos = motosData.motos.filter(
            (moto) => moto.categoria === categoria
          );
        }

        // Agregar animación de salida
        const cards = document.querySelectorAll(".moto-card");
        cards.forEach((card, index) => {
          card.style.animation = `fadeOutDown 0.3s ease forwards`;
          card.style.animationDelay = `${index * 0.05}s`;
        });

        // Renderizar motos filtradas después de la animación
        setTimeout(() => {
          renderMotos(filteredMotos);
        }, cards.length * 50 + 300);
      }

      // Mostrar detalles de la moto
      function showMotoDetails(motoId) {
        const moto = motosData.motos.find((m) => m.id === motoId);
        if (!moto) return;

        const modal = document.getElementById("motoModal");
        const modalTitle = document.getElementById("modalTitle");
        const modalBody = document.getElementById("modalBody");

        modalTitle.textContent = moto.nombre;

        modalBody.innerHTML = `
                 <div class="modal-moto-image" style="height: 200px; background: linear-gradient(135deg, #f1f5f9, #e2e8f0); display: flex; align-items: center; justify-content: center; border-radius: 10px; margin-bottom: 2rem;">
    <img src="${moto.imagen}" alt="${
          moto.nombre
        }" style="max-height: 180px; max-width: 90%; object-fit: contain; display: block;" 
      onerror="this.style.display='none';this.parentNode.querySelector('.placeholder-image').style.display='block';">
    <div class="placeholder-image" style="display:none;">
      <i class="fas fa-motorcycle" style="font-size: 4rem; color: var(--primary-color); opacity: 0.3;"></i>
    </div>
  </div>
                
                <div style="text-align: center; margin-bottom: 2rem;">
                    <div class="moto-category">${moto.categoria}</div>
                    <div class="moto-price" style="margin: 0.5rem 0;">${
                      moto.precioTexto
                    }</div>
                    <p class="price-note">Precio sin gasto de matrícula</p>
                </div>
                
                <p style="font-size: 1.1rem; line-height: 1.6; margin-bottom: 2rem; color: #555;">${
                  moto.descripcion
                }</p>
                
                <h4 style="color: var(--primary-color); margin-bottom: 1rem; font-size: 1.2rem;">
                    <i class="fas fa-check-circle"></i> Características Principales
                </h4>
                <ul style="list-style: none; margin-bottom: 2rem;">
                    ${moto.caracteristicas
                      .map(
                        (feature) => `
                        <li style="padding: 0.5rem 0; border-bottom: 1px solid #eee; position: relative; padding-left: 1.5rem;">
                            <i class="fas fa-check" style="position: absolute; left: 0; color: var(--primary-color); top: 0.7rem;"></i>
                            ${feature}
                        </li>
                    `
                      )
                      .join("")}
                </ul>
                
                <h4 style="color: var(--primary-color); margin-bottom: 1rem; font-size: 1.2rem;">
                    <i class="fas fa-cog"></i> Especificaciones Técnicas
                </h4>
                <div class="specs-grid">
                    ${Object.entries(moto.especificaciones)
                      .map(
                        ([key, value]) => `
                        <div class="spec-item">
                            <div class="spec-label">${key.replace(
                              "_",
                              " "
                            )}</div>
                            <div class="spec-value">${value}</div>
                        </div>
                    `
                      )
                      .join("")}
                </div>
                
                <div style="margin-top: 2rem; text-align: center;">
                    <button class="btn btn-primary" onclick="contactWhatsApp('${
                      moto.nombre
                    }')" style="margin-right: 1rem; min-width: 150px;">
                        <i class="fab fa-whatsapp"></i> Cotizar Ahora
                    </button>
                    <button class="btn btn-outline" onclick="closeModal()" style="min-width: 150px;">
                        <i class="fas fa-times"></i> Cerrar
                    </button>
                </div>
            `;

        modal.classList.add("show");
        document.body.style.overflow = "hidden";
      }

      // Cerrar modal
      function closeModal() {
        const modal = document.getElementById("motoModal");
        modal.classList.remove("show");
        document.body.style.overflow = "auto";
      }

      // Contactar por WhatsApp
      function contactWhatsApp(motoNombre) {
        const mensaje = `Hola! Me interesa conocer más información sobre la ${motoNombre}. ¿Podrían brindarme detalles sobre precio, disponibilidad y financiación?`;
        const numeroWhatsApp = "573182246423"; // Cambiar por el número real
        const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(
          mensaje
        )}`;
        window.open(url, "_blank");
      }

      // Cerrar modal con Escape
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          closeModal();
        }
      });

      // Cerrar modal al hacer click en el fondo
      document.getElementById("motoModal").addEventListener("click", (e) => {
        if (e.target.classList.contains("modal")) {
          closeModal();
        }
      });

      // Inicializar la aplicación
      document.addEventListener("DOMContentLoaded", () => {
        loadMotos();
      });

      console.log("🏍️ Página de Motos Fratelli cargada exitosamente!");
    