document.addEventListener("DOMContentLoaded", () => {
  const o = document.getElementById("abrir_soporte"),
    e = document.getElementById("contenedor_soporte"),
    t = document.getElementById("cerrar_soporte");
  o && e && t
    ? (o.addEventListener("click", () => {
        e.classList.add("show");
      }),
      t.addEventListener("click", (n) => {
        (n.preventDefault(), e.classList.remove("show"));
      }))
    : console.error("No se encontraron los elementos necesarios en el DOM.");
});
