import { o as c } from "./chunks/erroresFormulario-mIV_7DkH.js";
const L = document.querySelectorAll(".abrirModal"),
  d = document.getElementById("contenedor_codigoConfirmacion"),
  I = document.getElementById("cerrar_modalCodigoConfirmacion"),
  T = document.getElementById("modalCodigoConfirmacion"),
  A = document.getElementById("modalAdvertencia"),
  b = document.getElementById("mensajeAdvertencia");
let s;
const y = document.getElementById("aceptar");
y && y.addEventListener("click", h);
L.forEach((o) => {
  o.addEventListener("click", (e) => {
    e.preventDefault();
    const r = document.getElementById("codigoConfirmacion");
    if (
      (r &&
        (r.select(),
        r.addEventListener("keypress", (i) => {
          i.key === "Enter" && (i.preventDefault(), h());
        })),
      (s = e.target.getAttribute("data-formulario")),
      s === "eliminarAreaForm")
    ) {
      const i = e.target.getAttribute("data-id");
      k(i);
    } else if (s === "eliminarHLForm") {
      const i = e.target.getAttribute("data-id");
      B(i);
    } else if (s === "eliminarDepartamentoForm") {
      const i = e.target.getAttribute("data-id");
      S(i);
    } else {
      if (!F()) {
        j();
        return;
      }
      d.classList.add("mostrarModal");
    }
  });
});
function k(o) {
  fetch(`/AreaLugar/validate-area/${o}`, {
    method: "GET",
    headers: {
      "X-CSRF-TOKEN": document
        .querySelector('meta[name="csrf-token"]')
        .getAttribute("content"),
      Accept: "application/json",
    },
  })
    .then((e) => e.json())
    .then((e) => {
      e.success === !1
        ? l([
            e.message ||
              "Hubo un error al validar la relación. Inténtelo de nuevo.",
          ])
        : d.classList.add("mostrarModal");
    })
    .catch((e) => {
      (console.error("Error al validar la relación del área:", e),
        l(["Hubo un error al validar la relación. Inténtelo de nuevo."]));
    });
}
function B(o) {
  fetch(`/AreaLugar/validate-hl/${o}`, {
    method: "GET",
    headers: {
      "X-CSRF-TOKEN": document
        .querySelector('meta[name="csrf-token"]')
        .getAttribute("content"),
      Accept: "application/json",
    },
  })
    .then((e) => e.json())
    .then((e) => {
      e.success === !1
        ? l([
            e.message ||
              "Hubo un error al validar la relación. Inténtelo de nuevo.",
          ])
        : d.classList.add("mostrarModal");
    })
    .catch((e) => {
      (console.error("Error al validar la relación del área:", e),
        l(["Hubo un error al validar la relación. Inténtelo de nuevo."]));
    });
}
function S(o) {
  fetch(`/departamento/${o}/validar-relacion`, {
    method: "GET",
    headers: {
      "X-CSRF-TOKEN": document
        .querySelector('meta[name="csrf-token"]')
        .getAttribute("content"),
      Accept: "application/json",
    },
  })
    .then((e) => e.json())
    .then((e) => {
      e.success === !1
        ? l([
            e.message ||
              "Hubo un error al validar la relación. Inténtelo de nuevo.",
          ])
        : d.classList.add("mostrarModal");
    })
    .catch((e) => {
      (console.error("Error al validar la relación del área:", e),
        l(["Hubo un error al validar la relación. Inténtelo de nuevo."]));
    });
}
I.addEventListener("click", (o) => {
  (o.preventDefault(),
    d.classList.remove("mostrarModal"),
    console.log("Modal de confirmación cerrado"));
});
function j() {
  (A.classList.add("mostrarModal"),
    console.log("Modal de advertencia mostrado con errores del formulario."));
}
document
  .getElementById("cerrar_modalmensajeAdvertencia")
  .addEventListener("click", () => {
    (A.classList.remove("mostrarModal"), M());
  });
