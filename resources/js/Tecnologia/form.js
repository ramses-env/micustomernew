import { r as E } from "../chunks/render-O5d7Qf9c.js";
import { a as w } from "../chunks/modal-BhT3xIlM.js";
import { r as x } from "../chunks/render-CX8QlXIH.js";
import { v as d, a as m } from "../chunks/permitirCaracter-kQY0Oo2s.js";
import { o as p } from "../chunks/index-DAjAp7lW.js";
import "../Tickets/retrasados.js";
import "../chunks/erroresFormulario-mIV_7DkH.js";
document.addEventListener("DOMContentLoaded", () => {
  var c, i;
  const g = document.querySelectorAll(".option");
  const v =
      (c = document.getElementById("form")) == null
        ? void 0
        : c.getAttribute("data-user"),
    n = document.getElementById("container").getAttribute("data-selected"),
    f =
      (i = document.getElementById("form")) == null
        ? void 0
        : i.getAttribute("data-usuarioDepartamento");
  let s = n;
  function h() {
    const e = document.getElementById(n);
    (p(n),
      e.classList.add("active"),
      n === "tecnologiaExterno" ? (r(n, e), m()) : r(n, e),
      u(),
      d());
  }
  (h(),
    g.forEach((e) => {
      e.addEventListener("click", () => {
        b(e);
      });
    }));
  function b(e) {
    const t = e.dataset.target;
    (p(t), (s = t));
    const o = document.getElementById(t);
    (o.classList.add("active"),
      r(t, o),
      u(),
      d(),
      t === "tecnologiaExterno" && m());
  }
  function r(e, t, o) {
    let a;
    const l =
      e === "tecnologiaExterno"
        ? document.getElementById("form").getAttribute("data-url")
        : document.getElementById("form").getAttribute("data-url2");
    (e === "tecnologiaExterno" ? (a = E(l)) : (a = x(l, v, f)),
      t.appendChild(a),
      w(y));
  }
  async function y(e) {
    try {
      const t = new Object({ success: !0, message: "", module: s }),
        o = await fetch(e.action, {
          method: e.method,
          body: new FormData(e),
          headers: {
            "X-CSRF-TOKEN": document
              .querySelector('meta[name="csrf-token"]')
              .getAttribute("content"),
          },
          redirect: "follow",
        });
      return (
        o.ok ||
          ((t.message = `Error en la solicitud: ${o.statusText}`),
          (t.success = !1)),
        t
      );
    } catch (t) {
      ((response.message = `Error en la solicitud: ${t.message}`),
        (response.success = !1));
    }
  }
  function u() {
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
      }),
      $("#etiquetaTi").select2({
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
            return { search: e.term, departamentoTicket: "Tecnología" };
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
