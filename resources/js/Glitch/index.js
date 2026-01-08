import { g as i } from "../chunks/constructor-Ng1PUx3-.js";
import "../chunks/index-DAjAp7lW.js";
import "../chunks/render-O5d7Qf9c.js";
import "../Tickets/retrasados.js";
import "../chunks/render-5D5BnuKx.js";
import "../chunks/render-CX8QlXIH.js";
import "../chunks/index-Dr2N8uTs.js";
const o = document.getElementById("rol").getAttribute("data-rol"),
  n = document.getElementById("idUser").getAttribute("data-id"),
  c = {
    filter: ["pendiente", "completado", "total"],
    initialize: "Pendiente,Completado",
  },
  t = i(o, null, n, c);
document.addEventListener("DOMContentLoaded", function () {
  function e() {
    return { section: document.getElementById("glitch"), tipo: "glitch" };
  }
  (t.initialize("glitch", "glitch"), t.initializeBtnsStatusFilter(e));
});
