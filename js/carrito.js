// Elementos
const btnVerInventario = document.getElementById('btnVerInventario');
const btnEditarSuplementos = document.getElementById('btnEditarSuplementos');
const btnAgregarSuplementos = document.getElementById('btnAgregarSuplementos');

const iconoCarrito = document.getElementById('iconoCarrito');
const contadorCarrito = document.getElementById('contadorCarrito');

const modalCarrito = document.getElementById('modalCarrito');
const contenidoCarrito = document.getElementById('contenidoCarrito');
const cerrarModal = document.querySelector('#modalCarrito .close');

// Inventario y carrito
let inventario = [
  { id: 1, nombre: "Proteína Whey", imagen: "https://via.placeholder.com/80.png?text=Whey" },
  { id: 2, nombre: "Creatina", imagen: "https://via.placeholder.com/80.png?text=Creatina" },
  { id: 3, nombre: "BCAA", imagen: "https://via.placeholder.com/80.png?text=BCAA" }
];

let carrito = [];

// Modal
cerrarModal.addEventListener('click', () => modalCarrito.style.display = 'none');
window.addEventListener('click', e => { if(e.target === modalCarrito) modalCarrito.style.display = 'none'; });

// -----------------------------
// Ver inventario
btnVerInventario.addEventListener('click', () => {
  mostrarInventarioModal("Inventario de Suplementos");
});

// Agregar suplementos
btnAgregarSuplementos.addEventListener('click', () => {
  mostrarInventarioModal("Selecciona suplementos a agregar");
});

// Función para mostrar inventario en modal
function mostrarInventarioModal(titulo) {
  let contenido = inventario.map(s => `
    <div class="suplemento-card">
      <img src="${s.imagen}" alt="${s.nombre}">
      <span>${s.nombre}</span>
      <button onclick="agregarAlCarrito(${s.id})">Agregar al carrito</button>
    </div>
  `).join('');

  contenidoCarrito.innerHTML = `<h2>${titulo}</h2>${contenido}`;
  modalCarrito.style.display = 'block';
}

// -----------------------------
// Agregar al carrito
function agregarAlCarrito(id) {
  const suplemento = inventario.find(s => s.id === id);
  if(suplemento){
    carrito.push({...suplemento});
    actualizarContador();
    mostrarContenidoCarrito();
  }
}

// -----------------------------
// Mostrar contenido del carrito
function mostrarContenidoCarrito() {
  let contenido = carrito.map((s, index) => `
    <div class="suplemento-card">
      <img src="${s.imagen}" alt="${s.nombre}">
      <span>${s.nombre}</span>
      <button onclick="editarSuplemento(${index})">Editar</button>
    </div>
  `).join('');

  contenidoCarrito.innerHTML = `<h2>Carrito de compra</h2>${contenido}`;
}

// -----------------------------
// Actualizar contador
function actualizarContador() {
  contadorCarrito.textContent = carrito.length;
}

// -----------------------------
// Abrir carrito al hacer clic en el icono
iconoCarrito.addEventListener('click', () => {
  mostrarContenidoCarrito();
  modalCarrito.style.display = 'block';
});

// -----------------------------
// Editar suplementos en carrito
btnEditarSuplementos.addEventListener('click', () => {
  if(carrito.length === 0){
    alert("El carrito está vacío. Agrega suplementos primero.");
    return;
  }

  const opciones = carrito.map((s, index) => `
    <div class="suplemento-card">
      <img src="${s.imagen}" alt="${s.nombre}">
      <span>${s.nombre}</span>
      <button onclick="editarSuplemento(${index})">Editar este</button>
    </div>
  `).join('');

  contenidoCarrito.innerHTML = `<h2>Selecciona el suplemento a corregir</h2>${opciones}`;
  modalCarrito.style.display = 'block';
});

