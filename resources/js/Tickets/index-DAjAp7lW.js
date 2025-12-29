function l(t) {
  const o = {
    mantenimientoInterno: "toRight",
    mantenimientoExterno: "toLeft",
    tickets: "none",
    tecnologiaInterno: "toRight",
    tecnologiaExterno: "toLeft",
    lostFound: "none",
    glitch: "none",
  }[t];
  if (o === "none") return;
  const n = document.querySelectorAll(".tab-content"),
    e = document.querySelector(".selector"),
    c = document.querySelectorAll(".option");
  if (!n || !e) {
    console.error("Elemento no encontrado en el DOM");
    return;
  }
  const r = document.querySelector(`[data-target="${t}"]`);
  (a(),
    c.forEach((i) => i.classList.remove("selected")),
    r.classList.add("selected"),
    e.classList.remove("toLeft", "toRight"),
    e.classList.add(o),
    n.forEach((i) => {
      (i.classList.remove("active"), (i.textContent = ""));
    }));
}
function d(t, s, o, n, e) {
  const c = {
    mantenimientoExterno: "/tickets/api/mantenimiento",
    mantenimientoInterno: "/mantenimiento/api/tickets",
    tickets: "/tickets/api",
    tecnologiaInterno: "/tecnologia/api/tickets",
    tecnologiaExterno: "/tickets/api/tecnologia",
    lostFound: "/lost-found/api/tickets",
    glitch: "/glitch/api/tickets",
  }[t];
  return e
    ? `${c}?searchTerm=${s}&fechaInicio=${o}&fechaFin=${n}&states=${e}`
    : `${c}?searchTerm=${s}&fechaInicio=${o}&fechaFin=${n}`;
}
const a = () => {
  const t = document.querySelector(".selected-status");
  t && t.classList.remove("selected-status");
};
function u() {
  const t = document.getElementById("filtroFecha");
  t && (t.style.display = "none");
}
export { u as a, d as b, l as o, a as r };
