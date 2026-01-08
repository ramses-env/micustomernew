import { g as o } from "../chunks/constructor-Ng1PUx3-.js";
import "../chunks/index-DAjAp7lW.js";
import "../chunks/render-O5d7Qf9c.js";
import "../Tickets/retrasados.js";
import "../chunks/render-5D5BnuKx.js";
import "../chunks/render-CX8QlXIH.js";
import "../chunks/index-Dr2N8uTs.js";
const i = document.getElementById("rol").getAttribute("data-rol"),
  n = document.getElementById("departamento").getAttribute("data-departamento"),
  d = document.getElementById("idUser").getAttribute("data-id"),
  r = {
    filter: ["pendiente", "vencido", "completado", "total"],
    initialize: "Pendiente,Vencido,Completado",
  },
  t = o(i, n, d, r);
document.addEventListener("DOMContentLoaded", function () {
  function e() {
    return { section: document.getElementById("lostFound"), tipo: "lostFound" };
  }
  (t.initialize("lostFound", "lostFound"), t.initializeBtnsStatusFilter(e));
});
