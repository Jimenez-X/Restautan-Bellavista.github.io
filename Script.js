// Botón de Reservar
document.getElementById("reservarBtn").addEventListener("click", () => {
  alert("📅 Gracias por tu interés. Pronto habilitaremos el sistema de reservas en línea.");
});

// Animación suave al hacer click en enlaces del menú
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function (e) {
    if (this.getAttribute("href").startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

