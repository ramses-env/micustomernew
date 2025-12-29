import { g as o } from "./constructor-Ng1PUx3-.js";
import { b as i } from "./retrasados-B6G9Ui0W.js";
import "./index-DAjAp7lW.js";
import "./render-O5d7Qf9c.js";
import "./retrasados-CLC7ulZq.js";
import "./render-5D5BnuKx.js";
import "./render-CX8QlXIH.js";
import "./index-Dr2N8uTs.js";
const n = document.getElementById("rol").getAttribute("data-rol"),
  r = document.getElementById("departamento").getAttribute("data-departamento"),
  a = document.getElementById("idUser").getAttribute("data-id"),
  s = {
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
  t = o(n, r, a, s);
document.addEventListener("DOMContentLoaded", function () {
  function e() {
    return { section: document.getElementById("tickets"), tipo: "tickets" };
  }
  (i("tickets"),
    t.initialize("tickets", "tickets"),
    t.initializeBtnsStatusFilter(e));
});
