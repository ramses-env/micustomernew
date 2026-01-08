import {
  b as g,
  a as v,
  i as b,
  c as T,
  d as k,
  e as F,
} from "./render-DqU6H2Yl.js";
import { h as x, f as S } from "./index-Dr2N8uTs.js";
function C(e, t) {
  const o = g(e, t);
  v.get(o)
    .then((i) => {
      if (!i.success) return;
      const { information: a, tickets: n } = i.data;
      (b(n) || (T(a, e), k(n, e)), n.length);
    })
    .finally(() => {
      x();
    });
}
function h(e, t, o) {
  const i = {
      mantenimientoExterno: { ...t, departamentoTicket: "Mantenimiento" },
      tecnologiaExterno: { ...t, departamentoTicket: "Tecnología" },
      tickets: t,
      mantenimientoInterno: t,
      tecnologiaInterno: t,
    },
    a = g(e, i[e]);
  v.get(a)
    .then((n) => {
      if (!n.success) return;
      const { information: c, tickets: s } = n.data;
      b(s) || (T(c, e), k(s, e, o));
    })
    .finally(() => {
      x();
    });
}
function w(e, t, o) {
  const i = {
    mantenimientoExterno: { ...o, departamentoTicket: "Mantenimiento" },
    tecnologiaExterno: { ...o, departamentoTicket: "Tecnología" },
    tickets: o,
    mantenimientoInterno: o,
    tecnologiaInterno: o,
  };
  return F(t, i[e]);
}
let u = 0;
const U = (e) => {
    const t = document.querySelector(".filtroFecha"),
      o = t.getAttribute("data-url"),
      a = {
        mantenimientoInterno: t.getAttribute("data-urlInterno"),
        mantenimientoExterno: t.getAttribute("data-urlExterno"),
        tecnologiaInterno: t.getAttribute("data-urlInterno"),
        tecnologiaExterno: t.getAttribute("data-urlExterno"),
        tickets: t.getAttribute("data-url"),
      }[e];
    (L(t, o, e), P(e));
    const n = document.getElementById("filterForm"),
      c = t.querySelector("#exportExcelBtn"),
      s = document.getElementById("searchBtn"),
      d = () => {
        var p, f;
        const r = document.querySelector('input[name="fechaInicio"]').value,
          l = document.querySelector('input[name="fechaFin"]').value,
          E = document.querySelector('select[name="habitacionHuesped"]').value,
          I = document.querySelector('select[name="etiqueta"]').value,
          y =
            (p = document.querySelector('select[name="departamentoTicket"]')) ==
            null
              ? void 0
              : p.value,
          q =
            (f = document.querySelector('select[name="tipo"]')) == null
              ? void 0
              : f.value;
        return {
          fechaInicio: r,
          fechaFin: l,
          habitacionHuesped: E,
          etiquetaId: I,
          departamentoTicket: y,
          tipoWorkOrder: q,
        };
      },
      m = (r) =>
        [
          r.habitacionHuesped.length > 0,
          r.etiquetaId.length > 0,
          r.departamentoTicket !== void 0,
        ].some((l) => l === !0);
    (B(),
      n.addEventListener("submit", (r) => {
        r.preventDefault();
        const l = d();
        (h(e, l, m(l)), u++);
      }),
      s.addEventListener("click", () => {
        const r = d();
        (h(e, r, m(r)), u++);
      }),
      c.addEventListener("click", () => {
        const r = d(),
          l = w(e, a, r);
        window.location.href = l;
      }));
  },
  L = (e, t, o) => {
    const i = new Date().toISOString().split("T")[0],
      a = S(),
      n =
        {
          tickets: `<div class="status-item">
              <label for="departamentoTicket">Departamento:</label>
              <select id="departamentoTicket" name="departamentoTicket" class="select2">
                  <option value="" selected>Todos los departamentos</option>
              </select>                        
          </div>`,
          mantenimientoInterno: `<div class="status-item">
              <label for="tipo">Tipo de Mantenimiento:</label>
              <select id="tipo" name="tipo" class="select2">
                  <option value="" selected>Todos los
                      tipos</option>
                      <option value="Preventivo" >Preventivo</option>
                      <option value="Correctivo">Correctivo</option>
              </select>
          </div>`,
          tecnologiaInterno: `<div class="status-item">
              <label for="tipo">Tipo de trabajo:</label>
              <select id="tipo" name="tipo" class="select2">
                  <option value="" selected>Todos los
                      tipos</option>
                      <option value="Preventivo">Preventivo</option>
                      <option value="Correctivo">Correctivo</option>
              </select>
          </div>`,
        }[o] || "";
    e.innerHTML = `
  <form action="${t}" method="GET" id="filterForm">
      <div class="filtros-horizontal">
          <div class="status-item">
              <label for="fechaInicio">Fecha Inicio:</label>
              <input type="date" name="fechaInicio" value="${a}">
          </div>
          <div class="status-item">
              <label for="fechaFin">Fecha Fin:</label>
              <input type="date" name="fechaFin" value="${i}">
          </div>

          <div class="status-item">
              <label for="habitacionLugar">Lugar:</label>
              <select id="habitacionLugar" name="habitacionHuesped" class="select2">
                  <option value="" selected>Todas las
                      habitaciones</option>
              </select>
          </div>
          <div class="status-item">
              <label for="etiqueta">Etiqueta:</label>
              <select id="etiqueta" name="etiqueta" class="select2">
                  <option value="" selected>Todas las
                      etiquetas</option>
              </select>
          </div>
          ${n}
          <div class="status-item button-container" id="searchBtn">
              <button type="submit" class="btn-accion">Filtrar</button>
          </div>
          <div class="status-item button-container">
              <a id="exportExcelBtn"
                  class="btn-accion">Exportar</a>
          </div>
      </div>
  </form>`;
  },
  A = () => {
    const e = document.getElementById("filterForm");
    u > 0 &&
      (e.reset(),
      $("#habitacionLugar").val(null).trigger("change"),
      $("#etiqueta").val(null).trigger("change"),
      $("#departamentoTicket").length &&
        $("#departamentoTicket").val(null).trigger("change"),
      (u = 0));
  };
