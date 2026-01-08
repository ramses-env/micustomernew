import { g as h, s as I } from "../chunks/constructor-Ng1PUx3-.js";
import { r as v, b as u } from "../chunks/index-DAjAp7lW.js";
import "../chunks/render-O5d7Qf9c.js";
import "../Tickets/retrasados.js";
import "../chunks/render-5D5BnuKx.js";
import "../chunks/render-CX8QlXIH.js";
import "../chunks/index-Dr2N8uTs.js";
const E = document.getElementById("moduleType").getAttribute("data-module"),
  p = {
    lostFound: {
      filter: ["pendiente", "completado", "vencido", "total"],
      initialize: "Pendiente,Completado,Vencido",
    },
    glitch: {
      filter: ["pendiente", "completado", "total"],
      initialize: "Pendiente,Completado",
    },
  }[E] || {
    filter: [
      "pendiente",
      "enprogreso",
      "retrasado",
      "completado",
      "cerrado",
      "total",
    ],
    initialize: "Pendiente,En progreso,Retrasado",
  },
  B = document.getElementById("rol").getAttribute("data-rol"),
  D = document.getElementById("departamento").getAttribute("data-departamento"),
  S = document.getElementById("idUser").getAttribute("data-id"),
  g = h(B, D, S, p);
document.addEventListener("DOMContentLoaded", function () {
  const o = [],
    a = document.querySelector(".filtroticket");
  a.addEventListener("click", () => {
    const i = document.getElementById("filterForm");
    if (
      (I(),
      a.classList.toggle("activeFilter"),
      !a.classList.contains("activeFilter"))
    ) {
      (c(!0), i.reset());
      return;
    }
    const r = document.getElementById("searchBtn");
    (i.addEventListener("submit", (e) => {
      (e.preventDefault(), c());
    }),
      r.addEventListener("click", () => {
        c();
      }));
  });
  function c(i = !1) {
    const r = document.getElementById("searchTerm").value,
      e = document.getElementById("fechaInicio").value,
      d = document.getElementById("fechaFin").value,
      t = document.querySelector(".active").dataset.target,
      s = document.getElementById(t);
    if ((v(), i)) {
      const n = new Date(),
        f = n.getTimezoneOffset() * 6e4,
        m = new Date(n.getTime() - f).toISOString().split("T")[0];
      if (o.length > 0) {
        const y = u(t, "", m, m, p.initialize);
        (g.reset(y, t, s), o.splice(0, o.length));
      }
      return;
    }
    if (e && d && e > d) {
      const n = new Date().toISOString().split("T")[0];
      (alert("La fecha de inicio no puede ser mayor que la fecha de fin."),
        (document.getElementById("fechaInicio").value = n),
        (document.getElementById("fechaFin").value = n));
      return;
    }
    const l = u(t, r, e, d);
    (g.searchTickets(l, t, s), o.push(l));
  }
});
