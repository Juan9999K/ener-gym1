// ============================
// Variaciones de rutinas
// ============================
const rutinasVariadas = {
  "Pecho": [
    { nombre: "Press Banca", duracion: 40, tipo: "Fuerza 🏋️", imagen: "imagenes/press-banca.png" },
    { nombre: "Flexiones de Pecho", duracion: 30, tipo: "Resistencia 💪", imagen: "imagenes/flexiones.png" },
    { nombre: "Aperturas con mancuernas", duracion: 35, tipo: "Hipertrofia 💥", imagen: "imagenes/aperturas.png" }
  ],
  "Pierna": [
    { nombre: "Sentadillas", duracion: 45, tipo: "Fuerza 🏋️", imagen: "imagenes/sentadillas.png" },
    { nombre: "Zancadas", duracion: 35, tipo: "Hipertrofia 💥", imagen: "imagenes/zancadas.png" },
    { nombre: "Peso Muerto Rumano", duracion: 40, tipo: "Fuerza 🏋️", imagen: "imagenes/peso-muerto.png" }
  ],
  "Espalda": [
    { nombre: "Dominadas", duracion: 25, tipo: "Fuerza 🏋️", imagen: "imagenes/dominadas.png" },
    { nombre: "Remo con barra", duracion: 30, tipo: "Hipertrofia 💥", imagen: "imagenes/remo-barra.png" },
    { nombre: "Pull-over", duracion: 28, tipo: "Resistencia 💪", imagen: "imagenes/pull-over.png" }
  ],
  "Glúteos": [
    { nombre: "Hip Thrust", duracion: 30, tipo: "Fuerza 🍑", imagen: "imagenes/hip-thrust.png" },
    { nombre: "Patadas traseras", duracion: 25, tipo: "Resistencia 💪", imagen: "imagenes/patadas.png" },
    { nombre: "Puente de glúteo", duracion: 20, tipo: "Activación 🔥", imagen: "imagenes/puente.png" }
  ]
};

// ============================
// Progreso de cada grupo
// ============================
const progresoRutinas = {};
const ordenGrupos = Object.keys(rutinasVariadas);

// ============================
// Función para regenerar rutina
// ============================
function regenerarRutina(card, auto = false) {
  const titulo = card.querySelector("strong").textContent;
  const partes = titulo.split(" - ");
  const dia = partes[0];
  const grupo = partes[1].split(" (")[0]; // "Pecho", "Pierna", etc.

  let indice = progresoRutinas[grupo] || 0;
  const ejercicios = rutinasVariadas[grupo];

  if (!ejercicios) return;

  if (indice >= ejercicios.length) {
    mostrarAvisoCreativo(grupo, card, auto);
    progresoRutinas[grupo] = 0;
    return;
  }

  const nueva = ejercicios[indice];

  // Animación salida
  card.classList.add("flip-out");

  setTimeout(() => {
    card.querySelector("strong").textContent = `${dia} - ${grupo} (${nueva.nombre})`;
    card.querySelectorAll("p")[1].textContent = "Duración: " + nueva.duracion + " minutos";
    card.querySelectorAll("p")[2].textContent = "Tipo: " + nueva.tipo;
    card.querySelector("img").src = nueva.imagen;

    card.classList.remove("flip-out");
    card.classList.add("flip-in");
    setTimeout(() => card.classList.remove("flip-in"), 600);
  }, 500);

  progresoRutinas[grupo] = indice + 1;
}

// ============================
// Aviso y cambio automático
// ============================
function mostrarAvisoCreativo(grupo, card, auto) {
  const aviso = document.createElement("div");
  aviso.className = "aviso-final";
  aviso.innerHTML = `
    <h2>🔥 ¡Genial! Terminaste <b>${grupo}</b> 🔥</h2>
    <p>💪 Ya completaste todas las variaciones de este grupo.</p>
    <p>⏭️ Prepárate, viene el siguiente ejercicio.</p>
  `;
  document.body.appendChild(aviso);

  setTimeout(() => aviso.classList.add("mostrar"), 100);

  setTimeout(() => {
    aviso.classList.remove("mostrar");
    setTimeout(() => aviso.remove(), 500);

    if (auto) {
      const siguienteCard = obtenerSiguienteCard(card);
      if (siguienteCard) {
        setTimeout(() => regenerarRutina(siguienteCard, true), 1000);
      }
    }
  }, 4000);
}

