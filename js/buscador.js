document.addEventListener("DOMContentLoaded", () => {
  const itemsPorPagina = 8; // cantidad de usuarios por página
  const contenedorLista = document.querySelector('.lista-usuarios');
  const contenedorPaginacion = document.querySelector('.paginacion');
  const buscador = document.querySelector('#buscador'); // input del buscador

  // 🔹 Lista de nombres ficticios
  const nombres = [
    "Juan Trujillo", "Daniela Gómez", "Camilo Triana", "Andrés Bernal",
    "Melanie Ramos", "Fabián Torres", "Andrea Cruz", "Camilo Sandoval",
    "Valentina Ríos", "Mateo Rodríguez", "Laura Fernández", "Diego Cárdenas",
    "Isabella López", "Santiago Torres", "Paula Méndez", "Felipe Herrera",
    "Natalia Duarte", "Julián Castro", "Lucía Ramírez", "Tomás Vargas",
    "Mariana Cifuentes", "David Rojas", "Gabriela Morales", "Samuel Reyes",
    "Camila Navarro", "Esteban Muñoz", "Carolina Silva", "Martín Gutiérrez",
    "Alejandra Pérez", "Cristian Rincón", "Lorena Fajardo", "José Maldonado",
    "Ana Beltrán", "Ricardo Paredes", "Fernanda León", "Luis Córdoba",
    "Angela Duarte", "Mauricio Patiño", "Catalina Lozano", "Hernán Aguirre",
    "Juliana Vargas", "Oscar Contreras", "Mónica Pardo", "Pedro Salazar",
    "Tatiana Niño", "Sebastián Mora", "Adriana Torres", "Andrés Quintero",
    "Camila Guevara", "Felipe Salinas", "Gloria Ruiz", "Roberto Castillo"
  ];

  // 🔹 Construimos las cards a partir de los nombres
  const DATA = nombres.map(nombre => `
    <div class="usuario-card">
      <i class="fas fa-user"></i>
      <h4>${nombre}</h4>
      <button>Editar</button>
      <button>Eliminar</button>
    </div>
  `);

  let paginaActual = 1;
  let filtrados = [...DATA]; // copia inicial de todos los usuarios

  // Renderiza la lista de usuarios por página
  function renderLista(page) {
    const start = (page - 1) * itemsPorPagina;
    const end = start + itemsPorPagina;
    const slice = filtrados.slice(start, end);

    if (slice.length > 0) {
      contenedorLista.innerHTML = slice.join('');
    } else {
      contenedorLista.innerHTML = `<p style="text-align:center; font-weight:bold; margin-top:20px;">No se encontró ningún usuario</p>`;
    }
  }

  // Crear un botón de paginación
  function crearBoton(texto, { disabled=false, activo=false, onClick=null }={}) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.innerHTML = texto;
    if (disabled) btn.disabled = true;
    if (activo) btn.classList.add('activo');
    if (onClick) btn.addEventListener('click', onClick);
    return btn;
  }

  // Renderiza los botones de paginación
  function renderPaginacion() {
    const totalPaginas = Math.ceil(filtrados.length / itemsPorPagina);
    contenedorPaginacion.innerHTML = '';

    if (totalPaginas === 0) return; // si no hay usuarios, no muestra paginación

    // Botón Anterior
    contenedorPaginacion.appendChild(
      crearBoton('<i class="fas fa-arrow-left"></i> Anterior', {
        disabled: paginaActual === 1,
        onClick: () => { if (paginaActual > 1) { paginaActual--; actualizar(); } }
      })
    );

    // Números de página
    const pages = [];
    if (totalPaginas <= 7) {
      for (let i = 1; i <= totalPaginas; i++) pages.push(i);
    } else {
      if (paginaActual <= 3) {
        pages.push(1, 2, 3, 4, '…', totalPaginas);
      } else if (paginaActual >= totalPaginas - 2) {
        pages.push(1, '…', totalPaginas-3, totalPaginas-2, totalPaginas-1, totalPaginas);
      } else {
        pages.push(1, '…', paginaActual-1, paginaActual, paginaActual+1, '…', totalPaginas);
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

    // Botón Siguiente
    contenedorPaginacion.appendChild(
      crearBoton('Siguiente <i class="fas fa-arrow-right"></i>', {
        disabled: paginaActual === totalPaginas,
        onClick: () => { if (paginaActual < totalPaginas) { paginaActual++; actualizar(); } }
      })
    );
  }

  // Refresca lista y paginación
  function actualizar() {
    renderLista(paginaActual);
    renderPaginacion();
  }

  // 🔎 Filtrado de usuarios con buscador
  buscador.addEventListener("input", (e) => {
    const texto = e.target.value.toLowerCase();
    filtrados = DATA.filter(card => card.toLowerCase().includes(texto));
    paginaActual = 1; // reinicia a la página 1 cuando se filtra
    actualizar();
  });

  // Inicializa
  actualizar();
});
