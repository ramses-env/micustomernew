document.addEventListener("DOMContentLoaded", C);
function C() {
  function a(e) {
    const r = e.target,
      t = /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]*$/,
      n = String.fromCharCode(e.which);
    (r.value.length === 0 &&
      /[a-z]/.test(n) &&
      ((r.value = n.toUpperCase()), e.preventDefault()),
      t.test(n) || e.preventDefault());
  }
  function l(e) {
    const r = /^[0-9]*$/,
      t = String.fromCharCode(e.which);
    (r.test(t) || e.preventDefault(),
      e.target.value.length >= 8 && e.preventDefault());
  }
  function o(e) {
    const r = e.target,
      t = String.fromCharCode(e.which);
    if (!/^[0-9.]$/.test(t)) {
      e.preventDefault();
      return;
    }
    if (t === "." && r.value.includes(".")) {
      e.preventDefault();
      return;
    }
    r.value.length >= 8 && t !== "Backspace" && t !== "." && e.preventDefault();
  }
  function c(e) {
    const r = e.target,
      t = String.fromCharCode(e.which),
      n = /^[A-Za-z0-9\s]*$/;
    if (r.value.length === 0) {
      if (/[a-z]/.test(t)) {
        ((r.value = t.toUpperCase()), e.preventDefault());
        return;
      }
      if (!/^[A-Za-z0-9]$/.test(t)) {
        e.preventDefault();
        return;
      }
    }
    n.test(t) || e.preventDefault();
  }
  function d(e) {
    const r = /^[A-Za-z0-9@$!%*#?&]*$/,
      t = String.fromCharCode(e.which);
    if (!r.test(t)) {
      e.preventDefault();
      return;
    }
    const i = e.target.value + t;
    if (i.length > 8) {
      e.preventDefault();
      return;
    }
    const h = /[A-Z]/.test(i),
      p = /[a-z]/.test(i),
      m = /\d/.test(i),
      g = /[@$!%*#?&]/.test(i);
    i.length === 8 &&
      ((h && p && m && g) ||
        (e.preventDefault(),
        alert(
          "La contraseña debe contener al menos una mayúscula, una minúscula, un número y un carácter especial.",
        )));
  }
  function f(e) {
    const r = /^[a-z.]*$/,
      t = String.fromCharCode(e.which);
    if (
      (/[A-Z]/.test(t) &&
        ((e.target.value += t.toLowerCase()), e.preventDefault()),
      t === "." && e.target.value.includes("."))
    ) {
      e.preventDefault();
      return;
    }
    r.test(t) || e.preventDefault();
  }
  function s(e) {
    const r = e.target;
    let t = r.value.replace(/[^0-9]/g, "");
    t.length > 2 && (t = t.slice(0, 2));
    const n = parseInt(t, 10);
    (n > 60 ? (t = "60") : (n < 1 || isNaN(n)) && (t = ""), (r.value = t));
  }
  const u = document.getElementById("tiempoEtiqueta");
  (u &&
    (u.addEventListener("input", s),
    u.addEventListener("keypress", function (e) {
      const r = String.fromCharCode(e.which);
      /^[0-9]$/.test(r) || e.preventDefault();
    })),
    [
      { id: "nombre", handler: a },
      { id: "apPaternoUsuario", handler: a },
      { id: "apMaternoUsuario", handler: a },
      { id: "userUsuario", handler: f },
      { id: "contraseñaUsuario", handler: d },
      { id: "codigoUsuario", handler: l },
      { id: "tiempoEtiqueta", handler: s },
      { id: "nombreEtiqueta", handler: a },
      { id: "nombre_departamento", handler: a },
      { id: "nombreArea", handler: a },
      { id: "nombreHL", handler: c },
      { id: "cantidadPresupuestoGlitch", handler: o },
      { id: "nombreUnidad", handler: a },
      { id: "nombreHuespedTicket", handler: a },
      { id: "nombreAnfitrionLyf", handler: a },
      { id: "entregadoPorLyf", handler: a },
      { id: "destinatarioLyf", handler: a },
      { id: "nombreHuesped", handler: a },
      { id: "ingresosGlitch", handler: o },
      { id: "anfitrionGlitch", handler: a },
      { id: "costosGlitch", handler: o },
    ].forEach((e) => {
      const r = document.getElementById(e.id);
      r && r.addEventListener("keypress", e.handler);
    }));
}