// ============================
// Obtener siguiente tarjeta
// ============================
function obtenerSiguienteCard(card) {
  const cards = Array.from(document.querySelectorAll(".lista-rutinas .card"));
  const index = cards.indexOf(card);
  return index >= 0 && index < cards.length - 1 ? cards[index + 1] : null;
}

// ============================
// Enlazar eventos
// ============================
document.querySelectorAll(".btn-icono").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    regenerarRutina(card, true);
  });
});

// ============================
// Estilos animaciones + aviso
// ============================
const style = document.createElement("style");
style.textContent = `
.flip-out { 
  transform: rotateY(90deg); 
  transition: transform 0.5s ease; 
}
.flip-in { 
  transform: rotateY(0deg); 
  transition: transform 0.5s ease; 
}
.aviso-final {
  position: fixed;
  top: -150px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(45deg, #ff416c, #ff4b2b);
  color: white;
  padding: 20px 30px;
  border-radius: 15px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.3);
  font-size: 18px;
  text-align: center;
  opacity: 0;
  transition: all 0.6s ease;
  z-index: 1000;
}
.aviso-final.mostrar {
  top: 50px;
  opacity: 1;
}
`;
document.head.appendChild(style);

// ============================
// FUNCIONALIDAD BOTÓN ELIMINAR
// ============================

document.querySelectorAll(".btn-eliminar").forEach(boton => {
  boton.addEventListener("click", () => {
    const card = boton.closest(".card");

    // animación inline con JS
    card.style.transition = "all 0.6s ease";
    card.style.opacity = "0";
    card.style.transform = "translateX(120%)";

    // esperar a que termine animación y luego eliminar
    setTimeout(() => {
      card.remove();
      // mensaje motivador
      const noti = document.createElement("div");
      noti.textContent = "🔥 Rutina eliminada, sigue fuerte!";
      Object.assign(noti.style, {
        position: "fixed",
        bottom: "20px",
        right: "20px",
        background: "#ff4d4d",
        color: "#fff",
        padding: "12px 18px",
        borderRadius: "10px",
        fontWeight: "bold",
        transition: "all 0.5s ease",
        opacity: "0"
      });
      document.body.appendChild(noti);

      setTimeout(() => (noti.style.opacity = "1"), 100);
      setTimeout(() => noti.remove(), 3000);
    }, 600);
  });
});

