import { a as I, t as $, r as S } from "../chunks/render-DqU6H2Yl.js";
import { h as b } from "../chunks/index-Dr2N8uTs.js";
import "../Buscador/statistics.js";
document.addEventListener("DOMContentLoaded", function () {
  var a, u, r;
  const l = document.getElementById("exportExcelBtn"),
    p = document.querySelector('input[name="fechaInicio"]').value,
    h = document.querySelector('input[name="fechaFin"]').value,
    c =
      (a = document.querySelector('select[name="habitacionHuesped"]')) == null
        ? void 0
        : a.value,
    o =
      (u = document.querySelector('select[name="etiquetaTicket"]')) == null
        ? void 0
        : u.value,
    i =
      (r = document.querySelector('select[name="departamentoTicket"]')) == null
        ? void 0
        : r.value,
    f = `${window.location.origin}/tickets/api/statistics?fechaInicio=${p}&fechaFin=${h}&habitacionHuesped=${c}&etiqueta=${o}&departamentoTicket=${i}`,
    k = c != "0" || o != "0" || i != "";
  (I.get(f)
    .then((e) => {
      if (!e.success) return;
      const { tickets: t } = e.data,
        n = t.map($);
      S(n, k);
    })
    .finally(() => {
      b();
    }),
    l.addEventListener("click", function (e) {
      var s, d, m;
      const t = document.querySelector('input[name="fechaInicio"]').value,
        n = document.querySelector('input[name="fechaFin"]').value,
        q =
          (s = document.querySelector('select[name="habitacionHuesped"]')) ==
          null
            ? void 0
            : s.value,
        v =
          (d = document.querySelector('select[name="etiquetaTicket"]')) == null
            ? void 0
            : d.value,
        T =
          (m = document.querySelector('select[name="departamentoTicket"]')) ==
          null
            ? void 0
            : m.value,
        y = `${window.location.origin}/tickets/export-excel?fechaInicio=${encodeURIComponent(t)}&fechaFin=${encodeURIComponent(n)}&habitacionHuesped=${encodeURIComponent(q)}&etiquetaTicket=${encodeURIComponent(v)}&departamentoTicket=${encodeURIComponent(T)}`;
      this.setAttribute("href", y);
    }));
});
