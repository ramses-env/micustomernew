import { g as l } from "../chunks/constructor-Ng1PUx3-.js";
import { r as m, b as u } from "../chunks/retrasados-B6G9Ui0W.js";
import "../chunks/index-DAjAp7lW.js";
import "../chunks/render-O5d7Qf9c.js";
import "../Tickets/retrasados.js";
import "../chunks/render-5D5BnuKx.js";
import "../chunks/render-CX8QlXIH.js";
import "../chunks/index-Dr2N8uTs.js";
const g = document.getElementById("rol").getAttribute("data-rol"),
  p = document.getElementById("departamento").getAttribute("data-departamento"),
  y = document.getElementById("idUser").getAttribute("data-id"),
  E = {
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
  r = l(g, p, y, E);
document.addEventListener("DOMContentLoaded", function () {
  const d = document.querySelectorAll(".option"),
    n = document.getElementById("hiperlink"),
    i = document.getElementById("linkToStatistics"),
    a = n.getAttribute("data-url"),
    c = i.getAttribute("data-url"),
    e = document.getElementById("container").getAttribute("data-selected");
  ((n.href = `${a}?origin=${e}`),
    (i.href = `${c}?origin=${e}`),
    d.forEach((o) => {
      o.addEventListener("click", () => {
        const t = o.dataset.target;
        (m(t),
          (n.href = `${a}?origin=${t}`),
          (i.href = `${c}?origin=${t}`),
          r.changeTickets(t, t));
      });
    }));
  function s() {
    const o = document.querySelector(".active").dataset.target;
    return { section: document.getElementById(o), tipo: o };
  }
  (u(e), r.initialize(e, e), r.initializeBtnsStatusFilter(s));
});