// ============================
// CREAR MODAL DE EDICIÓN
// ============================
function crearModalEdicion(card) {
  const titulo = card.querySelector("strong").textContent;
  const partes = titulo.split(" - ");
  const dia = partes[0];
  const grupoEjercicio = partes[1].split(" (")[0];

  const duracionActual = card.querySelectorAll("p")[1].textContent.replace("Duración: ", "").replace(" minutos", "");
  const tipoActual = card.querySelectorAll("p")[2].textContent.replace("Tipo: ", "");
  const nombreActual = grupoEjercicio;

  // Crear overlay
  const overlay = document.createElement("div");
  overlay.className = "overlay-modal";

  // Crear modal
  const modal = document.createElement("div");
  modal.className = "modal-edicion";
  modal.innerHTML = `
    <h2>✏️ Editar Rutina</h2>
    <label>Nombre</label>
    <input type="text" id="editNombre" value="${nombreActual}" />
    <label>Duración (minutos)</label>
    <input type="number" id="editDuracion" value="${duracionActual}" />
    <label>Tipo</label>
    <input type="text" id="editTipo" value="${tipoActual}" />

    <div class="acciones-modal">
      <button id="btnGuardar" class="guardar">Guardar ✅</button>
      <button id="btnCancelar" class="cancelar">Cancelar ❌</button>
    </div>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  // Evento cancelar
  modal.querySelector("#btnCancelar").addEventListener("click", () => {
    overlay.remove();
  });

  // Evento guardar
  modal.querySelector("#btnGuardar").addEventListener("click", () => {
    const nuevoNombre = modal.querySelector("#editNombre").value;
    const nuevaDuracion = modal.querySelector("#editDuracion").value;
    const nuevoTipo = modal.querySelector("#editTipo").value;

    if (nuevoNombre && nuevaDuracion && nuevoTipo) {
      // Actualizar en pantalla
      card.querySelector("strong").textContent = `${dia} - ${nuevoNombre}`;
      card.querySelectorAll("p")[1].textContent = "Duración: " + nuevaDuracion + " minutos";
      card.querySelectorAll("p")[2].textContent = "Tipo: " + nuevoTipo;

      // Actualizar en el objeto rutinasVariadas
      if (!rutinasVariadas[grupoEjercicio]) {
        rutinasVariadas[grupoEjercicio] = [];
      }

      rutinasVariadas[grupoEjercicio][0] = {
        nombre: nuevoNombre,
        duracion: parseInt(nuevaDuracion),
        tipo: nuevoTipo,
        imagen: card.querySelector("img").src
      };

      overlay.remove();
    }
  });
}

// ============================
// CREAR MODAL DE OPCIONES
// ============================
function crearModalOpciones(card) {
  const titulo = card.querySelector("strong").textContent;
  const partes = titulo.split(" - ");
  const dia = partes[0];
  const grupoEjercicio = partes[1].split(" (")[0];

  const ejercicios = rutinasVariadas[grupoEjercicio];

  // Crear overlay
  const overlay = document.createElement("div");
  overlay.className = "overlay-modal";

  // Crear modal
  const modal = document.createElement("div");
  modal.className = "modal-edicion";
  modal.innerHTML = `
    <h2>⚡ Editar ${grupoEjercicio}</h2>
    
    <label>Elige un ejercicio</label>
    <select id="selectEjercicio">
      ${ejercicios.map((e, i) => `<option value="${i}">${e.nombre}</option>`).join("")}
    </select>

    <div class="preview">
      <img id="previewImg" src="${ejercicios[0].imagen}" alt="ejercicio" />
      <p id="previewDuracion">Duración: ${ejercicios[0].duracion} min</p>
      <p id="previewTipo">Tipo: ${ejercicios[0].tipo}</p>
    </div>

    <div class="acciones-modal">
      <button id="btnGuardar" class="guardar">Guardar ✅</button>
      <button id="btnCancelar" class="cancelar">Cancelar ❌</button>
    </div>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  // Preview dinámico
  const select = modal.querySelector("#selectEjercicio");
  const img = modal.querySelector("#previewImg");
  const duracion = modal.querySelector("#previewDuracion");
  const tipo = modal.querySelector("#previewTipo");

  select.addEventListener("change", () => {
    const elegido = ejercicios[select.value];
    img.src = elegido.imagen;
    duracion.textContent = "Duración: " + elegido.duracion + " min";
    tipo.textContent = "Tipo: " + elegido.tipo;
  });

  // Evento cancelar
  modal.querySelector("#btnCancelar").addEventListener("click", () => {
    overlay.remove();
  });

  // Evento guardar
  modal.querySelector("#btnGuardar").addEventListener("click", () => {
    const elegido = ejercicios[select.value];
    
    // Actualizar card
    card.querySelector("strong").textContent = `${dia} - ${grupoEjercicio} (${elegido.nombre})`;
    card.querySelectorAll("p")[1].textContent = "Duración: " + elegido.duracion + " minutos";
    card.querySelectorAll("p")[2].textContent = "Tipo: " + elegido.tipo;
    card.querySelector("img").src = elegido.imagen;

    overlay.remove();
  });
}

/// ============================
// BOTONES EDITAR
// ============================
document.querySelectorAll(".btn-editar").forEach(boton => {
  boton.addEventListener("click", () => {
    const card = boton.closest(".card");
    crearModalOpciones(card);
  });
});

// ============================
// DATA DE RUTINAS VARIADAS
// ============================
const rutinas = {
  "Pecho": [
    { nombre: "Press banca", img: "imagenes/press.png", duracion: "45 min", tipo: "Fuerza" },
    { nombre: "Flexiones", img: "imagenes/flexiones.png", duracion: "20 min", tipo: "Resistencia" },
    { nombre: "Aperturas", img: "imagenes/aperturas.png", duracion: "25 min", tipo: "Fuerza" }
  ],
  "Pierna": [
    { nombre: "Sentadillas", img: "imagenes/sentadillas.png", duracion: "30 min", tipo: "Fuerza" },
    { nombre: "Prensa", img: "imagenes/prensa.png", duracion: "35 min", tipo: "Fuerza" },
    { nombre: "Zancadas", img: "imagenes/zancadas.png", duracion: "25 min", tipo: "Resistencia" }
  ]
};

