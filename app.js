const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const apellido = document.getElementById("apellido").value;
  const mail = document.getElementById("mail").value;
  const telefono = document.getElementById("telefono").value;
  const mensaje = document.getElementById("mensaje").value;

  const texto = `
Hola Marcelo Barreto Propiedades 👋

Nueva consulta desde la web:

Nombre: ${nombre}
Apellido: ${apellido}
Mail: ${mail}
Teléfono: ${telefono}

Consulta:
${mensaje}
`;

  const url = `https://wa.me/543435406885?text=${encodeURIComponent(texto)}`;

  window.open(url, "_blank");

});

document.querySelectorAll(".nav-links a").forEach(link => {

  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });

});