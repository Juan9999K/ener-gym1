document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.lista-usuarios button').forEach(boton => {
    if (boton.textContent.trim() === 'Editar') {
      boton.addEventListener('click', () => {
        const usuarioCard = boton.parentElement;
        const nombreActual = usuarioCard.querySelector('h4').textContent;
        const celularActual = usuarioCard.getAttribute('data-celular') || '';
        const correoActual = usuarioCard.getAttribute('data-correo') || '';

        // Crear modal
        const modal = document.createElement('div');
        modal.style.position = 'fixed';
        modal.style.top = '0';
        modal.style.left = '0';
        modal.style.width = '100%';
        modal.style.height = '100%';
        modal.style.backgroundColor = 'rgba(0,0,0,0.6)';
        modal.style.display = 'flex';
        modal.style.justifyContent = 'center';
        modal.style.alignItems = 'center';
        modal.style.zIndex = '1000';
        modal.style.opacity = '0';
        modal.style.transition = 'opacity 0.3s ease';

        // Forzar reflow para animación
        setTimeout(() => modal.style.opacity = '1', 10);

        const contenido = document.createElement('div');
        contenido.style.background = '#fff';
        contenido.style.padding = '25px 30px';
        contenido.style.borderRadius = '12px';
        contenido.style.textAlign = 'center';
        contenido.style.minWidth = '320px';
        contenido.style.maxWidth = '400px';
        contenido.style.boxShadow = '0 10px 25px rgba(0,0,0,0.3)';
        contenido.style.transform = 'translateY(-50px)';
        contenido.style.transition = 'transform 0.3s ease';

        setTimeout(() => contenido.style.transform = 'translateY(0)', 10);

        contenido.innerHTML = `
          <h3 style="margin-bottom:15px; color:#ff6600;">Editar Usuario</h3>
          <input type="text" id="nombreEditar" placeholder="Nombre" value="${nombreActual}" style="width: 90%; padding:8px; margin-bottom:8px; border-radius:6px; border:1px solid #ccc;">
          <input type="text" id="celularEditar" placeholder="Celular" value="${celularActual}" style="width: 90%; padding:8px; margin-bottom:8px; border-radius:6px; border:1px solid #ccc;">
          <input type="email" id="correoEditar" placeholder="Correo electrónico" value="${correoActual}" style="width: 90%; padding:8px; margin-bottom:15px; border-radius:6px; border:1px solid #ccc;">
          <div style="display:flex; justify-content:space-around;">
            <button id="guardar" style="background:#ff6600; color:white; padding:8px 16px; border:none; border-radius:6px; cursor:pointer; font-weight:bold;">Guardar</button>
            <button id="cerrar" style="background:#ccc; color:#333; padding:8px 16px; border:none; border-radius:6px; cursor:pointer;">Cancelar</button>
          </div>
        `;

        modal.appendChild(contenido);
        document.body.appendChild(modal);

        // Guardar cambios
        contenido.querySelector('#guardar').addEventListener('click', () => {
          const nuevoNombre = contenido.querySelector('#nombreEditar').value;
          const nuevoCelular = contenido.querySelector('#celularEditar').value;
          const nuevoCorreo = contenido.querySelector('#correoEditar').value;

          usuarioCard.querySelector('h4').textContent = nuevoNombre;
          usuarioCard.setAttribute('data-celular', nuevoCelular);
          usuarioCard.setAttribute('data-correo', nuevoCorreo);

          // Tooltip para visualizar los datos
          usuarioCard.title = `Celular: ${nuevoCelular}\nCorreo: ${nuevoCorreo}`;

          // Animación de salida
          modal.style.opacity = '0';
          contenido.style.transform = 'translateY(-50px)';
          setTimeout(() => document.body.removeChild(modal), 300);
        });

        // Cerrar modal
        contenido.querySelector('#cerrar').addEventListener('click', () => {
          modal.style.opacity = '0';
          contenido.style.transform = 'translateY(-50px)';
          setTimeout(() => document.body.removeChild(modal), 300);
        });
      });
    }
  });
});
document.addEventListener('DOMContentLoaded', () => {
  // Seleccionamos todos los botones de eliminar
  document.querySelectorAll('.lista-usuarios button').forEach(boton => {
    if (boton.textContent.trim() === 'Eliminar') {
      boton.addEventListener('click', () => {
        const usuarioCard = boton.parentElement;

        // Confirmación profesional
        const confirmar = confirm(`¿Deseas eliminar a ${usuarioCard.querySelector('h4').textContent}?`);
        if (confirmar) {
          usuarioCard.remove(); // Elimina el elemento del DOM
        }
      });
    }
  });
});


