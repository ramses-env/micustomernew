import { o as n } from "../chunks/index-DAjAp7lW.js";
import { s as r, l as c, r as i } from "../chunks/statistics-CVXfOzuM.js";
import "../chunks/render-DqU6H2Yl.js";
import "../chunks/index-Dr2N8uTs.js";
import "../Buscador/statistics.js";
document.addEventListener("DOMContentLoaded", function () {
  const s = document.querySelectorAll(".option"),
    o = document.getElementById("estadisticas-tecnologia"),
    t = (o == null ? void 0 : o.dataset.selected) || "tecnologiaExterno";
  (n(t),
    r(t),
    c(t, t === "tecnologiaExterno" ? { departamentoTicket: "Tecnologia" } : {}),
    s.forEach((a) => {
      a.addEventListener("click", () => {
        i();
        const e = a.dataset.target;
        (n(e),
          r(e),
          c(
            e,
            e === "tecnologiaExterno"
              ? { departamentoTicket: "Tecnologia" }
              : {},
          ));
      });
    }));
});