// ============================
// CREAR MODAL IMPACTANTE
// ============================
function crearModalOpciones(card) {
  const titulo = card.querySelector("strong").textContent;
  const grupo = titulo.split(" - ")[1].split(" (")[0];

  const ejercicios = rutinas[grupo];
  if (!ejercicios) return alert("No hay rutinas cargadas para " + grupo);

  // overlay
  const overlay = document.createElement("div");
  overlay.className = "overlay-modal";

  // modal con animación
  const modal = document.createElement("div");
  modal.className = "modal-edicion animated-modal";
  modal.innerHTML = `
    <h2>🔥 Editar rutina de <span>${grupo}</span></h2>
    <div class="carrusel-ejercicios">
      ${ejercicios.map((e, i) => `
        <div class="ejercicio-card" data-index="${i}">
          <img src="${e.img}" alt="${e.nombre}">
          <h4>${e.nombre}</h4>
          <p>${e.duracion} • ${e.tipo}</p>
        </div>
      `).join("")}
    </div>
    <div class="preview">
      <img src="${ejercicios[0].img}" alt="preview" id="preview-img">
      <h3 id="preview-nombre">${ejercicios[0].nombre}</h3>
      <p id="preview-info">${ejercicios[0].duracion} • ${ejercicios[0].tipo}</p>
    </div>
    <div class="acciones-modal">
      <button id="guardar" class="guardar">💾 Guardar</button>
      <button id="cancelar" class="cancelar">❌ Cancelar</button>
    </div>
  `;
  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  let seleccionado = 0;
  const previewImg = modal.querySelector("#preview-img");
  const previewNombre = modal.querySelector("#preview-nombre");
  const previewInfo = modal.querySelector("#preview-info");

  // animación de selección
  modal.querySelectorAll(".ejercicio-card").forEach(cardEj => {
    cardEj.addEventListener("click", () => {
      modal.querySelectorAll(".ejercicio-card").forEach(c => c.classList.remove("seleccionado"));
      cardEj.classList.add("seleccionado");
      seleccionado = cardEj.dataset.index;
      const e = ejercicios[seleccionado];

      // animación de la vista previa
      previewImg.classList.add("flip");
      setTimeout(() => {
        previewImg.src = e.img;
        previewNombre.textContent = e.nombre;
        previewInfo.textContent = `${e.duracion} • ${e.tipo}`;
        previewImg.classList.remove("flip");
      }, 400);
    });
  });

  // cancelar
  modal.querySelector("#cancelar").addEventListener("click", () => overlay.remove());

  // guardar
  modal.querySelector("#guardar").addEventListener("click", () => {
    const elegido = ejercicios[seleccionado];
    card.querySelector("strong").textContent = titulo.split(" (")[0] + ` (${elegido.nombre})`;
    card.querySelectorAll("p")[1].textContent = "Duración: " + elegido.duracion;
    card.querySelectorAll("p")[2].textContent = "Tipo: " + elegido.tipo;
    card.querySelector("img").src = elegido.img;
    overlay.remove();
  });
}

// ============================
// ESTILOS MODAL PRO CON ANIMACIÓN
// ============================
const styleModal = document.createElement("style");
styleModal.textContent = `
.overlay-modal {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.7);
  display: flex; justify-content: center; align-items: center;
  z-index: 3000;
  animation: fadeIn 0.5s ease;
}
.modal-edicion {
  background: #fff;
  border-radius: 20px;
  padding: 25px;
  width: 500px; max-width: 95%;
  box-shadow: 0 12px 30px rgba(0,0,0,0.35);
  animation: zoomIn 0.6s cubic-bezier(.68,-0.55,.27,1.55);
}
.modal-edicion h2 { text-align: center; margin-bottom: 20px; }
.modal-edicion h2 span { color: #e63946; }
.carrusel-ejercicios {
  display: flex; gap: 10px; overflow-x: auto;
  margin-bottom: 20px; padding-bottom: 10px;
}
.ejercicio-card {
  flex: 0 0 150px; background: #f9f9f9;
  padding: 10px; border-radius: 12px;
  text-align: center; cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}
.ejercicio-card img { width: 100%; height: 90px; object-fit: cover; border-radius: 10px; }
.ejercicio-card:hover { transform: translateY(-5px); box-shadow: 0 6px 15px rgba(0,0,0,0.25); }
.ejercicio-card.seleccionado { border: 3px solid #e63946; background: #ffeaea; }
.preview { text-align: center; padding: 15px; border-radius: 15px; background: #f1f1f1; }
.preview img { width: 150px; margin-bottom: 10px; transition: transform 0.4s; }
.preview img.flip { transform: rotateY(90deg); }
.acciones-modal { display: flex; justify-content: space-between; margin-top: 20px; }
.guardar, .cancelar {
  border: none; padding: 12px 20px;
  border-radius: 12px; font-weight: bold;
  font-size: 15px; cursor: pointer;
  transition: transform 0.2s, background 0.3s;
}
.guardar { background: linear-gradient(90deg,#28a745,#45d678); color: white; }
.guardar:hover { transform: scale(1.05); }
.cancelar { background: linear-gradient(90deg,#dc3545,#f37272); color: white; }
.cancelar:hover { transform: scale(1.05); }
@keyframes fadeIn { from{opacity:0;} to{opacity:1;} }
@keyframes zoomIn { from{transform:scale(0.6);} to{transform:scale(1);} }
`;
document.head.appendChild(styleModal);

