
document.addEventListener("DOMContentLoaded", () => {
  const itemsPorPagina = 8; // tarjetas por página
  const contenedorLista = document.querySelector('.lista-usuarios');
  const contenedorPaginacion = document.querySelector('.paginacion');

  // Toma el input y el botón del buscador (con id o por la clase .buscador)
  const inputBuscador =
    document.querySelector('#buscador') ||
    document.querySelector('.buscador input');
  const btnBuscar =
    document.querySelector('#btnBuscar') ||
    document.querySelector('.buscador button');

  // ---------- Nombres de personas (solo nombres, como pediste) ----------
  const nombres = [
    "Juan Trujillo","Daniela Gómez","Camilo Triana","Andrés Bernal",
    "Melanie Ramos","Fabián Torres","Andrea Cruz","Camilo Sandoval",
    "Valentina Ríos","Mateo Rodríguez","Laura Fernández","Diego Cárdenas",
    "Isabela López","Santiago Torres","Paula Méndez","Felipe Herrera",
    "Natalia Duarte","Julián Castro","Lucía Ramírez","Tomás Vargas",
    "Mariana Cifuentes","David Rojas","Gabriela Morales","Samuel Reyes",
    "Camila Navarro","Esteban Muñoz","Carolina Silva","Martín Gutiérrez",
    "Alejandra Pérez","Cristian Rincón","Lorena Fajardo","José Maldonado",
    "Ana Beltrán","Ricardo Paredes","Fernanda León","Luis Córdoba",
    "Ángela Duarte","Mauricio Patiño","Catalina Lozano","Hernán Aguirre",
    "Juliana Vargas","Óscar Contreras","Mónica Pardo","Pedro Salazar",
    "Tatiana Niño","Sebastián Mora","Adriana Torres","Andrés Quintero",
    "Camila Guevara","Felipe Salinas","Gloria Ruiz","Roberto Castillo",
    "Sofía Cabrera","Emilio Duarte","Pablo Lozano","Karol Jiménez",
    "Iván Serrano","Eliana Rueda","Nicolás Peña","Luisa Martínez"
  ];

  // Construimos las cards a partir de los nombres
  const DATA = nombres.map(nombre => `
    <div class="usuario-card">
      <i class="fas fa-user"></i>
      <h4>${nombre}</h4>
      <button>Editar</button>
      <button>Eliminar</button>
    </div>
  `);

  let paginaActual = 1;
  let filtrados = [...DATA]; // arreglo que se filtra con el buscador

  // -------- Render de tarjetas --------
  function renderLista(page) {
    const start = (page - 1) * itemsPorPagina;
    const end = start + itemsPorPagina;
    const slice = filtrados.slice(start, end);

    if (slice.length > 0) {
      contenedorLista.innerHTML = slice.join('');
    } else {
      contenedorLista.innerHTML =
        `<p style="text-align:center;font-weight:600;margin:20px 0;">
           No se encontró ningún usuario
         </p>`;
    }
  }

  // -------- Botón helper --------
  function crearBoton(texto, { disabled=false, activo=false, onClick=null }={}) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.innerHTML = texto;
    if (disabled) btn.disabled = true;
    if (activo) btn.classList.add('activo');
    if (onClick) btn.addEventListener('click', onClick);
    return btn;
  }

  // -------- Render de paginación --------
  function renderPaginacion() {
    const totalPaginas = Math.ceil(filtrados.length / itemsPorPagina);
    contenedorPaginacion.innerHTML = '';

    if (totalPaginas === 0) return; // sin resultados → no mostrar paginación

    // Anterior
    contenedorPaginacion.appendChild(
      crearBoton('<i class="fas fa-arrow-left"></i> Anterior', {
        disabled: paginaActual === 1,
        onClick: () => { if (paginaActual > 1) { paginaActual--; actualizar(); } }
      })
    );

    // Números de página (compacto con "…")
    const pages = [];
    if (totalPaginas <= 7) {
      for (let i = 1; i <= totalPaginas; i++) pages.push(i);
    } else {
      if (paginaActual <= 3) {
        pages.push(1,2,3,4,'…', totalPaginas);
      } else if (paginaActual >= totalPaginas - 2) {
        pages.push(1,'…', totalPaginas-3, totalPaginas-2, totalPaginas-1, totalPaginas);
      } else {
        pages.push(1,'…', paginaActual-1, paginaActual, paginaActual+1,'…', totalPaginas);
      }
    }

    pages.forEach(p => {
      if (p === '…') {
        const span = document.createElement('span');
        span.textContent = '...';
        contenedorPaginacion.appendChild(span);
      } else {
        contenedorPaginacion.appendChild(
          crearBoton(String(p), {
            activo: p === paginaActual,
            onClick: () => { paginaActual = p; actualizar(); }
          })
        );
      }
    });

    // Siguiente
    contenedorPaginacion.appendChild(
      crearBoton('Siguiente <i class="fas fa-arrow-right"></i>', {
        disabled: paginaActual === totalPaginas,
        onClick: () => { if (paginaActual < totalPaginas) { paginaActual++; actualizar(); } }
      })
    );
  }

  function actualizar() {
    renderLista(paginaActual);
    renderPaginacion();
  }

  // -------- Buscador (input y botón) --------
  function ejecutarBusqueda() {
    const texto = (inputBuscador?.value || '').trim().toLowerCase();
    filtrados = DATA.filter(card => card.toLowerCase().includes(texto));
    paginaActual = 1;
    actualizar();
  }

  if (inputBuscador) {
    // filtra mientras escribes
    inputBuscador.addEventListener("input", ejecutarBusqueda);
    // o al presionar Enter
    inputBuscador.addEventListener("keydown", (e) => {
      if (e.key === "Enter") ejecutarBusqueda();
    });
  }
  if (btnBuscar) btnBuscar.addEventListener("click", ejecutarBusqueda);

  // Primera carga
  actualizar();
});
