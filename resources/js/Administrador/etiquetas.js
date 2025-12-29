document.addEventListener("DOMContentLoaded", () => {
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
      data: function (t) {
        return { search: t.term, exclude: "manto,ti" };
      },
      processResults: function (t) {
        return {
          results: $.map(t, function (e) {
            return { id: e.id, text: e.text };
          }),
        };
      },
      cache: !0,
    },
  }),
    n.on("select2:select", function (t) {
      const e = t.params.data;
      if ($('#departamentoTicket option[value="' + e.text + '"]').length)
        $("#departamentoTicket").val(e.text).trigger("change");
      else {
        const a = new Option(e.text, e.id, !0, !0);
        $("#departamentoTicket").append(a).trigger("change");
      }
    }));
});
