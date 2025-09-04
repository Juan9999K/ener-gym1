// ---------- SLIDER AUTOMÁTICO ----------
let slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function changeSlide() {
  slides.forEach((s, i) => {
    s.classList.remove("active");
    if (i === currentSlide) s.classList.add("active");
  });
  currentSlide = (currentSlide + 1) % slides.length;
}
setInterval(changeSlide, 4000); // cambia cada 4 segundos

// ---------- SCROLL REVEAL (animación al bajar) ----------
function revealOnScroll() {
  let reveals = document.querySelectorAll(".reveal");
  for (let r of reveals) {
    let windowHeight = window.innerHeight;
    let revealTop = r.getBoundingClientRect().top;
    if (revealTop < windowHeight - 50) {
      r.classList.add("active");
    }
  }
}
window.addEventListener("scroll", revealOnScroll);

// ---------- CONTADORES NUMÉRICOS ANIMADOS ----------
function animateCounters() {
  let counters = document.querySelectorAll("[data-target]");
  counters.forEach(counter => {
    let updateCount = () => {
      let target = +counter.getAttribute("data-target");
      let count = +counter.innerText.replace(/\D/g, ""); // limpia números
      let increment = target / 200;

      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(updateCount, 20);
      } else {
        counter.innerText = target;
      }
    };
    updateCount();
  });
}
window.addEventListener("scroll", animateCounters);

// ---------- MODO OSCURO / CLARO ----------
let darkBtn = document.createElement("button");
darkBtn.innerText = "🌙";
darkBtn.style.position = "fixed";
darkBtn.style.bottom = "20px";
darkBtn.style.left = "20px";
darkBtn.style.padding = "10px 15px";
darkBtn.style.fontSize = "18px";
darkBtn.style.borderRadius = "50%";
darkBtn.style.border = "none";
darkBtn.style.cursor = "pointer";
darkBtn.style.background = "#4dafff";
darkBtn.style.color = "#fff";
darkBtn.style.boxShadow = "0 0 15px rgba(77,175,255,0.6)";
document.body.appendChild(darkBtn);

darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  if (document.body.classList.contains("light-mode")) {
    darkBtn.innerText = "☀️";
    document.body.style.background = "#f9fafb";
    document.body.style.color = "#0f172a";
  } else {
    darkBtn.innerText = "🌙";
    document.body.style.background = "#0f172a";
    document.body.style.color = "#e2e8f0";
  }
});

// ---------- CHATBOT BÁSICO (IA SIMULADA) ----------
let chatBtn = document.createElement("div");
chatBtn.innerText = "🤖";
chatBtn.style.position = "fixed";
chatBtn.style.bottom = "20px";
chatBtn.style.right = "20px";
chatBtn.style.fontSize = "22px";
chatBtn.style.padding = "12px 15px";
chatBtn.style.borderRadius = "50%";
chatBtn.style.background = "#4dafff";
chatBtn.style.color = "#fff";
chatBtn.style.cursor = "pointer";
chatBtn.style.boxShadow = "0 0 15px rgba(77,175,255,0.6)";
document.body.appendChild(chatBtn);

let chatWindow = document.createElement("div");
chatWindow.style.position = "fixed";
chatWindow.style.bottom = "80px";
chatWindow.style.right = "20px";
chatWindow.style.width = "280px";
chatWindow.style.height = "350px";
chatWindow.style.background = "#1e293b";
chatWindow.style.color = "#fff";
chatWindow.style.borderRadius = "12px";
chatWindow.style.padding = "10px";
chatWindow.style.boxShadow = "0 0 25px rgba(77,175,255,0.6)";
chatWindow.style.display = "none";
chatWindow.innerHTML = `
  <h3 style="text-align:center;color:#4dafff;">Coach IA</h3>
  <div id="chat-messages" style="height:230px;overflow-y:auto;margin-bottom:10px;"></div>
  <input id="chat-input" type="text" placeholder="Escribe aquí..." 
    style="width:100%;padding:8px;border-radius:6px;border:none;">
`;
document.body.appendChild(chatWindow);

chatBtn.addEventListener("click", () => {
  chatWindow.style.display = chatWindow.style.display === "none" ? "block" : "none";
});

let chatInput = chatWindow.querySelector("#chat-input");
let chatMessages = chatWindow.querySelector("#chat-messages");

chatInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && chatInput.value.trim() !== "") {
    let msg = document.createElement("p");
    msg.textContent = "Tú: " + chatInput.value;
    chatMessages.appendChild(msg);

    let botMsg = document.createElement("p");
    botMsg.style.color = "#4dafff";

    if (chatInput.value.toLowerCase().includes("rutina")) {
      botMsg.textContent = "🤖 Coach IA: Te recomiendo 3 series de sentadillas + 15 flexiones 💪";
    } else if (chatInput.value.toLowerCase().includes("dieta")) {
      botMsg.textContent = "🤖 Coach IA: Incluye más proteína magra y vegetales 🥗";
    } else {
      botMsg.textContent = "🤖 Coach IA: Estoy aquí para motivarte. ¡Sigue adelante! 🚀";
    }
    chatMessages.appendChild(botMsg);

    chatMessages.scrollTop = chatMessages.scrollHeight;
    chatInput.value = "";
  }
});
