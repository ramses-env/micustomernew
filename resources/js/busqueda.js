document.addEventListener("DOMContentLoaded", function () {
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
    $('select[data-source="etiqueta"]').each(function () {
      const e = $(this);
      (e.data("source"),
        e.select2({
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
            data: function (t) {
              return { search: t.term };
            },
            processResults: function (t) {
              return {
                results: $.map(t, function (n) {
                  return { id: n.id, text: n.text + " - " + n.departamento };
                }),
              };
            },
            cache: !0,
          },
        }));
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
  const o = $("#departamentoTicket");
  (o.select2({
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
        return { search: e.term, exclude: "Mantenimiento,Tecnología" };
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
    o.on("select2:select", function (e) {
      const t = e.params.data;
      if ($('#departamentoTicket option[value="' + t.text + '"]').length)
        $("#departamentoTicket").val(t.text).trigger("change");
      else {
        const n = new Option(t.text, t.id, !0, !0);
        $("#departamentoTicket").append(n).trigger("change");
      }
    }),
    $(".etiqueta-estadisticas").each(function () {
      $(this).select2({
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
          data: function (t) {
            return {
              search: t.term,
              departamentoTicket: $("#departamentoTicket").val(),
            };
          },
          processResults: function (t) {
            return {
              results: $.map(t, function (n) {
                return { id: n.id, text: n.text };
              }),
            };
          },
          cache: !0,
        },
      });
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
    }));
});
