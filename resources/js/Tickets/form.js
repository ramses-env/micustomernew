import { a as r } from "../chunks/modal-BhT3xIlM.js";
import "../chunks/erroresFormulario-mIV_7DkH.js";
document.addEventListener("DOMContentLoaded", function () {
  const s = new URLSearchParams(window.location.search).get("origin"),
    n = {
      tecnologia: "tecnologiaExterno",
      mantenimiento: "mantenimientoExterno",
      tickets: "tickets",
    };
  r(a);
  async function a(t) {
    try {
      const e = new Object({
          success: !0,
          message: "",
          module: n[s] ?? "tickets",
        }),
        o = await fetch(t.action, {
          method: t.method,
          body: new FormData(t),
          headers: {
            "X-CSRF-TOKEN": document
              .querySelector('meta[name="csrf-token"]')
              .getAttribute("content"),
          },
          redirect: "follow",
        });
      return (
        o.ok ||
          ((e.message = `Error en la solicitud: ${o.statusText}`),
          (e.success = !1)),
        e
      );
    } catch (e) {
      ((response.message = `Error en la solicitud: ${e.message}`),
        (response.success = !1));
    }
  }
});