function editarSuplemento(index) {
  const opciones = inventario.map(s => `
    <div class="suplemento-card">
      <img src="${s.imagen}" alt="${s.nombre}">
      <span>${s.nombre}</span>
      <button onclick="reemplazarSuplemento(${index}, ${s.id})">Seleccionar</button>
    </div>
  `).join('');

  contenidoCarrito.innerHTML = `<h2>Selecciona el suplemento correcto</h2>${opciones}`;
}

// -----------------------------
// Reemplazar suplemento en carrito
function reemplazarSuplemento(index, idNuevo) {
  const nuevo = inventario.find(s => s.id === idNuevo);
  carrito[index] = {...nuevo};
  actualizarContador();
  mostrarContenidoCarrito();
}

// ============================
// ESTILOS FUTURISTAS IA
// ============================
const styleIA = document.createElement("style");
styleIA.textContent = `
.overlay-ia {
  position: fixed; inset: 0;
  background: radial-gradient(circle at center, rgba(0,255,255,0.15), rgba(0,0,0,0.95));
  display: flex; justify-content: center; align-items: center;
  color: cyan; font-family: monospace; text-align: center;
  z-index: 99999; animation: fadeIn 0.5s;
}
.overlay-ia-content {
  background: rgba(0, 20, 40, 0.9);
  border: 2px solid cyan;
  padding: 20px; border-radius: 16px;
  box-shadow: 0 0 20px cyan;
  max-width: 500px;
  line-height: 1.5;
  animation: pulse 2s infinite;
}
@keyframes fadeIn { from {opacity: 0;} to {opacity: 1;} }
@keyframes pulse {
  0% { box-shadow: 0 0 10px cyan; }
  50% { box-shadow: 0 0 25px cyan; }
  100% { box-shadow: 0 0 10px cyan; }
}
`;
document.head.appendChild(styleIA);

// ============================
// BASE DE "IA"
// ============================
const iaSugerencias = {
  "Proteína Whey": "💪 Recomendada para ganar masa muscular. Rica en aminoácidos esenciales.",
  "Creatina": "⚡ Aumenta tu fuerza, explosividad y rendimiento en entrenamientos intensos.",
  "BCAA": "🥤 Reduce la fatiga y acelera la recuperación después de rutinas exigentes."
};

// ============================
// FUNCIÓN PARA MOSTRAR PANEL IA
// ============================
function mostrarIA(nombreSuplemento) {
  const mensaje = iaSugerencias[nombreSuplemento] || "🤖 Aún no tengo datos sobre este suplemento.";

  // Crear overlay
  const overlay = document.createElement("div");
  overlay.className = "overlay-ia";

  overlay.innerHTML = `
    <div class="overlay-ia-content">
      <h2>🤖 Asistente IA</h2>
      <p><b>${nombreSuplemento}</b></p>
      <p>${mensaje}</p>
      <button style="
        margin-top:15px; padding:10px 20px; border:none;
        background:cyan; color:black; border-radius:8px;
        cursor:pointer; font-weight:bold;
      ">Entendido ✅</button>
    </div>
  `;

  document.body.appendChild(overlay);

  // Botón cerrar
  overlay.querySelector("button").addEventListener("click", () => {
    overlay.remove();
  });
}

// ============================
// INTEGRAR IA EN EL FLUJO
// ============================

// Cuando agregas al carrito, la IA aparece
function agregarAlCarrito(id) {
  const suplemento = inventario.find(s => s.id === id);
  if(suplemento){
    carrito.push({...suplemento});
    actualizarContador();
    mostrarContenidoCarrito();
    mostrarIA(suplemento.nombre); // IA futurista aparece aquí
  }
}

// También puedes llamarla en editar
function editarSuplemento(index) {
  const opciones = inventario.map(s => `
    <div class="suplemento-card">
      <img src="${s.imagen}" alt="${s.nombre}">
      <span>${s.nombre}</span>
      <button onclick="reemplazarSuplemento(${index}, ${s.id}); mostrarIA('${s.nombre}')">Seleccionar</button>
    </div>
  `).join('');

  contenidoCarrito.innerHTML = `<h2>Selecciona el suplemento correcto</h2>${opciones}`;
}
