import { a as r } from "../chunks/modal-BhT3xIlM.js";
import "../chunks/erroresFormulario-mIV_7DkH.js";
document.addEventListener("DOMContentLoaded", function () {
  r(o);
  async function o(t) {
    try {
      const e = new Object({ success: !0, message: "", module: "lost-found" }),
        s = await fetch(t.action, {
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
        s.ok ||
          ((e.message = `Error en la solicitud: ${s.statusText}`),
          (e.success = !1)),
        e
      );
    } catch (e) {
      ((response.message = `Error en la solicitud: ${e.message}`),
        (response.success = !1));
    }
  }
});
