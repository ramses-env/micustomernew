import { s as P, a as f, b as g } from "./index-Dr2N8uTs.js";
import { C as y } from "../Buscador/statistics.js";
const $ = 5e3,
  C = {
    request: async (e) => e,
    response: async (e) => e,
    error: async (e) => (console.error("❌ Error en la petición:", e), e),
  };
async function b(e, t = {}, o = $) {
  try {
    (P(), (t = await C.request(t)));
    const n = new AbortController(),
      c = n.signal;
    t.signal = c;
    const a = setTimeout(() => n.abort(), o),
      m = await fetch(`${e}`, t);
    clearTimeout(a);
    const p = await m.json();
    if (!m.ok) throw new Error(p.message || `Error ${m.status}`);
    return await C.response(p);
  } catch (n) {
    return await C.error({ success: !1, error: n.message });
  }
}
const R = {
  get: (e, t = {}, o) => b(e, { method: "GET", headers: t }, o),
  post: (e, t, o = {}, n) =>
    b(
      e,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", ...o },
        body: JSON.stringify(t),
      },
      n,
    ),
  put: (e, t, o = {}, n) =>
    b(
      e,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...o },
        body: JSON.stringify(t),
      },
      n,
    ),
  patch: (e, t, o = {}, n) =>
    b(
      e,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json", ...o },
        body: JSON.stringify(t),
      },
      n,
    ),
  del: (e, t = {}, o) => b(e, { method: "DELETE", headers: t }, o),
  setInterceptors: (e) => {
    Object.assign(C, e);
  },
};
function q(e) {
  return {
    totalRegistros: e.totalRegistros,
    totalTiempoActivo: e.totalTiempoActivo,
    promedioTiempoProductivo: e.promedioTiempoProductivo,
    promedioTiempoEstimado: e.promedioTiempoEstimado,
    porcentajeCumplimiento: e.porcentajeCumplimiento,
    folio: e.folioTicket,
    habitacion: e.habitacionlugar.nombreHL,
    etiqueta: e.etiqueta.nombreEtiqueta,
    departamento:
      e.etiqueta.departamento_ticket.departamento.nombre_departamento ??
      "Desconocido",
    fCreacion: e.fCreacionTicket ? f(e.fCreacionTicket) : "",
    hCreacion: e.fCreacionTicket ? g(e.fCreacionTicket) : "",
    fCierre: e.fTicketCompletado ? f(e.fTicketCompletado) : "",
    hCierre: e.fTicketCompletado ? g(e.fTicketCompletado) : "",
    tiempoEtiqueta: e.etiqueta.tiempoEtiqueta
      ? e.etiqueta.tiempoEtiqueta
      : "00:00:00",
    tiempoProduccion: e.tiempoProduccionTicket
      ? e.tiempoProduccionTicket
      : "00:00:00",
  };
}
function v(e) {
  return {
    totalRegistros: e.totalRegistros,
    totalTiempoActivo: e.totalTiempoActivo,
    promedioTiempoProductivo: e.promedioTiempoProductivo,
    promedioTiempoEstimado: e.promedioTiempoEstimado,
    porcentajeCumplimiento: e.porcentajeCumplimiento,
    folio: e.folioMantenimiento,
    habitacion: e.habitacion_lugar.nombreHL,
    etiqueta: e.etiqueta.nombreEtiqueta,
    fCreacion: e.fCreacionMantenimiento ? f(e.fCreacionMantenimiento) : "",
    hCreacion: e.fCreacionMantenimiento ? g(e.fCreacionMantenimiento) : "",
    fProgreso: e.estatus_tiempo.fProgresoMantenimiento
      ? f(e.estatus_tiempo.fProgresoMantenimiento)
      : "",
    hProgreso: e.estatus_tiempo.fProgresoMantenimiento
      ? g(e.estatus_tiempo.fProgresoMantenimiento)
      : "",
    fCierre: e.estatus_tiempo.fCompletadoMantenimiento
      ? f(e.estatus_tiempo.fCompletadoMantenimiento)
      : "",
    hCierre: e.estatus_tiempo.fCompletadoMantenimiento
      ? g(e.estatus_tiempo.fCompletadoMantenimiento)
      : "",
    tiempoEtiqueta: e.etiqueta.tiempoEtiqueta ? e.etiqueta.tiempoEtiqueta : "",
    tiempoActividad: e.estatus_tiempo.tiempoActividad
      ? e.estatus_tiempo.tiempoActividad
      : "",
    tiempoProduccion: e.estatus_tiempo.tiempoActividad
      ? e.estatus_tiempo.tiempoActividad
      : "00:00:00",
  };
}
function F(e) {
  return {
    totalRegistros: e.totalRegistros,
    totalTiempoActivo: e.totalTiempoActivo,
    promedioTiempoProductivo: e.promedioTiempoProductivo,
    promedioTiempoEstimado: e.promedioTiempoEstimado,
    porcentajeCumplimiento: e.porcentajeCumplimiento,
    folio: e.folioTi,
    habitacion: e.habitacionlugar.nombreHL,
    etiqueta: e.etiqueta.nombreEtiqueta,
    fCreacion: e.fCreacionTi ? f(e.fCreacionTi) : "",
    hCreacion: e.fCreacionTi ? g(e.fCreacionTi) : "",
    fCierre: e.fCompletadoTi ? f(e.fCompletadoTi) : "",
    hCierre: e.fCompletadoTi ? g(e.fCompletadoTi) : "",
    tiempoProduccion: e.tiempoProduccionTi ? e.tiempoProduccionTi : "00:00:00",
  };
}
function H(
  e,
  {
    habitacionHuesped: t = "",
    fechaInicio: o = "",
    fechaFin: n = "",
    etiquetaId: c = "",
    departamentoTicket: a = "",
    tipoWorkOrder: m = "",
  },
) {
  let i = `${{ mantenimientoInterno: "/mantenimiento/api/statistics", mantenimientoExterno: "/tickets/api/statistics", tecnologiaInterno: "/tecnologia/api/statistics", tecnologiaExterno: "/tickets/api/statistics", tickets: "/tickets/api/statistics" }[e]}?habitacionHuesped=${t}&fechaInicio=${o}&fechaFin=${n}&etiqueta=${c}`;
  return (a && (i += `&departamentoTicket=${a}`), m && (i += `&tipo=${m}`), i);
}
function j(
  e,
  {
    habitacionHuesped: t = "",
    fechaInicio: o = "",
    fechaFin: n = "",
    etiquetaId: c = "",
    departamentoTicket: a,
    tipoWorkOrder: m,
  },
) {
  let p = `${e}?habitacionHuesped=${encodeURIComponent(t)}&fechaInicio=${encodeURIComponent(o)}&fechaFin=${encodeURIComponent(n)}&etiqueta=${encodeURIComponent(c)}`;
  return (
    a && (p += `&departamentoTicket=${encodeURIComponent(a)}`),
    m && (p += `&tipo=${encodeURIComponent(m)}`),
    p
  );
}
async function S(e, t, o = !1) {
  const n = document.getElementById("tablaTickets"),
    c = ["mantenimientoExterno", "tecnologiaExterno", "tickets"],
    m = {
      mantenimientoInterno: (i) => v(i),
      mantenimientoExterno: (i) => q(i),
      tickets: (i) => q(i),
      tecnologiaInterno: (i) => F(i),
      tecnologiaExterno: (i) => q(i),
    }[t];
  n.replaceChildren();
  const p = e.map((i) => m(i));
  ((n.innerHTML = `
    <table>
      <thead>
          <tr>
              <th>Folio</th>
              <th>Habitación</th>
              <th>Etiqueta</th>
              <th>Fecha de creación</th>
              <th>Hora de creación</th>
              ${
                t === "mantenimientoInterno"
                  ? `<th>Fecha de Asignación</th>
              <th>Hora de Asignación</th>`
                  : ""
              }
              
              <th>Fecha de completado</th>
              <th>Hora de completado</th>
              <th>Tiempo productivo</th>
              ${c.includes(t) ? "<th>Tiempo esperado</th>" : ""}
          </tr>
      </thead>
      <tbody>
        ${p
          .map(
            (i) => `
          <tr>
              <td>${i.folio}</td>
              <td>${i.habitacion}</td>
              <td>${i.etiqueta}</td>
              <td>${i.fCreacion}</td>
              <td>${i.hCreacion}</td>
              ${
                t === "mantenimientoInterno"
                  ? `<td>${i.fProgreso}</td>
              <td>${i.hProgreso}</td>`
                  : ""
              }
             
              <td>${i.fCierre}</td>
              <td>${i.hCierre}</td>
              <td>${i.tiempoProduccion}</td>
              ${c.includes(t) ? `<td>${i.tiempoEtiqueta}</td>` : ""}
          </tr>
        `,
          )
          .join("")}
      </tbody>
    </table>
  `),
    t == "mantenimientoInterno" || t == "tecnologiaInterno" ? A(p) : M(p, o));
}
async function U(e, t) {
  const o = {
    mantenimientoInterno: "Tickets de Mantenimiento Interno",
    mantenimientoExterno: "Tickets de Mantenimiento de Huéspedes",
    tickets: "Tickets",
    tecnologiaInterno: "Tickets de Tecnología Interno",
    tecnologiaExterno: "Tickets de Tecnología de Huéspedes",
  };
  if (!(t in o)) {
    console.error("Tipo no reconocido:", t);
    return;
  }
  const n = o[t],
    c = ["mantenimientoExterno", "tecnologiaExterno", "tickets"],
    a = document.querySelector(".info-general");
  (a.replaceChildren(),
    (a.innerHTML = `
    <div class="info-box">
    <p><strong>Cantidad de ${n}:</strong></p>
    <p>${e.totalRegistros ? e.totalRegistros : "0"}</p>
    </div>
    <div class="info-box">
    <p><strong>Tiempo Productivo Total:</strong></p>
    <p>${e.totalTiempoActivo ?? "00:00:00"}</p>
    </div>
    <div class="info-box">
    <p><strong>Promedio de Tiempo Productivo:</strong></p>
    <p>${e.promedioTiempoProductivo ?? "00:00:00"}</p>
    </div>
    ${
      c.includes(t)
        ? `
    <div class="info-box">
        <p><strong>Promedio de Tiempo Esperado:</strong></p>
        <p>${e.promedioTiempoEstimado ?? "00:00:00"}</p>
    </div>`
        : ""
    }
    <div class="info-box">
    <p><strong>Porcentaje de Cumplimiento:</strong></p>
    <p>${(e.porcentajeCumplimiento ?? 0).toFixed(2)}%</p>
    </div>
    `));
}
const L = (e) => {
    const t = document.querySelector(".content"),
      o = document.getElementById("emptyResults");
    return !t || !o
      ? (console.warn("No se encontraron los elementos en el DOM."), !0)
      : e.length === 0
        ? (I(t, o), !0)
        : (x(t, o), !1);
  },
  I = (e, t) => {
    (e.style.display !== "none" && (e.style.display = "none"),
      (t.innerHTML = `
        <div class="empty-results">
            <p class="empty-results__message">No encontramos resultados para tu búsqueda.</p>
            <p class="empty-results__suggestion">Intenta con otras etiquetas o revisa los filtros aplicados.</p>
        </div>
    `),
      (t.style.display = "block"));
  },
  x = (e, t) => {
    (e.style.display === "none" && (e.style.display = "block"),
      (t.style.display = "none"));
  },
  M = async (e, t = !1) => {
    var n;
    let o = t ? e : k(e);
    if (o.length > 0) {
      const c = t ? o.map((s) => s.folio) : [],
        a = o.map((s) => {
          const l = s.tiempoProduccion.split(":");
          return parseInt(l[0]) * 3600 + parseInt(l[1]) * 60 + parseInt(l[2]);
        }),
        m = o.map((s) => s.tiempoEtiqueta),
        p = o.map((s) => {
          const l = s.etiqueta || "Sin etiqueta";
          return l.length > 25 ? l.substring(0, 15) + "..." : l;
        }),
        i = a
          .map((s, l) => ({
            time: s,
            expectedTime: m[l],
            label: c.length > 0 ? c[l] : "",
            etiqueta: p[l],
          }))
          .sort((s, l) => l.time - s.time)
          .slice(0, 10),
        d = i.map((s) => s.label),
        h = i.map((s) => s.etiqueta),
        r = i.map((s) => s.time),
        u = i.map((s) => s.expectedTime),
        T = document.getElementById("myParetoChart");
      T && ((n = y.getChart(T)) == null || n.destroy());
      const E = T.getContext("2d");
      new y(E, {
        type: "bar",
        data: {
          labels: d,
          datasets: [
            {
              type: "line",
              label: "Tiempo Esperado (en minutos)",
              data: u,
              backgroundColor: "#ECC705",
              borderColor: "#ECC705",
              borderWidth: 2,
              fill: !1,
              tension: 0.4,
            },
            {
              type: "bar",
              label: "Tiempo Productivo (en minutos)",
              data: r,
              backgroundColor: "#36A8D5",
              borderWidth: 0,
            },
          ],
        },
        options: {
          plugins: {
            legend: {
              display: !0,
              position: "top",
              labels: {
                boxWidth: 15,
                padding: 10,
                color: "#4F4F4F",
                font: { size: 12 },
              },
            },
            tooltip: {
              callbacks: {
                label: function (s) {
                  return s.datasetIndex === 0
                    ? `Tiempo Esperado: ${s.raw} minutos`
                    : `Tiempo Productivo: ${s.raw} minutos`;
                },
              },
            },
          },
          scales: {
            y: {
              beginAtZero: !0,
              title: {
                display: !0,
                text: "Tiempo en minutos",
                color: "#4F4F4F",
                font: { size: 14, weight: "bold" },
              },
              ticks: { color: "#4F4F4F" },
            },
            x: {
              title: {
                display: !0,
                text: t
                  ? "Folio del Ticket y Etiqueta"
                  : "Etiquetas con mayor tiempo productivo",
                color: "#4F4F4F",
                font: { size: 14, weight: "bold" },
              },
              ticks: {
                color: "#4F4F4F",
                callback: function (s, l) {
                  return `${d[l]} (${h[l]})`;
                },
              },
            },
          },
        },
      });
    }
  },
  k = (e) => {
    if (e.length === 0) return [];
    const t = [],
      o = {};
    e.forEach((n) => {
      const c = n.tiempoProduccion.split(":"),
        a = parseInt(c[0]) * 3600 + parseInt(c[1]) * 60 + parseInt(c[2]);
      o[n.etiqueta]
        ? o[n.etiqueta].push({
            tiempoProduccion: a,
            tiempoEtiqueta: n.tiempoEtiqueta,
          })
        : (o[n.etiqueta] = [
            { tiempoProduccion: a, tiempoEtiqueta: n.tiempoEtiqueta },
          ]);
    });
    for (const n in o) {
      const c = o[n].reduce((h, r) => h + r.tiempoProduccion, 0);
      let a = Math.floor(c / 3600),
        m = c % 3600,
        p = Math.floor(m / 60),
        i = m % 60;
      const d = `${a}:${String(p).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
      t.push({
        etiqueta: n,
        tiempoProduccion: d,
        tiempoEtiqueta: o[n][0].tiempoEtiqueta,
      });
    }
    return t;
  },
  A = async (e) => {
    var t;
    if (e.length > 0) {
      const o = e.map((r) => r.folio),
        n = e.map((r) => {
          const u = r.etiqueta || "Sin etiqueta";
          return u.length > 25 ? u.substring(0, 15) + "..." : u;
        }),
        a = e
          .map((r) => {
            if (r.tiempoProduccion) {
              const [u, T, E] = r.tiempoProduccion.split(":").map(Number);
              return u + T / 60 + E / 3600;
            } else return 0;
          })
          .map((r, u) => ({
            time: r > 0 ? r.toFixed(2) : 0,
            label: o[u],
            etiqueta: n[u],
          }))
          .sort((r, u) => u.time - r.time)
          .slice(0, 10),
        m = a.map((r) => r.label),
        p = a.map((r) => r.etiqueta),
        i = a.map((r) => r.time),
        d = document.getElementById("myParetoChart");
      d && ((t = y.getChart(d)) == null || t.destroy());
      const h = d.getContext("2d");
      new y(h, {
        type: "bar",
        data: {
          labels: m,
          datasets: [
            {
              label: "Tiempo Productivo (en horas)",
              data: i,
              backgroundColor: "#36A8D5",
              borderWidth: 0,
            },
          ],
        },
        options: {
          plugins: {
            legend: {
              display: !0,
              position: "top",
              labels: {
                boxWidth: 15,
                padding: 10,
                color: "#4F4F4F",
                font: { size: 12 },
              },
            },
            tooltip: {
              callbacks: {
                label: function (r) {
                  return `Tiempo Productivo: ${r.raw} horas`;
                },
              },
            },
          },
          scales: {
            y: {
              beginAtZero: !0,
              title: {
                display: !0,
                text: "Tiempo en horas",
                color: "#4F4F4F",
                font: { size: 14, weight: "bold" },
              },
              ticks: { color: "#4F4F4F" },
            },
            x: {
              title: {
                display: !0,
                text: "Folio del Ticket y Etiqueta",
                color: "#4F4F4F",
                font: { size: 14, weight: "bold" },
              },
              ticks: {
                color: "#4F4F4F",
                callback: function (r, u) {
                  return `${m[u]} (${p[u]})`;
                },
              },
            },
          },
        },
      });
    }
  };
export { R as a, H as b, U as c, S as d, j as e, L as i, M as r, q as t };
