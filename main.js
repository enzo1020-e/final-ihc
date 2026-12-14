// ===== Conecta Empleo - interacciones (IA simulada) =====

// Mensaje corto de confirmación (retroalimentación)
function mostrarMensaje(texto) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = texto;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

// Botones de la caja de IA: ¿Por qué? / Aceptar / Descartar
document.querySelectorAll(".ia-box").forEach((caja) => {
  const porQue = caja.querySelector(".btn-porque");
  const aceptar = caja.querySelector(".btn-aceptar");
  const descartar = caja.querySelector(".btn-descartar");
  const explicacion = caja.querySelector(".ia-explicacion");

  if (porQue && explicacion) {
    porQue.addEventListener("click", () => explicacion.classList.toggle("oculto"));
  }
  if (aceptar) {
    aceptar.addEventListener("click", () => mostrarMensaje("Sugerencia aceptada ✓"));
  }
  if (descartar) {
    descartar.addEventListener("click", () => {
      caja.classList.add("oculto");
      mostrarMensaje("Sugerencia descartada");
    });
  }
});

// Guardar oferta (corazón)
document.querySelectorAll(".guardar").forEach((boton) => {
  boton.addEventListener("click", () => {
    const guardado = boton.textContent === "♥";
    boton.textContent = guardado ? "♡" : "♥";
    mostrarMensaje(guardado ? "Oferta quitada" : "Oferta guardada ♥");
  });
});

// Botón Postular
document.querySelectorAll(".btn-postular").forEach((boton) => {
  boton.addEventListener("click", () => mostrarMensaje("Postulación enviada ✓"));
});

// Chips de filtro
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => chip.classList.toggle("activo"));
});

// Accesibilidad: tamaño de letra y alto contraste
let tamano = 16;
const masGrande = document.getElementById("letra-mas");
const masChica = document.getElementById("letra-menos");
const contraste = document.getElementById("contraste");

if (masGrande) {
  masGrande.addEventListener("click", () => {
    tamano = Math.min(tamano + 2, 26);
    document.body.style.fontSize = tamano + "px";
  });
}
if (masChica) {
  masChica.addEventListener("click", () => {
    tamano = Math.max(tamano - 2, 14);
    document.body.style.fontSize = tamano + "px";
  });
}
if (contraste) {
  contraste.addEventListener("click", () => document.body.classList.toggle("alto-contraste"));
}

// Asistente de voz simulado
const mic = document.getElementById("mic");
const estadoVoz = document.getElementById("estado-voz");
const cancelarVoz = document.getElementById("cancelar-voz");
let temporizador = null;

if (mic && estadoVoz) {
  mic.addEventListener("click", () => {
    estadoVoz.textContent = "Escuchando...";
    temporizador = setTimeout(() => {
      estadoVoz.textContent = "Asistente: Tu postulación está en revisión. ¿Quieres que te avise cuando cambie?";
    }, 2000);
  });
}
if (cancelarVoz && estadoVoz) {
  cancelarVoz.addEventListener("click", () => {
    clearTimeout(temporizador);
    estadoVoz.textContent = "Asistente cancelado.";
  });
}

// Quién ve mis documentos (privacidad)
const privacidad = document.getElementById("btn-privacidad");
if (privacidad) {
  privacidad.addEventListener("click", () =>
    mostrarMensaje("Solo las empresas a las que postulas ven tus documentos")
  );
}
