var x = Object.defineProperty;
var F = (i, e, s) =>
  e in i
    ? x(i, e, { enumerable: !0, configurable: !0, writable: !0, value: s })
    : (i[e] = s);
var E = (i, e, s) => F(i, typeof e != "symbol" ? e + "" : e, s);
import { b as y, o as w, a as j } from "./index-DAjAp7lW.js";
import { a as b } from "./render-O5d7Qf9c.js";
import { d as C, a as I } from "./render-5D5BnuKx.js";
import { a as N } from "./render-CX8QlXIH.js";
import { o as M } from "../Tickets/retrasados.js";
import { a as D, s as z, h as O } from "./index-Dr2N8uTs.js";
let k;
const T = (i, e, s, t, a = !0) => {
    k = setInterval(() => i(e, s, t, a), 1e4);
  },
  $ = () => {
    k && (clearInterval(k), (k = null));
  };
function S(i) {
  var p;
  const e = i.objeto;
  let s = "";
  const a = e.fEntradaObjetoLyf.split("-"),
    n = new Date(parseInt(a[0]), parseInt(a[1]) - 1, parseInt(a[2]));
  e.estatusLyf === "Pendiente" || !e.evidenciaLyf
    ? (s = "<p><em>No hay evidencia disponible para este objeto.</em></p>")
    : (s = `
            <button id="descargar-evidencia" class="btn-descargar-evidencia">
                <i class="fa fa-download" style="margin-right: 5px;"></i> Descargar Evidencia
            </button>
        `);
  const o =
      (p = e.habitacionlugar) != null && p.area
        ? `${e.habitacionlugar.area.nombreArea || "Área no asignada"} - ${e.habitacionlugar.nombreHL || "Lugar no asignado"}`
        : "Habitación o Lugar no asignado",
    r = `
        <h1>Objeto LyF - <span style="color: var(--azul);">${e.folioLyf}</span></h1>
        <div class="modal_body">
            <p><strong>Información del Objeto(s):</strong> ${e.nombreObjetoLyf || "Sin descripción"}</p>
            <p><strong>Lugar:</strong> ${o}</p>
            <p><strong>Anfitrión a cargo:</strong> ${e.nombreAnfitrionLyf || "Sin asignar"}</p>
            <p><strong>Estatus:</strong> <span class="${e.estatusLyf.toLowerCase()}">${e.estatusLyf}</span></p>
            <p><strong>Fecha de Entrada:</strong> ${e.fEntradaObjetoLyf ? n.toLocaleDateString("es-MX") : "Sin fecha"}</p>
            <p><strong>Fecha de Vencimiento:</strong> ${e.fVencimientoObjetoLyf ? n.toLocaleDateString("es-MX") : "Sin fecha"}</p>
            <p><strong>Evidencia:</strong></p>
            ${s}
        </div>
    `;
  document.querySelector(".modal-content").innerHTML = r;
  const l = document.getElementById("descargar-evidencia");
  l &&
    l.addEventListener("click", () =>
      C(e.evidenciaLyf, e.idmoduloLyf, "lost-found"),
    );
}
const A = (i, e, s = "") =>
    i === "Completado"
      ? ""
      : `<p class="visualizar-a">
                <a href="${window.location.origin}/lost-found/${e}/actualizar-objeto">
                    <i class="fa-solid fa-pen-to-square"></i>
                </a>
            </p>
            <!-- Botón para descargar el PDF del objeto -->
            <p class="visualizar-a">
                <a
                    href="${window.location.origin}/lost-found/download-pdf/${e}">
                    <i class="fa-solid fa-print"></i>
                </a>
            </p>`,
  B = (i, e) => {
    const s = document.createElement("div"),
      t = new Date(i.fEntradaObjetoLyf + "T00:00:00"),
      a = new Date(i.fVencimientoObjetoLyf + "T00:00:00"),
      n = i.estatusLyf.toLowerCase().replace(/\s+/g, "");
    s.innerHTML = `
     <div class="ticket-container" data-folio="${i.folioLyf}">
        <div class="ticket ${n}">
            <div class="folio">
                <p class="folioLyf">${i.folioLyf}</p>
            </div>

            <!-- Datos del objeto perdido -->
            <div class="datos">
                <p class="habitacionHuespedTicket">${i.habitacionlugar.area.nombreArea} - ${i.habitacionlugar.nombreHL}</p>
                <p class="nombreHuespedTicket">${i.nombreAnfitrionLyf}</p>
            </div>

            <!-- Lugar del objeto perdido -->
            <div class="lugar">
                <p class="nombreLugar">Fecha de Registro: ${t.toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "2-digit" })}</p>
                ${
                  i.estatusLyf !== "Completado"
                    ? `
                    <p class="nombreLugar">Fecha de Vencimiento: ${a.toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "2-digit" })}</p>`
                    : ""
                }
            </div>

            <!-- Descripción del objeto perdido -->
            <div class="suceso">
                <p class="descripcionGlitch">
                    ${i.nombreObjetoLyf ? i.nombreObjetoLyf.substring(0, 60) + "..." : "Sin descripción"}</p>
            </div>

            <!-- Detalles del objeto -->
            <div class="detalles">
                <p class="fcreacionGlitch"><i class="fa-solid fa-user-tie"></i> Entregado por:
                    ${i.entregadoPorLyf ? i.entregadoPorLyf : ""}</p>
                <p class="fcreacionGlitch"><i class="fa-solid fa-people-carry-box"></i> Destinatario:
                    ${i.destinatarioLyf ? i.destinatarioLyf : ""}</p>
                <p class="fcreacionGlitch"><i class="fa-solid fa-lock"></i> Fecha Salida:
                    ${i.fSalidaObjetoLyf ? i.fSalidaObjetoLyf : ""}</p>
            </div>
            <!-- Acciones del objeto -->
            <div class="acciones"></div>
        </div>
    </div>
    `;
    const o = s.querySelector(".acciones");
    o.innerHTML = `
               <p class="visualizar-a">
                  <a href="#" data-id="${i.idmoduloLyf}" class="visualizar-a btn_view">
                      <i class="fa-solid fa-eye"></i>
                  </a>
              </p>
              ${A(i.estatusLyf, i.idmoduloLyf, e)}`;
    const r = o.querySelector(".btn_view");
    return (
      r &&
        r.addEventListener("click", function (l) {
          (l.preventDefault(), M(r, "lyf-object", S));
        }),
      s
    );
  };
