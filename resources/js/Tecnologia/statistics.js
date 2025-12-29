import { o as n } from "./index-DAjAp7lW.js";
import { s as r, l as c, r as i } from "./statistics-CVXfOzuM.js";
import "./render-DqU6H2Yl.js";
import "./index-Dr2N8uTs.js";
import "./statistics-Bx38Jeax.js";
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