function B() {
  const e = document.querySelector('input[name="fechaInicio"]'),
    t = document.querySelector('input[name="fechaFin"]');
  (e.addEventListener("change", () => {
    e.value > t.value && (e.value = t.value);
  }),
    t.addEventListener("change", () => {
      t.value < e.value && (t.value = e.value);
    }));
}
const P = (e) => {
  const t = {
      tickets: { url: "/api/buscar-etiquetas-huespedes" },
      mantenimientoExterno: {
        url: "/api/buscar-etiquetas-huespedes",
        departamentoTicket: "Mantenimiento",
      },
      mantenimientoInterno: { url: "/api/buscar-etiquetas-mantenimiento" },
      tecnologiaInterno: { url: "/api/buscar-etiquetas-tecnologia" },
      tecnologiaExterno: {
        url: "/api/buscar-etiquetas-huespedes",
        departamentoTicket: "Tecnología",
      },
    }[e],
    o = {
      tickets: { url: "/api/buscar-habitaciones" },
      mantenimientoExterno: { url: "/api/buscar-habitaciones" },
      mantenimientoInterno: { url: "/api/buscar-lugares" },
      tecnologiaInterno: { url: "/api/buscar-lugares" },
      tecnologiaExterno: { url: "/api/buscar-habitaciones" },
    }[e];
  ($("#habitacionLugar").select2({
    placeholder: "Selecciona una habitación",
    allowClear: !0,
    minimumInputLength: 0,
    dropdownPosition: "below",
    language: {
      noResults: function () {
        return "No se encontraron resultados";
      },
      searching: function () {
        return "Buscando...";
      },
    },
    ajax: {
      url: o.url,
      dataType: "json",
      delay: 250,
      data: function (a) {
        return { search: a.term };
      },
      processResults: function (a) {
        return {
          results: $.map(a, function (n) {
            return { id: n.id, text: n.text };
          }),
        };
      },
      cache: !0,
    },
  }),
    $('select[data-source="etiquetaTicket"]').each(function () {
      const a = $(this),
        n = a.data("source");
      a.select2({
        placeholder: "Selecciona una etiqueta",
        allowClear: !0,
        minimumInputLength: 0,
        dropdownPosition: "below",
        language: {
          noResults: function () {
            return "No se encontraron resultados";
          },
          searching: function () {
            return "Buscando...";
          },
        },
        ajax: {
          url: "/api/buscar-etiquetas",
          dataType: "json",
          delay: 250,
          data: function (c) {
            return { search: c.term, source: n };
          },
          processResults: function (c) {
            return {
              results: $.map(c, function (s) {
                return { id: s.id, text: s.text + " - " + s.departamento };
              }),
            };
          },
          cache: !0,
        },
      });
    }));
  const i = $("#departamentoTicket");
  (i.select2({
    placeholder: "Seleccione un Departamento Ticket",
    allowClear: !0,
    minimumInputLength: 0,
    dropdownPosition: "below",
    language: {
      noResults: function () {
        return "No se encontraron resultados";
      },
      searching: function () {
        return "Buscando...";
      },
    },
    ajax: {
      url: "/api/buscar-departamentoTickets",
      dataType: "json",
      delay: 250,
      data: function (a) {
        return { search: a.term };
      },
      processResults: function (a) {
        return {
          results: $.map(a, function (n) {
            return { id: n.id, text: n.text };
          }),
        };
      },
      cache: !0,
    },
  }),
    i.on("select2:select", function (a) {
      const n = a.params.data;
      if ($('#departamentoTicket option[value="' + n.text + '"]').length)
        $("#departamentoTicket").val(n.text).trigger("change");
      else {
        const c = new Option(n.text, n.id, !0, !0);
        $("#departamentoTicket").append(c).trigger("change");
      }
    }),
    $("#etiqueta").select2({
      placeholder: "Selecciona una etiqueta",
      allowClear: !0,
      minimumInputLength: 0,
      dropdownPosition: "below",
      language: {
        noResults: function () {
          return "No se encontraron resultados";
        },
        searching: function () {
          return "Buscando...";
        },
      },
      ajax: {
        url: t.url,
        dataType: "json",
        delay: 250,
        data: function (a) {
          return {
            search: a.term,
            departamentoTicket: t.departamentoTicket ?? "",
          };
        },
        processResults: function (a) {
          return {
            results: $.map(a, function (n) {
              return { id: n.id, text: n.text };
            }),
          };
        },
        cache: !0,
      },
    }));
};
export { C as l, A as r, U as s };
