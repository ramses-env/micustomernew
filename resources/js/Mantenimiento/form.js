import { r as T } from "../chunks/render-O5d7Qf9c.js";
import { a as E } from "../chunks/modal-BhT3xIlM.js";
import { r as R } from "../chunks/render-5D5BnuKx.js";
import { v as m, a as p } from "../chunks/permitirCaracter-kQY0Oo2s.js";
import { o as f } from "../chunks/index-DAjAp7lW.js";
import "../Tickets/retrasados.js";
import "../chunks/erroresFormulario-mIV_7DkH.js";
document.addEventListener("DOMContentLoaded", () => {
  var l, d;
  const g = document.querySelectorAll(".option"),
    s =
      (l = document.getElementById("form")) == null
        ? void 0
        : l.getAttribute("data-user"),
    h =
      (d = document.getElementById("form")) == null
        ? void 0
        : d.getAttribute("data-usuarioDepartamento"),
    o = document.getElementById("container").getAttribute("data-selected");
  let c = o;
  function w() {
    const n = document.getElementById(o);
    (f(o),
      n.classList.add("active"),
      o === "mantenimientoExterno" ? (u(o, n), p()) : u(o, n, s),
      i(),
      m());
  }
  (w(),
    g.forEach((n) => {
      n.addEventListener("click", () => {
        x(n);
      });
    }));
  function x(n) {
    const a = n.dataset.target;
    (f(a), (c = a));
    const r = document.getElementById(a);
    (r.classList.add("active"),
      u(a, r, s),
      i(),
      m(),
      a === "mantenimientoExterno" && p());
  }
  function u(n, a, r) {
    let e;
    const t =
      n === "mantenimientoExterno"
        ? document.getElementById("form").getAttribute("data-url")
        : document.getElementById("form").getAttribute("data-url2");
    (n === "mantenimientoExterno" ? (e = T(t)) : (e = R(t, r, h)),
      a.appendChild(e),
      E(b));
  }
  async function b(n) {
    try {
      const a = new Object({ success: !0, message: "", module: c }),
        r = await fetch(n.action, {
          method: n.method,
          body: new FormData(n),
          headers: {
            "X-CSRF-TOKEN": document
              .querySelector('meta[name="csrf-token"]')
              .getAttribute("content"),
          },
          redirect: "follow",
        });
      return (
        r.ok ||
          ((a.message = `Error en la solicitud: ${r.statusText}`),
          (a.success = !1)),
        a
      );
    } catch (a) {
      ((response.message = `Error en la solicitud: ${a.message}`),
        (response.success = !1));
    }
  }
  function i() {
    ($("#habitacionHuesped").select2({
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
        url: "/api/buscar-habitaciones",
        dataType: "json",
        delay: 250,
        data: function (e) {
          return { search: e.term };
        },
        processResults: function (e) {
          return {
            results: $.map(e, function (t) {
              return { id: t.id, text: t.text };
            }),
          };
        },
        cache: !0,
      },
    }),
      $("#anfitrion").select2({
        placeholder: "Selecciona un anfitrión",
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
          url: "/api/buscar-anfitriones",
          dataType: "json",
          delay: 250,
          data: function (e) {
            const t = $("#anfitrion").data("departamento");
            return { search: e.term, departamento: t };
          },
          processResults: function (e) {
            return {
              results: $.map(e, function (t) {
                return { id: t.idUsuario, text: t.nombreCompleto };
              }),
            };
          },
          cache: !0,
        },
      }));
    const n = $("#departamentoTicket");
    (n.select2({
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
        data: function (e) {
          return { search: e.term };
        },
        processResults: function (e) {
          return {
            results: $.map(e, function (t) {
              return { id: t.id, text: t.text };
            }),
          };
        },
        cache: !0,
      },
    }),
      n.on("select2:select", function (e) {
        const t = e.params.data;
        if ($('#departamentoTicket option[value="' + t.text + '"]').length)
          $("#departamentoTicket").val(t.text).trigger("change");
        else {
          const y = new Option(t.text, t.id, !0, !0);
          $("#departamentoTicket").append(y).trigger("change");
        }
      }),
      $(document).ready(function () {
        $("#habitacionLugar").select2({
          placeholder: "Seleccione una habitación o lugar",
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
            url: "/api/buscar-lugares",
            dataType: "json",
            delay: 250,
            data: function (e) {
              return { search: e.term };
            },
            processResults: function (e) {
              return {
                results: $.map(e, function (t) {
                  return { id: t.id, text: t.text };
                }),
              };
            },
            cache: !0,
          },
        });
      }));
    const a = $("#departamentoGeneral"),
      r = a.data("departamento-seleccionado");
    if (
      (a.select2({
        placeholder: "Seleccione un Departamento",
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
          url: "/api/buscar-departamentosGenerales",
          dataType: "json",
          delay: 250,
          data: function (e) {
            return { search: e.term };
          },
          processResults: function (e) {
            return {
              results: $.map(e, function (t) {
                return { id: t.id, text: t.text };
              }),
            };
          },
          cache: !0,
        },
      }),
      r)
    ) {
      const e = new Option(r.text, r.id, !0, !0);
      a.append(e).trigger("change");
    }
    ($("#etiquetaTi").select2({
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
        url: "/api/buscar-etiquetas-tecnologia",
        dataType: "json",
        delay: 250,
        data: function (e) {
          return { search: e.term };
        },
        processResults: function (e) {
          return {
            results: $.map(e, function (t) {
              return { id: t.id, text: t.text };
            }),
          };
        },
        cache: !0,
      },
    }),
      $("#etiquetaMantenimiento").select2({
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
          url: "/api/buscar-etiquetas-mantenimiento",
          dataType: "json",
          delay: 250,
          data: function (e) {
            return { search: e.term };
          },
          processResults: function (e) {
            return {
              results: $.map(e, function (t) {
                return { id: t.id, text: t.text };
              }),
            };
          },
          cache: !0,
        },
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
          url: "/api/buscar-etiquetas-huespedes",
          dataType: "json",
          delay: 250,
          data: function (e) {
            return { search: e.term, departamentoTicket: "Mantenimiento" };
          },
          processResults: function (e) {
            return {
              results: $.map(e, function (t) {
                return { id: t.id, text: t.text };
              }),
            };
          },
          cache: !0,
        },
      }));
  }
});