// ============================
// COACH VIRTUAL IA
// ============================

// Simulación de respuestas IA
function obtenerRespuestaIA(pregunta) {
  pregunta = pregunta.toLowerCase();

  if (pregunta.includes("video")) {
    return "Aquí tienes un video rápido 🎥 para guiarte en este ejercicio. ¡Recuerda mantener la postura!";
  } else if (pregunta.includes("paso") || pregunta.includes("explica")) {
    return "Perfecto 💪 Te explico paso a paso:\n1️⃣ Colócate en la posición inicial...\n2️⃣ Mantén la espalda recta...\n3️⃣ Realiza el movimiento controlado.\n¿Quieres que te muestre un truco para mejorar la técnica?";
  } else if (pregunta.includes("sí") || pregunta.includes("dale")) {
    return "🔥 Truco del Coach IA: Exhala en la fase de esfuerzo y no bloquees la respiración. Eso aumenta tu rendimiento.";
  } else {
    return "¿Quieres que te muestre cómo hacer el ejercicio paso a paso 📝 o prefieres un video rápido 🎥?";
  }
}

// Función para crear el mini chat dentro de la tarjeta de rutina
function abrirRutina(rutinaId) {
  const rutina = document.getElementById(rutinaId);

  // Si ya existe un chat, no lo duplicamos
  if (rutina.querySelector(".chat-ia")) return;

  const chatBox = document.createElement("div");
  chatBox.classList.add("chat-ia");
  chatBox.innerHTML = `
    <div class="chat-header">🤖 Coach Virtual</div>
    <div class="chat-messages">
      <div class="msg ia">Hola, soy tu entrenador virtual. ¿Quieres que te muestre cómo hacer el ejercicio paso a paso 📝 o prefieres un video rápido 🎥?</div>
    </div>
    <div class="chat-input">
      <input type="text" placeholder="Escribe tu respuesta aquí..." />
      <button>Enviar</button>
    </div>
  `;

  rutina.appendChild(chatBox);

  const input = chatBox.querySelector("input");
  const button = chatBox.querySelector("button");
  const messages = chatBox.querySelector(".chat-messages");

  function enviarMensaje() {
    const texto = input.value.trim();
    if (texto === "") return;

    // Mensaje del usuario
    const msgUser = document.createElement("div");
    msgUser.classList.add("msg", "user");
    msgUser.textContent = texto;
    messages.appendChild(msgUser);

    // Respuesta IA
    const msgIA = document.createElement("div");
    msgIA.classList.add("msg", "ia");
    msgIA.textContent = obtenerRespuestaIA(texto);
    messages.appendChild(msgIA);

    // Scroll automático
    messages.scrollTop = messages.scrollHeight;

    input.value = "";
  }

  button.addEventListener("click", enviarMensaje);
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") enviarMensaje();
  });
}

async function ajustarConIA(feedback) {
  const rutina = JSON.parse(localStorage.getItem("rutina")) || {
    duracion: 35,
    repeticiones: 12,
    peso: 20
  };

  const prompt = `
  El usuario completó una rutina:
  - Duración: ${rutina.duracion} minutos
  - Reps: ${rutina.repeticiones}
  - Peso: ${rutina.peso} kg
  Feedback: ${feedback}

  Ajusta la rutina para la próxima sesión. 
  Devuelve en JSON con formato:
  { "duracion": X, "repeticiones": Y, "peso": Z, "mensaje": "explicación motivadora" }
  `;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer TU_API_KEY"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7
    })
  });

  const data = await response.json();
  const nuevaRutina = JSON.parse(data.choices[0].message.content);

  // Guardar y mostrar
  localStorage.setItem("rutina", JSON.stringify(nuevaRutina));
  alert(`Nueva rutina: ${nuevaRutina.duracion} min, ${nuevaRutina.repeticiones} reps, ${nuevaRutina.peso} kg.
  ${nuevaRutina.mensaje}`);
}
