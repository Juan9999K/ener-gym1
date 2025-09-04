document.addEventListener("DOMContentLoaded", () => {
  const btnLogin = document.getElementById("btnLogin");

  // Crear modal al vuelo
  const modal = document.createElement("div");
  modal.innerHTML = `
    <div class="overlay">
      <div class="formulario">
        <h2>✨ Bienvenido a Ener-Gym ✨</h2>
        <input type="email" id="email" placeholder="Correo electrónico" />
        <input type="password" id="password" placeholder="Contraseña" />
        <button class="btnEntrar">Iniciar Sesión</button>
        <span class="cerrar">✖</span>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  // Ocultar modal al inicio
  modal.style.display = "none";

  // Mostrar formulario al dar clic en INICIAR SESIÓN
  btnLogin.addEventListener("click", (e) => {
    e.preventDefault();
    modal.style.display = "flex";
  });

  // Cerrar formulario
  modal.querySelector(".cerrar").addEventListener("click", () => {
    modal.style.display = "none";
  });

  // Acción del botón "Iniciar Sesión" del formulario
  modal.querySelector(".btnEntrar").addEventListener("click", () => {
    const email = modal.querySelector("#email").value;
    const password = modal.querySelector("#password").value;

    if (email === "nutri@ener-gym.com" && password === "1234") {
      
      modal.style.display = "none";

      // 👉 Aquí rediriges a la parte de rutinas de nutricionista
      window.location.href = "zona-fitness.html"; 
      // O también puedes mostrar una sección de la misma página
      // document.getElementById("seccionNutricionista").style.display = "block";
    } else {
      alert("❌ Credenciales incorrectas. Intenta de nuevo.");
    }
  });
});


document.addEventListener("DOMContentLoaded", () => { 
  const btnLogin = document.getElementById("btnLogin");
  const btnRegister = document.getElementById("btnRegister");

  // Modal de Login
  const modalLogin = document.createElement("div");
  modalLogin.innerHTML = `
    <div class="overlay">
      <div class="formulario">
        <h2>✨ Bienvenido a Ener-Gym ✨</h2>
        <input type="email" placeholder="Correo electrónico" id="loginEmail"/>
        <input type="password" placeholder="Contraseña" id="loginPass"/>
        <button class="btnEntrar">Iniciar Sesión</button>
        <span class="cerrar">✖</span>
      </div>
    </div>
  `;
  document.body.appendChild(modalLogin);
  modalLogin.style.display = "none";

  // Modal de Registro
  const modalRegister = document.createElement("div");
  modalRegister.innerHTML = `
    <div class="overlay">
      <div class="formulario">
        <h2>📝 Crear Cuenta Ener-Gym</h2>
        <input type="text" placeholder="Nombre completo" id="regName"/>
        <input type="email" placeholder="Correo electrónico" id="regEmail"/>
        <input type="password" placeholder="Contraseña" id="regPass"/>
        <select id="regRol">
          <option value="">Seleccione Rol</option>
          <option value="administrador">Administrador</option>
          <option value="instructor">Instructor</option>
          <option value="nutricionista">Nutricionista</option>
          <option value="cliente">Cliente</option>
        </select>
        <button class="btnCrear">Crear Cuenta</button>
        <span class="cerrar">✖</span>
      </div>
    </div>
  `;
  document.body.appendChild(modalRegister);
  modalRegister.style.display = "none";

  // Abrir login
  btnLogin.addEventListener("click", (e) => {
    e.preventDefault();
    modalLogin.style.display = "flex";
  });

  // Abrir registro
  btnRegister.addEventListener("click", (e) => {
    e.preventDefault();
    modalRegister.style.display = "flex";
  });

  // Cerrar modales
  modalLogin.querySelector(".cerrar").addEventListener("click", () => {
    modalLogin.style.display = "none";
  });
  modalRegister.querySelector(".cerrar").addEventListener("click", () => {
    modalRegister.style.display = "none";
  });

  // Acción Iniciar Sesión
  modalLogin.querySelector(".btnEntrar").addEventListener("click", () => {
    const email = document.getElementById("loginEmail").value;
    const pass = document.getElementById("loginPass").value;
    
    if(email && pass){
      alert(`✅ Bienvenido ${email}`);
      modalLogin.style.display = "none";
      // Aquí redirigimos al área según rol (ejemplo: nutricionista)
      window.location.href = "nutricionista.html";
    } else {
      alert("⚠️ Complete todos los campos");
    }
  });

  // Acción Crear Cuenta
  modalRegister.querySelector(".btnCrear").addEventListener("click", () => {
    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;
    const pass = document.getElementById("regPass").value;
    const rol = document.getElementById("regRol").value;

    if(name && email && pass && rol){
      alert(`🎉 Cuenta creada para ${name} como ${rol}`);
      modalRegister.style.display = "none";
      // Aquí podrías guardar en DB o LocalStorage
    } else {
      alert("⚠️ Complete todos los campos");
    }
  });
});
