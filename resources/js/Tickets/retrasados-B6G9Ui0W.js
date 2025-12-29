import { a as E } from "./render-O5d7Qf9c.js";
import { a as I } from "./render-5D5BnuKx.js";
import { a as T } from "./render-CX8QlXIH.js";
const w = (e, o, t) => {
  const a = document.getElementById("rol").getAttribute("data-rol"),
    s = document
      .getElementById("departamento")
      .getAttribute("data-departamento"),
    m = {
      mantenimientoExterno: "Mantenimiento",
      tecnologiaExterno: "Tecnología",
      mantenimientoInterno: "Mantenimiento",
      tecnologiaInterno: "Tecnología",
      tickets: "Tickets",
    },
    u = () =>
      t == "mantenimientoExterno" ||
      t == "tecnologiaExterno" ||
      t == "tickets" ||
      a == "Master" ||
      a == "Administrador" ||
      (a == "Departamental" && m[t] == s)
        ? "Atención: Hay "
        : m[t] != s
          ? "Estado de tus tickets: "
          : "Atención: Tienes ",
    h = (i, c) => {
      const n = c.toLowerCase(),
        r = () =>
          n == "completado"
            ? "sin cerrar"
            : n == "retrasado" && m[t] == s && a == "Anfitrion"
              ? i === 1
                ? "asignado sin completar"
                : "asignados sin completar"
              : i === 1
                ? `${n}`
                : `${n}s`;
      return i === 1 ? `un ticket ${r()}` : `${i} tickets ${r()}`;
    };
  let l = [];
  if (
    (Object.keys(e).forEach((i) => {
      i == "total" || i == "cerrado" || (e[i] > 0 && l.push(h(e[i], i)));
    }),
    l.length === 0)
  )
    return;
  const g = l.join(", ").replace(/, ([^,]*)$/, " y $1");
  o.innerHTML = ` ${u() + " " + g}`;
};
let f = "";
const A = (e) => {
  const o = document.getElementById("alertBanner");
  ((f = e), t(`/monitoring/check-tickets/banner?origin=${e}`), y());
  function t(a) {
    fetch(a)
      .then((s) => s.json())
      .then((s) => {
        L(s.data) && (o.classList.remove("hidden"), k(s.data));
      });
  }
};
async function C(e, o) {
  const t = document.getElementById("ticketsDelayed"),
    a = document.getElementById("loadingSpinner"),
    s = document.querySelector(".onview"),
    m = document.querySelector(".offview");
  if (
    (t.classList.toggle("hidden"),
    t.classList.toggle("show"),
    s.classList.toggle("hidden"),
    m.classList.toggle("hidden"),
    t.classList.contains("show"))
  ) {
    a.style.display = "flex";
    const u = document.createElement("div");
    ((u.id = "ticketsContainer"),
      (t.innerHTML = ""),
      t.appendChild(a),
      t.appendChild(u));
    const l = await (await fetch(e)).json();
    setTimeout(() => {
      (b(l.data, u, o), (a.style.display = "none"));
    }, 1e3);
  }
}
const B = function () {
  C(`/monitoring/check-tickets?origin=${f}`, f);
};
function y() {
  const e = document.getElementById("showTicketsButton");
  (e.removeEventListener("click", B), e.addEventListener("click", B));
}
function k(e) {
  const o = document.getElementById("message");
  w(e, o, f);
}
const D = () => {
    const e = document.getElementById("alertBanner"),
      o = document.getElementById("ticketsDelayed"),
      t = document.querySelector(".onview"),
      a = document.querySelector(".offview");
    (e.classList.contains("hidden") || e.classList.add("hidden"),
      o.classList.contains("show") &&
        (o.classList.remove("show"),
        o.classList.add("hidden"),
        t.classList.add("hidden"),
        a.classList.remove("hidden")));
  },
  M = (e) => {
    const o = document.getElementById("alertBanner");
    ((f = e),
      D(),
      y(),
      fetch(`/monitoring/check-tickets/banner?origin=${e}`)
        .then((t) => t.json())
        .then((t) => {
          L(t.data) && (o.classList.remove("hidden"), k(t.data));
        }));
  },
  L = (e) => e.Retrasado > 0 || e.Completado > 0 || e.Pendiente > 0,
  b = (e, o, t) => {
    const a = new Date(),
      s = document.getElementById("rol").getAttribute("data-rol"),
      m = document
        .getElementById("departamento")
        .getAttribute("data-departamento"),
      u = document.getElementById("idUser").getAttribute("data-id");
    Object.entries(e).forEach(([h, l]) => {
      const g = document.createElement("div");
      g.innerHTML = `<section class="fecha-titulo">${h}  
        <b>&#40;${l.length}&#41;</b>
        </section>`;
      const i = {
        mantenimientoInterno: (c, n, r, d, p) => I(n, r, d, p),
        mantenimientoExterno: (c, n, r, d) => E(c, n, r, d),
        tecnologiaExterno: (c, n, r, d) => E(c, n, r, d),
        tecnologiaInterno: (c, n, r, d, p) => T(n, r, d, p),
        tickets: (c, n, r, d) => E(c, n, r, d),
      };
      (l.forEach((c) => {
        const n = i[t](a, c, s, m, u);
        g.appendChild(n);
      }),
        o.appendChild(g));
    });
  };
export { A as b, M as r };
