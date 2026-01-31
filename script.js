function agendarCita() {
    alert("Gracias por tu interés. Contáctanos para agendar tu cita.");
}

const form = document.getElementById("contactForm");
const mensaje = document.getElementById("mensajeConfirmacion");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    mensaje.textContent = "✅ Tu mensaje ha sido enviado. Nos pondremos en contacto contigo pronto.";
    form.reset();
});
