document.addEventListener("DOMContentLoaded", D);
function D() {
  const a = document.getElementById("toggleSwitch"),
    r = document.getElementById("eventoProgramado"),
    o = document.getElementById("fecha_programada"),
    d = document.getElementById("hora_programada"),
    l = document.getElementById("minuto"),
    c = document.getElementById("unidadesCheckboxes"),
    p = document.getElementById("activeAccess"),
    u = document.getElementById("rol"),
    C = () => {
      const e = new Date(),
        t = {
          timeZone: "America/Mexico_City",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        },
        f = new Intl.DateTimeFormat("es-MX", t)
          .format(e)
          .slice(0, 10)
          .split("/"),
        g = f[2] + "-" + f[1] + "-" + f[0],
        v = e.getHours(),
        y = e.getMinutes();
      ((d.innerHTML = ""), (l.innerHTML = ""));
      for (let h = 0; h < 24; h++) {
        const s = document.createElement("option");
        ((s.value = h),
          (s.textContent = String(h).padStart(2, "0")),
          o.value === g && h < v && (s.disabled = !0),
          d.appendChild(s));
      }
      const L = () => {
        l.innerHTML = "";
        const h = parseInt(d.value, 10);
        for (let s = 0; s < 60; s++) {
          const E = document.createElement("option");
          ((E.value = s),
            (E.textContent = String(s).padStart(2, "0")),
            o.value === g && h === v && s < y && (E.disabled = !0),
            l.appendChild(E));
        }
      };
      (o.value === g && d.addEventListener("change", L),
        (d.value = v),
        L(),
        (l.value = y));
    };
  if ((o && o.addEventListener("change", C), u)) {
    const e = document.getElementById("accesos"),
      n = () => {
        u.value === "1"
          ? (e.style.display = "none")
          : (e.style.display = "block");
      };
    (n(), u.addEventListener("change", n));
  }
  (p &&
    p.value === "1" &&
    ((a.checked = !0),
    r &&
      r.classList.contains("hidden-event-programated") &&
      r.classList.remove("hidden-event-programated"),
    c && (c.style.display = "block")),
    a &&
      a.addEventListener("change", () => {
        a.checked
          ? (r &&
              r.classList.contains("hidden-event-programated") &&
              r.classList.remove("hidden-event-programated"),
            c && (c.style.display = "block"))
          : (r &&
              !r.classList.contains("hidden-event-programated") &&
              (r.classList.add("hidden-event-programated"),
              (o.value = ""),
              (d.value = ""),
              (l.value = "")),
            c &&
              (c.querySelectorAll("input[type='checkbox']").forEach((n) => {
                n.checked = !1;
              }),
              (c.style.display = "none")));
      }));
}
document.addEventListener("DOMContentLoaded", S);
function S() {
  function a(e) {
    const n = e.target,
      t = /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]*$/,
      i = String.fromCharCode(e.which);
    (n.value.length === 0 &&
      /[a-z]/.test(i) &&
      ((n.value = i.toUpperCase()), e.preventDefault()),
      t.test(i) || e.preventDefault());
  }
  function r(e) {
    const n = /^[0-9]*$/,
      t = String.fromCharCode(e.which);
    (n.test(t) || e.preventDefault(),
      e.target.value.length >= 8 && e.preventDefault());
  }
  function o(e) {
    const n = e.target,
      t = String.fromCharCode(e.which);
    if (!/^[0-9.]$/.test(t)) {
      e.preventDefault();
      return;
    }
    if (t === "." && n.value.includes(".")) {
      e.preventDefault();
      return;
    }
    n.value.length >= 8 && t !== "Backspace" && t !== "." && e.preventDefault();
  }
  function d(e) {
    const n = e.target,
      t = String.fromCharCode(e.which),
      i = /^[A-Za-z0-9\s]*$/;
    if (n.value.length === 0) {
      if (/[a-z]/.test(t)) {
        ((n.value = t.toUpperCase()), e.preventDefault());
        return;
      }
      if (!/^[A-Za-z0-9]$/.test(t)) {
        e.preventDefault();
        return;
      }
    }
    i.test(t) || e.preventDefault();
  }
  function l(e) {
    const n = /^[A-Za-z0-9@$!%*#?&]*$/,
      t = String.fromCharCode(e.which);
    if (!n.test(t)) {
      e.preventDefault();
      return;
    }
    const m = e.target.value + t;
    if (m.length > 8) {
      e.preventDefault();
      return;
    }
    const f = /[A-Z]/.test(m),
      g = /[a-z]/.test(m),
      v = /\d/.test(m),
      y = /[@$!%*#?&]/.test(m);
    m.length === 8 &&
      ((f && g && v && y) ||
        (e.preventDefault(),
        alert(
          "La contraseña debe contener al menos una mayúscula, una minúscula, un número y un carácter especial.",
        )));
  }
  function c(e) {
    const n = /^[a-z.]*$/,
      t = String.fromCharCode(e.which);
    if (
      (/[A-Z]/.test(t) &&
        ((e.target.value += t.toLowerCase()), e.preventDefault()),
      t === "." && e.target.value.includes("."))
    ) {
      e.preventDefault();
      return;
    }
    n.test(t) || e.preventDefault();
  }
  function p(e) {
    const n = e.target;
    let t = n.value.replace(/[^0-9]/g, "");
    t.length > 2 && (t = t.slice(0, 2));
    const i = parseInt(t, 10);
    (i > 60 ? (t = "60") : (i < 1 || isNaN(i)) && (t = ""), (n.value = t));
  }
  const u = document.getElementById("tiempoEtiqueta");
  (u &&
    (u.addEventListener("input", p),
    u.addEventListener("keypress", function (e) {
      const n = String.fromCharCode(e.which);
      /^[0-9]$/.test(n) || e.preventDefault();
    })),
    [
      { id: "nombre", handler: a },
      { id: "apPaternoUsuario", handler: a },
      { id: "apMaternoUsuario", handler: a },
      { id: "userUsuario", handler: c },
      { id: "contraseñaUsuario", handler: l },
      { id: "codigoUsuario", handler: r },
      { id: "tiempoEtiqueta", handler: p },
      { id: "nombreEtiqueta", handler: a },
      { id: "nombre_departamento", handler: a },
      { id: "nombreArea", handler: a },
      { id: "nombreHL", handler: d },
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
      const n = document.getElementById(e.id);
      n && n.addEventListener("keypress", e.handler);
    }));
}
export { D as a, S as v };