function F() {
  let o = !0,
    e = [];
  const r = document.getElementById(s),
    i = r.querySelectorAll("input, select, textarea");
  let E = !1;
  const u = document.getElementById("toggleSwitch");
  return (
    i.forEach((a) => {
      if (
        ["evidenciaLyf", "evidenciaMantenimiento"].includes(a.name) &&
        a.files.length > 0
      ) {
        const n = g(a.files[0], a.name);
        n && (e.push(n), (o = !1));
      }
      if (a.name === "evidenciaGlitch" && a.files.length > 0) {
        const n = g(a.files[0], a.name);
        n && (e.push(n), (o = !1));
      }
      if (a.name === "evidenciaseguimiento" && a.files.length > 0) {
        const n = g(a.files[0], a.name);
        n && (e.push(n), (o = !1));
      }
      function g(n, t) {
        const m = ["jpg", "jpeg", "png", "pdf"],
          C = n.name.split(".").pop().toLowerCase(),
          p = n.size / (1024 * 1024);
        return m.includes(C)
          ? p > 2
            ? c(t, "tamanoExcedido")
            : null
          : c(t, "tipoInvalido");
      }
      let v = a.getAttribute("name") || a.getAttribute("id");
      if (a.hasAttribute("required") && !a.value) {
        let n;
        if (
          u &&
          ((!u.checked && v === "fecha_programada") ||
            (!u.checked && v === "hora_programada"))
        )
          return;
        ((n = c(v)), e.includes(n) || (e.push(n), (o = !1)));
      }
      if (a.name === "descripcionGlitch" || a.name === "solucionGlitch") {
        const n =
          a.name === "descripcionGlitch"
            ? "descripcionGlitch"
            : "solucionGlitch";
        if (a.value.trim()) {
          if (a.value.length > 1e3) {
            const t = c(n, "largo");
            e.includes(t) || (e.push(t), (o = !1));
          }
        } else {
          const t = c(n, "vacio");
          e.includes(t) || (e.push(t), (o = !1));
        }
      }
      if (
        [
          "comentarioTi",
          "comentarioMantenimiento",
          "descripcionTicket",
          "comentarioFinalTicket",
          "comentarioFinalMantenimiento",
          "comentarioFinalTi",
          "nombreObjetoLyf",
          "comentario",
        ].includes(a.name)
      ) {
        const n =
          a.name === "nombreObjetoLyf" || a.name === "comentario" ? 500 : 200;
        if (a.value.trim().length > n) {
          const t = c(a.name, "largo");
          e.includes(t) || (e.push(t), (o = !1));
        }
      }
      if (
        a.type === "radio" &&
        (a.name === "prioridadTicket" || a.name === "prioridadTi" || a.name === "prioridadMantenimiento") &&
        !E
      ) {
        const n = r.querySelectorAll(`input[name="${a.name}"]`);
        if (!Array.from(n).some((m) => m.checked)) {
          const key = a.name === "prioridadMantenimiento" ? "prioridadTi" : a.name;
          let m = c(key);
          (e.push(m), (o = !1));
        }
        E = !0;
      }
    }),
    (function () {
      try {
        const form = r;
        // Detectar clasificación robustamente
        let clasif = null;
        const selByName = form.querySelector('input[name="clasificacion"]:checked');
        if (selByName && selByName.value) clasif = selByName.value;
        const chkInt = form.querySelector("#clasifInterno");
        const chkExt = form.querySelector("#clasifExterno");
        if (!clasif) {
          chkInt && chkInt.checked && (clasif = "Interno");
          chkExt && chkExt.checked && (clasif = "Externo");
        }
        const costoInput =
          form.querySelector("#costo_display") ||
          form.querySelector('input[name="costoMXN"]') ||
          form.querySelector('input[name="costo"]');
        const raw =
          costoInput && typeof costoInput.value === "string"
            ? costoInput.value.replace(/[^0-9.\-]/g, "")
            : costoInput && costoInput.value != null
              ? costoInput.value
              : null;
        const costo =
          raw !== null && raw !== "" && !isNaN(parseFloat(raw))
            ? parseFloat(raw)
            : null;
        // Considerar activo el bloque preventivo si el switch está encendido o hay fecha programada o existe el input de costo
        const toggle = document.getElementById("toggleSwitch");
        const fecha = form.querySelector("#fecha_programada");
        const preventivoUI =
          (toggle && toggle.checked) || (fecha && fecha.value) || !!costoInput;
        if (clasif) {
          if (preventivoUI && costo === null) {
            e.push(c("costoRequerido"));
            o = !1;
          }
          if (clasif === "Externo" && costo !== null && !(costo > 0)) {
            e.push(c("costoExternoMayorCero"));
            o = !1;
          } else if (clasif === "Interno" && costo !== null && costo < 0) {
            e.push(c("costoInternoNoNegativo"));
            o = !1;
          }
        }
      } catch {}
    })(),
    o ? M() : l(e),
    o
  );
}
function l(o) {
  ((b.innerHTML = o.join("<br>")), j());
}
function M() {
  b.innerHTML = "";
}
function H(o) {
  const e = o;
  ((document.getElementById("modalOkMensaje").innerText = e),
    d.classList.remove("mostrarModal"),
    (T.style.display = "flex"),
    console.log("Modal de éxito mostrado con mensaje:", e));
}
function h() {
  const o = document.getElementById("codigoConfirmacion").value;
  if ((x("mensajeAdvertenciaCodigo"), o.length !== 8)) {
    f(
      "mensajeAdvertenciaCodigo",
      "El código de confirmación debe tener 8 dígitos.",
    );
    return;
  }
  const e = document.querySelector('meta[name="csrf-token"]');
  if (!e) {
    f("mensajeAdvertenciaCodigo", "El token CSRF no se encontró.");
    return;
  }
  fetch("/validar-codigo", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRF-TOKEN": e.getAttribute("content"),
    },
    body: JSON.stringify({ codigoConfirmacion: o }),
  })
    .then((r) => r.json())
    .then((r) => {
      r.success
        ? (document.getElementById(s).submit(),
          H(r.message || "MI acción se realizó correctamente."))
        : f(
            "mensajeAdvertenciaCodigo",
            "El código de confirmación es incorrecto.",
          );
    })
    .catch((r) => {
      (console.error("Error en la solicitud de validación del código:", r),
        f(
          "mensajeAdvertenciaCodigo",
          "Hubo un error en la validación del código.",
        ));
    });
}
function f(o, e) {
  const r = document.getElementById(o);
  r && ((r.innerHTML = e), (r.style.display = "flex"));
}
function x(o) {
  const e = document.getElementById(o);
  e && ((e.innerHTML = ""), (e.style.display = "none"));
}
window.submitForm = h;