function q(i) {
  const e = i.glitch,
    s =
      e.habitacionlugar && e.habitacionlugar.area
        ? `${e.habitacionlugar.area.nombreArea} - ${e.habitacionlugar.nombreHL}`
        : "Habitación o Lugar no asignado";
  let t = "";
  e.estatusGlitch === "Pendiente" || !e.evidenciaGlitch
    ? (t = "<p><em>No hay evidencia disponible para este glitch.</em></p>")
    : (t = `
        <button id="descargar-evidencia" class="btn-descargar-evidencia">
            <i class="fa fa-download" style="margin-right: 5px;"></i> Descargar Evidencia
        </button>
    `);
  const a = `
        <h1>Glitch - <span style="color: var(--azul);">${e.folioGlitch || "Sin folio"}</span></h1>
        <div class="modal_body">
              <p><strong>Estatus:</strong>
                <span class="estatus ${e.estatusGlitch ? e.estatusGlitch.replace(/\s+/g, "").toLowerCase() : "sin-estatus"}">
                    ${e.estatusGlitch || "Sin estatus"}
                    <i class="fa-solid fa-circle estatus ${e.estatusGlitch ? e.estatusGlitch.replace(/\s+/g, "").toLowerCase() : "sin-estatus"}" style="margin-left:10px;"></i>
                </span>
            </p>
            <p><strong>Nombre del Huesped:</strong> <span class="wrap-text">${e.nombreHuespedGlitch || "Sin capturar"}</span></p>
             <p><strong>Habitación del Huesped:</strong>  <span class="wrap-text">${e.habitacionHuespedGlitch || "Sin capturar"}</span></p>
            <p><strong>Lugar:</strong> ${s}</p>
            <p><strong>Descripción:</strong> <span class="wrap-text">${e.descripcionGlitch || "Sin capturar"}</span></p>
            <p><strong>Solución:</strong> <span class="wrap-text">${e.solucionGlitch || "Sin capturar"}</span></p>
            <p><strong>Costos:</strong> <span class="wrap-text">${e.costosGlitch ? "$" + e.costosGlitch.toFixed(2) + " MXN" : "Sin capturar"}</span></p>
            <p><strong>Ingresos:</strong> <span class="wrap-text">${e.ingresosGlitch ? "$" + e.ingresosGlitch.toFixed(2) + " MXN" : "Sin capturar"}</span></p>
            <p><strong>Balance:</strong> <span class="wrap-text">${e.balanceGlitch ? "$" + e.balanceGlitch.toFixed(2) + " MXN" : "Sin capturar"}</span></p>
            <p><strong>Fecha de Creación:</strong> <span class="wrap-text">${e.fcreacionGlitch ? new Date(e.fcreacionGlitch).toLocaleDateString() : "Sin capturar"}</span></p>
            <p><strong>Fecha de Cierre:</strong> <span class="wrap-text">${e.fcierreGlitch ? new Date(e.fcierreGlitch).toLocaleDateString() : "Sin capturar"}</span></p>
            <p><strong>Solucionado por:</strong> <span class="wrap-text">${e.anfitrionGlitch || "Sin capturar"}</span></p>
           <p><strong>Llegada Huesped:</strong> <span class="wrap-text">${e.llegadaHuespedGlitch ? new Date(e.llegadaHuespedGlitch).toLocaleDateString() : "Sin capturar"}</span></p>
            <p><strong>Salida Huesped:</strong> <span class="wrap-text">${e.salidaHuespedGlitch ? new Date(e.salidaHuespedGlitch).toLocaleDateString() : "Sin capturar"}</span></p>
         <p><strong>Evidencia:</strong></p>
                ${t}
        </div>
    `;
  document.querySelector(".modal-content").innerHTML = a;
  const n = document.getElementById("descargar-evidencia");
  n &&
    n.addEventListener("click", () =>
      C(e.evidenciaGlitch, e.idModuloGlitch, "glitch"),
    );
}
const P = (i) => {
  const e = document.createElement("div"),
    s = D(i.fcreacionGlitch),
    t = D(i.fcierreGlitch),
    a = i.estatusGlitch.toLowerCase().replace(/\s+/g, ""),
    n =
      i.habitacionlugar && i.habitacionlugar.area
        ? `${i.habitacionlugar.area.nombreArea} - ${i.habitacionlugar.nombreHL}`
        : "Habitación o Lugar no asignado";
  e.innerHTML = `
    <div class="ticket-container" data-folio="${i.folioGlitch}">
        <div class="ticket ${a}">
            <div class="folio">
                <p class="folioGlitch">${i.folioGlitch || "Sin folio"}</p>
            </div>

            <!-- Datos del glitch -->
            <div class="datos">
                <p class="habitacionHuespedGlitch">${i.habitacionHuespedGlitch || "Sin capturar"}</p>
                <p class="nombreHuespedGlitch">${i.nombreHuespedGlitch || "Sin capturar"}</p>
            </div>

            <!-- Lugar del glitch -->
            <div class="lugar">
                <p class="nombreLugar">
                ${n}
                </p>
                
                <p class="ingresosGlitch">Ingresos: ${i.ingresosGlitch ? "$" + i.ingresosGlitch.toFixed(2) + " MXN" : "Sin capturar"}</p>
            </div>

            <!-- Descripción del glitch y solución -->
            <div class="suceso">
                <p class="descripcionGlitch">
                ${i.descripcionGlitch ? i.descripcionGlitch.substring(0, 60) + "..." : "Sin capturar"}
                </p>
                <p class="solucionGlitch">
                ${i.solucionGlitch ? i.solucionGlitch.substring(0, 50) + "..." : "Sin capturar"}
                </p>
            </div>

            <!-- Detalles del glitch -->
            <div class="detalles">
                <p class="fcreacionGlitch"><i class="fa-solid fa-lock-open"></i> Registro: ${s ?? "Sin capturar"}</p>
                <p class="anfitrionGlitch"><i class="fa-solid fa-user-tie"></i> Solucionó: ${i.anfitrionGlitch || "Sin capturar"}</p>
                <p class="fcierreGlitch"><i class="fa-solid fa-lock"></i> Cierre: ${t ?? "Sin capturar"}</p>
            </div>

            <!-- Acciones del glitch -->
            <div class="acciones">
                <p class="visualizar-a">
                    <a href="#" data-id="${i.idModuloGlitch}"  class="visualizar-a btn_view">
                        <i class="fa-solid fa-eye"></i>
                    </a>
                </p>                        
                ${
                  i.estatusGlitch === "Pendiente"
                    ? `<a href="${window.location.origin}/glitch/${i.idModuloGlitch}/actualizar-glitch">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </a>`
                    : ""
                }
            </div>
        </div>
    </div>`;
  const o = e.querySelector(".btn_view");
  return (
    o &&
      o.addEventListener("click", function (r) {
        (r.preventDefault(), M(o, "glitch", q));
      }),
    e
  );
};
class R {
  constructor(e, s, t) {
    ((this.role = e),
      (this.usuarioDepartamento = s),
      (this.idUsuario = t || null));
  }
  createTicketElement(e, s) {
    const t = {
      mantenimientoInterno: () =>
        I(e, this.role, this.usuarioDepartamento, this.idUsuario),
      mantenimientoExterno: () =>
        b(new Date(), e, this.role, this.usuarioDepartamento),
      tickets: () => b(new Date(), e, this.role, this.usuarioDepartamento),
      tecnologiaExterno: () =>
        b(new Date(), e, this.role, this.usuarioDepartamento),
      tecnologiaInterno: () =>
        N(e, this.role, this.usuarioDepartamento, this.idUsuario),
      lostFound: () => B(e, this.role),
      glitch: () => P(e),
    };
    return t[s] ? t[s]() : null;
  }
  addNewTicket(e, s) {
    const t = this.createTicketElement(e, s);
    return (
      t &&
        ((t.style.opacity = "0"),
        setTimeout(() => {
          t.style.opacity = "1";
        }, 10)),
      t
    );
  }
  showNewTicketsBanner(e) {
    const s = document.createElement("div");
    (s.classList.add("new-tickets-banner"),
      (s.textContent = `¡${e} nuevo(s) ticket(s) disponible(s)!`),
      document.body.appendChild(s),
      setTimeout(() => {
        s.classList.add("visible");
      }, 10),
      setTimeout(() => {
        (s.classList.remove("visible"),
          setTimeout(() => {
            s.remove();
          }, 500));
      }, 3e3));
  }
  isChangeStatus(e, s) {
    const t = s.toLowerCase().replace(/\s+/g, "");
    return e.toLowerCase().replace(/\s+/g, "") !== t;
  }
  removeTicketFromDOM(e, s) {
    const t = {
        mantenimientoExterno: "folioTicket",
        mantenimientoInterno: "folioMantenimiento",
        tickets: "folioTicket",
        tecnologiaExterno: "folioTicket",
        tecnologiaInterno: "folioTi",
        lostFound: "folioLyf",
        glitch: "folioGlitch",
      }[s],
      a = document.querySelector(`[data-folio="${e}"]`);
    return a
      ? (a.remove(),
        (this.currentTickets = this.currentTickets.filter((n) => n[t] !== e)),
        !0)
      : !1;
  }
}
class V extends R {
  constructor(s, t, a) {
    super(s, t, a);
    E(this, "createContainerTickets", (s, t, a) => {
      a.innerHTML = "";
      const n = this.ticketKeys[t];
      if (((this.currentTickets = []), s.length === 0)) {
        a.innerHTML =
          '<p class="infor"><i class="fa-solid fa-circle-info"></i> Nada pendiente por hoy. ¡Buen trabajo!</p>';
        return;
      }
      const o = { sortBy: n.id, groupBy: n.status };
      let r = this.groupTickets(s, o.groupBy);
      ((r = r.map((l) => ({
        ...l,
        tickets: this.sortTickets(l.tickets, o.sortBy),
      }))),
        r.forEach((l) => {
          l.tickets.forEach((p) => {
            const g = this.createTicketElement(p, t);
            g && (a.appendChild(g), this.currentTickets.push(p));
          });
        }));
    });
    ((this.currentTickets = []),
      (this.activeNotification = !0),
      (this.ticketKeys = {
        tickets: {
          id: "idModuloTicket",
          status: "estatusTicket",
          folio: "folioTicket",
        },
        mantenimientoInterno: {
          id: "idModuloMantenimiento",
          status: "estatusMantenimiento",
          folio: "folioMantenimiento",
        },
        mantenimientoExterno: {
          id: "idModuloTicket",
          status: "estatusTicket",
          folio: "folioTicket",
        },
        tecnologiaInterno: {
          id: "idModuloTi",
          status: "estatusTi",
          folio: "folioTi",
        },
        tecnologiaExterno: {
          id: "idModuloTicket",
          status: "estatusTicket",
          folio: "folioTicket",
        },
        lostFound: {
          id: "idmoduloLyf",
          status: "estatusLyf",
          folio: "folioLyf",
        },
        glitch: {
          id: "idModuloGlitch",
          status: "estatusGlitch",
          folio: "folioGlitch",
        },
      }));
  }
  observerTickets(s, t, a, n) {
    this.activeNotification = n;
    let o = 0,
      r = [],
      l = [];
    const p = this.ticketKeys[t];
    l = this.currentTickets.filter(
      (f) => !s.some((d) => f[p.folio] === d[p.folio]),
    );
    const g = new Map(this.currentTickets.map((f) => [f[p.id], f]));
    (s.forEach((f) => {
      const d = g.get(f[p.id]);
      d
        ? this.isChangeStatus(d[p.status], f[p.status]) &&
          (l.push(d), r.unshift(f))
        : (r.unshift(f), o++);
    }),
      l.forEach((f) => {
        this.removeTicketFromDOM(f[p.folio], t);
      }),
      o !== 0 && this.activeNotification && this.showNewTicketsBanner(o),
      r.length !== 0 &&
        this.updateTickets(t, a, { sortBy: p.folio, groupBy: p.status }, r));
  }
  updateTickets(
    s,
    t,
    a = { sortBy: "folioTicket", groupBy: "estatusTicket" },
    n,
  ) {
    const { groupBy: o } = a;
    let r = this.groupTickets(this.currentTickets, o);
    const l = this.compareToInsertFirst(r, n, o);
    ((this.currentTickets = [...n, ...this.currentTickets]),
      (t.innerHTML = ""),
      l.forEach((p) => {
        p.tickets.forEach((g) => {
          const f = this.createTicketElement(g, s);
          f && t.appendChild(f);
        });
      }));
  }
  groupTickets(s, t) {
    const a = {},
      n = {
        Pendiente: 1,
        Retrasado: 2,
        "En progreso": 3,
        Completado: 4,
        Cerrado: 5,
      };
    return (
      s.sort((o, r) => n[o[t]] - n[r[t]]),
      s.forEach((o) => {
        const r = o[t] || "Otros";
        (a[r] || (a[r] = []), a[r].push(o));
      }),
      Object.keys(a).map((o) => ({ group: o, tickets: a[o] }))
    );
  }
  compareToInsertFirst(s, t, a) {
    let n = s.map((o) => ({ group: o.group, tickets: [...o.tickets] }));
    return (
      t.forEach((o) => {
        n.some((l) => l.group === o[a])
          ? (n = n.map((l) => (l.group === o[a] && l.tickets.unshift(o), l)))
          : o[a] === "Pendiente"
            ? n.unshift({ group: o[a], tickets: [o] })
            : n.push({ group: o[a], tickets: [o] });
      }),
      n
    );
  }
  sortTickets(s, t) {
    return s.sort((a, n) => {
      if (t.includes("fCreacion")) return new Date(n[t]) - new Date(a[t]);
      if (t.includes("folio")) return a[t].localeCompare(n[t]);
      if (t.includes("prioridad")) {
        const o = { Baja: 1, Media: 2, Alta: 3 };
        return o[a[t]] - o[n[t]];
      } else return n[t] - a[t];
    });
  }
}
function X(i) {
  [
    { key: "Retrasado", className: "circulo-retrasado" },
    { key: "Pendiente", className: "circulo-pendiente" },
    { key: "En progreso", className: "circulo-enprogreso" },
    { key: "Completado", className: "circulo-completado" },
    { key: "Cerrado", className: "circulo-cerrado" },
    { key: "Vencido", className: "circulo-vencido" },
    { key: "total", className: "circulo-tickets" },
  ].forEach(({ key: s, className: t }) => {
    const a = document.querySelector(`.${t}`);
    a && ((a.innerHTML = ""), (a.innerHTML = i[s] || 0));
  });
}
function Z(i, e, s, t) {
  const a = new V(i, e, s);
  async function n(d, u, c, h = !1, L = !0) {
    h || z();
    try {
      const m = await fetch(d);
      if (!m.ok) throw new Error("Error en la solicitud");
      const v = await m.json();
      (h
        ? a.observerTickets(v.data.tickets, u, c, L)
        : a.createContainerTickets(v.data.tickets, u, c),
        X(v.data.quantityTickets));
    } catch (m) {
      console.error("Error:", m);
    } finally {
      h || O();
    }
  }
  function o(d, u, c, h) {
    const L = y(u, "", "", "", c);
    n(L, u, d, !0, h);
  }
  function r(d, u) {
    const c = y(u, "", "", "", t == null ? void 0 : t.initialize),
      h = document.getElementById(d);
    (w(d),
      h.classList.add("active"),
      n(c, u, h, !1),
      T(o, h, u, t == null ? void 0 : t.initialize));
  }
  function l(d, u) {
    const c = y(u, "", "", "", t == null ? void 0 : t.initialize);
    (w(d), $());
    const h = document.getElementById(d);
    (h.classList.add("active"),
      n(c, u, h, !1),
      T(o, h, u, t == null ? void 0 : t.initialize));
  }
  function p(d) {
    if ((t == null ? void 0 : t.filter.length) === 0) return;
    const u = t.filter.map((c) => document.getElementById(c));
    u.forEach((c) => {
      ((c.style.cursor = "pointer"),
        c.addEventListener("click", () => {
          j();
          const h = d(),
            L = h.section,
            m = h.tipo;
          if (c.classList.contains("selected-status")) {
            ($(), c.classList.remove("selected-status"));
            const G = y(m, "", "", "", t == null ? void 0 : t.initialize);
            (n(G, m, L, !1), T(o, L, m, t == null ? void 0 : t.initialize));
            return;
          }
          let v = !1;
          (u.forEach((G) => {
            G.classList.remove("selected-status");
          }),
            c.classList.add("selected-status"),
            $());
          const H = y(m, "", "", "", c.getAttribute("data-state"));
          (c.getAttribute("id") === "total" && (v = !0),
            n(H, m, L, !1),
            T(o, L, m, c.getAttribute("data-state"), v));
        }));
    });
  }
  function g(d, u, c) {
    ($(), n(d, u, c, !1), T(o, c, u, t == null ? void 0 : t.initialize));
  }
  function f(d, u, c) {
    ($(), n(d, u, c, !1));
  }
  return {
    initialize: r,
    changeTickets: l,
    initializeBtnsStatusFilter: p,
    reset: g,
    searchTickets: f,
  };
}
export { Z as g, $ as s };
