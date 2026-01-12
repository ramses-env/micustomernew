import { C as g } from "./Buscador/statistics.js";
const y = async (r) => {
    const m = document.getElementById("myPieChart").getContext("2d"),
      a = Number(document.getElementById("totalPendientes").getAttribute("data-lost")),
      c = Number(document.getElementById("totalCompletados").getAttribute("data-lost")),
      d = Number(document.getElementById("totalVencidos").getAttribute("data-lost")),
      u = a + c + d,
      o = {
        labels: ["Pendientes", "Completados", "Vencidos"],
        datasets: [
          {
            data: [a, c, d],
            backgroundColor: ["#36A8D5", "#70AD47", "#9D1D1E"],
          },
        ],
      };
    new g(m, {
      type: "pie",
      data: o,
      options: {
        responsive: !0,
        maintainAspectRatio: !1,
        plugins: {
          legend: {
            display: !0,
            position: "right",
            labels: {
              font: { size: 14, family: "'Poppins', sans-serif" },
              generateLabels: function (e) {
                const t = e.data.datasets,
                  n = t[0].data.reduce((i, s) => i + s, 0);
                return e.data.labels.map((i, s) => {
                  const p = ((t[0].data[s] / n) * 100).toFixed(2);
                  return {
                    text: `${i}: ${p}%`,
                    fillStyle: t[0].backgroundColor[s],
                    lineWidth: 1,
                    hidden: !1,
                    index: s,
                  };
                });
              },
            },
          },
          tooltip: {
            callbacks: {
              label: function (e) {
                const t = e.label || "",
                  n = e.raw,
                  i = ((n / u) * 100).toFixed(2);
                return `${t}: ${n} objetos (${i}%)`;
              },
            },
            titleFont: { size: 14, family: "'Poppins', sans-serif" },
            bodyFont: { size: 12, family: "'Poppins', sans-serif" },
          },
        },
      },
    });
  },
  h = async (r) => {
    const m = document.getElementById("myPieChart").getContext("2d"),
      a = await fetch(r)
        .then((o) => o.json())
        .catch((o) => console.error("Error al cargar las estadísticas:", o)),
      c = a == null ? void 0 : a.labels,
      d = a == null ? void 0 : a.totalGlitches,
      u = d.reduce((o, e) => o + e, 0);
    new g(m, {
      type: "pie",
      data: {
        labels: c,
        datasets: [
          {
            data: d,
            backgroundColor: c.map(
              () => `#${Math.floor(Math.random() * 16777215).toString(16)}`,
            ),
          },
        ],
      },
      options: {
        responsive: !0,
        maintainAspectRatio: !1,
        plugins: {
          legend: {
            position: "right",
            labels: {
              font: { size: 14, family: "'Poppins', sans-serif" },
              generateLabels: function (o) {
                const e = o.data;
                return e.labels.map(function (t, n) {
                  const s = ((e.datasets[0].data[n] / u) * 100).toFixed(2),
                    l = e.datasets[0].backgroundColor[n];
                  return {
                    text: `${t}: ${s}%`,
                    fillStyle: l,
                    strokeStyle: l,
                    hidden: !1,
                    index: n,
                  };
                });
              },
            },
          },
          tooltip: {
            callbacks: {
              label: function (o) {
                const e = o.label || "",
                  t = o.raw,
                  n = ((t / u) * 100).toFixed(2);
                return `${e}: ${t} glitches (${n}%)`;
              },
            },
            titleFont: { size: 14, family: "'Poppins', sans-serif" },
            bodyFont: { size: 12, family: "'Poppins', sans-serif" },
          },
        },
      },
    });
  };
document.addEventListener("DOMContentLoaded", function () {
  var d, u, o;
  const r =
      (d = document.getElementById("moduleType")) == null
        ? void 0
        : d.getAttribute("data-module"),
    m = document.getElementById("tablaTickets"),
    a = document.getElementById("exportExcelBtn"),
    c = document.getElementById("percentage");
  if (c) {
    const e = c.getAttribute("data-porcentaje");
    c.style.width = e + "%";
  }
  if (m) {
    let e;
    const t = document.querySelector('input[name="fechaInicio"]').value,
      n = document.querySelector('input[name="fechaFin"]').value,
      i =
        (u = document.querySelector('select[name="estatus"]')) == null
          ? void 0
          : u.value,
      s = (o = document.getElementById("area")) == null ? void 0 : o.value;
    (r === "lost-found" &&
      ((e = `${window.location.origin}/lost-found/api/estadisticas?fechaInicio=${t}&fechaFin=${n}&estatus=${i}`),
      y()),
      r === "glitch" &&
        ((e = `${window.location.origin}/glitch/api/estadisticas?fechaInicio=${t}&fechaFin=${n}&area=${s}`),
        h(e)));
  }
  a &&
    a.addEventListener("click", function (e) {
      var p, f;
      const t = document.querySelector('input[name="fechaInicio"]').value,
        n = document.querySelector('input[name="fechaFin"]').value,
        i =
          (p = document.querySelector('select[name="estatus"]')) == null
            ? void 0
            : p.value,
        s = (f = document.getElementById("area")) == null ? void 0 : f.value;
      let l;
      (r === "lost-found" &&
        ((l = `${window.location.origin}/lost-found/export-excel`),
        (l += `?fechaInicio=${encodeURIComponent(t)}&fechaFin=${encodeURIComponent(n)}&estatus=${encodeURIComponent(i)}`)),
        r === "glitch" &&
          ((l = `${window.location.origin}/glitch/export-excel`),
          (l += `?fechaInicio=${encodeURIComponent(t)}&fechaFin=${encodeURIComponent(n)}&area=${encodeURIComponent(s)}`)),
        this.setAttribute("href", l));
    });
});
