import { o as a } from "../chunks/index-DAjAp7lW.js";
import { s as r, l as i, r as s } from "../chunks/statistics-CVXfOzuM.js";
import "../chunks/render-DqU6H2Yl.js";
import "../chunks/index-Dr2N8uTs.js";
import "../Buscador/statistics.js";
document.addEventListener("DOMContentLoaded", function () {
  const m = document.querySelectorAll(".option"),
    n = document.getElementById("estadisticas-mantenimiento"),
    t = (n == null ? void 0 : n.dataset.selected) || "mantenimientoExterno";
  (a(t),
    r(t),
    i(
      t,
      t === "mantenimientoExterno"
        ? { departamentoTicket: "Mantenimiento" }
        : {},
    ),
    m.forEach((o) => {
      o.addEventListener("click", () => {
        s();
        const e = o.dataset.target;
        (a(e),
          r(e),
          i(
            e,
            e === "mantenimientoExterno"
              ? { departamentoTicket: "Mantenimiento" }
              : {},
          ));
      });
    }));
});
