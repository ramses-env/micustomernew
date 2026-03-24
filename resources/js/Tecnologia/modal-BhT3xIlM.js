import { o as f } from "./erroresFormulario-mIV_7DkH.js";
const w = (b, y) => {
  const A = [
      535, 564, 642, 643, 644, 645, 646, 647, 648, 711, 719, 759, 760, 761, 762,
      763, 764,
    ],
    h = parseInt(b),
    g = parseInt(y);
  return !(A.includes(h) && g >= 1736 && g <= 2184);
};
function $(b) {
  const y = document.querySelectorAll(".abrirModal"),
    s = document.getElementById("contenedor_codigoConfirmacion"),
    p = document.getElementById("cerrar_modalCodigoConfirmacion"),
    A = document.getElementById("modalCodigoConfirmacion"),
    h = document.getElementById("modalAdvertencia"),
    g = document.getElementById("mensajeAdvertencia");
  let m;
  const l = document.getElementById("aceptar");
  (l && l.addEventListener("click", I),
    y.forEach((n) => {
      n.addEventListener("click", (e) => {
        e.preventDefault();
        const r = document.getElementById("codigoConfirmacion");
        if (
          (r &&
            (r.select(),
            r.addEventListener("keypress", (a) => {
              a.key === "Enter" && (a.preventDefault(), l.disabled || I());
            })),
          (m = e.target.getAttribute("data-formulario")),
          m === "eliminarAreaForm")
        ) {
          const a = e.target.getAttribute("data-id");
          B(a);
        } else if (m === "eliminarHLForm") {
          const a = e.target.getAttribute("data-id");
          x(a);
        } else if (m === "eliminarDepartamentoForm") {
          const a = e.target.getAttribute("data-id");
          F(a);
        } else {
          if (!H()) {
            C();
            return;
          }
          s.classList.add("mostrarModal");
        }
      });
    }));
  function B(n) {
    fetch(`/AreaLugar/validate-area/${n}`, {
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
          ? c([
              e.message ||
                "Hubo un error al validar la relación. Inténtelo de nuevo.",
            ])
          : s.classList.add("mostrarModal");
      })
      .catch((e) => {
        (console.error("Error al validar la relación del área:", e),
          c(["Hubo un error al validar la relación. Inténtelo de nuevo."]));
      });
  }
  function x(n) {
    fetch(`/AreaLugar/validate-hl/${n}`, {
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
          ? c([
              e.message ||
                "Hubo un error al validar la relación. Inténtelo de nuevo.",
            ])
          : s.classList.add("mostrarModal");
      })
      .catch((e) => {
        (console.error("Error al validar la relación del área:", e),
          c(["Hubo un error al validar la relación. Inténtelo de nuevo."]));
      });
  }
  function F(n) {
    fetch(`/departamento/${n}/validar-relacion`, {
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
          ? c([
              e.message ||
                "Hubo un error al validar la relación. Inténtelo de nuevo.",
            ])
          : s.classList.add("mostrarModal");
      })
      .catch((e) => {
        (console.error("Error al validar la relación del área:", e),
          c(["Hubo un error al validar la relación. Inténtelo de nuevo."]));
      });
  }
  p.addEventListener("click", (n) => {
    (n.preventDefault(),
      s.classList.remove("mostrarModal"),
      console.log("Modal de confirmación cerrado"));
  });
  function C() {
    (h.classList.add("mostrarModal"),
      console.log("Modal de advertencia mostrado con errores del formulario."));
  }
  document
    .getElementById("cerrar_modalmensajeAdvertencia")
    .addEventListener("click", () => {
      (h.classList.remove("mostrarModal"), j());
    });
  function H() {
    let n = !0,
      e = [];
    const r = document.getElementById(m),
      a = r.querySelectorAll("input, select, textarea");
    let u = !1;
    const d = document.getElementById("toggleSwitch");
    let T = 0,
      L = 0;
    return (
      a.forEach((o) => {
        ((o.name === "idHabitacionHuesped" || o.name === "habitacionLugar") &&
          (T = o.value),
          (o.name === "etiqueta" || o.name === "etiquetaMantenimiento") &&
            (L = o.value));
      }),
      w(L, T)
        ? (a.forEach((o) => {
            if (
              [
                "evidenciaLyf",
                "evidenciaMantenimiento",
                "evidenciaseguimiento",
              ].includes(o.name) &&
              o.files.length > 0
            ) {
              const t = k(o.files[0], o.name);
              t && (e.push(t), (n = !1));
            }
            if (o.name === "evidenciaGlitch" && o.files.length > 0) {
              const t = k(o.files[0], o.name);
              t && (e.push(t), (n = !1));
            }
            function k(t, i) {
              const v = ["jpg", "jpeg", "png", "pdf"],
                D = t.name.split(".").pop().toLowerCase(),
                O = t.size / (1024 * 1024);
              return v.includes(D)
                ? O > 2
                  ? f(i, "tamanoExcedido")
                  : null
                : f(i, "tipoInvalido");
            }
            let M = o.getAttribute("name") || o.getAttribute("id");
            if (o.hasAttribute("required") && !o.value) {
              let t;
              if (
                d &&
                ((!d.checked && M === "fecha_programada") ||
                  (!d.checked && M === "hora_programada"))
              )
                return;
              ((t = f(M)), e.includes(t) || (e.push(t), (n = !1)));
            }
            if (o.name === "descripcionGlitch" || o.name === "solucionGlitch") {
              const t =
                o.name === "descripcionGlitch"
                  ? "descripcionGlitch"
                  : "solucionGlitch";
              if (o.value.trim()) {
                if (o.value.length > 1e3) {
                  const i = f(t, "largo");
                  e.includes(i) || (e.push(i), (n = !1));
                }
              } else {
                const i = f(t, "vacio");
                e.includes(i) || (e.push(i), (n = !1));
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
                "comentarioCierreTicket",
                "comentario",
              ].includes(o.name)
            ) {
              const t = o.name === "nombreObjetoLyf" ? 500 : 200;
              if (o.value.trim().length > t) {
                const i = f(o.name, "largo");
                e.includes(i) || (e.push(i), (n = !1));
              }
            }
            if (
              o.type === "radio" &&
              (o.name === "prioridadTicket" ||
                o.name === "prioridadTi" ||
                (m === "crearTicketMantForm" &&
                  o.name === "tipoMantenimiento")) &&
              !u
            ) {
              const t = r.querySelectorAll(`input[name="${o.name}"]`);
              if (!Array.from(t).some((v) => v.checked)) {
                let v = f(o.name);
                (e.push(v), (n = !1));
              }
              u = !0;
            }
          }),
          (function () {
            // Validación de costo/clasificación
            let t = null;
            const selByName = r.querySelector('input[name="clasificacion"]:checked');
            if (selByName && selByName.value) t = selByName.value;
            const i = r.querySelector("#clasifInterno"),
              v = r.querySelector("#clasifExterno");
            if (!t) {
              i && i.checked && (t = "Interno");
              v && v.checked && (t = "Externo");
            }
            const D =
                r.querySelector("#costo_display") ||
                r.querySelector('input[name="costoMXN"]') ||
                r.querySelector('input[name="costo"]'),
              O =
                D && typeof D.value === "string"
                  ? D.value.replace(/[^0-9.\-]/g, "")
                  : D && D.value != null
                    ? D.value
                    : null;
            const P =
              O !== null && O !== "" && !isNaN(parseFloat(O))
                ? parseFloat(O)
                : null;
            const toggle = document.getElementById("toggleSwitch"),
              fecha = r.querySelector("#fecha_programada"),
              preventivoUI = (toggle && toggle.checked) || (fecha && fecha.value) || !!D;
            // Mostrar advertencias de costo según reglas
            if (t) {
              if (preventivoUI && P === null) {
                e.push(f("costoRequerido"));
                n = !1;
              }
              if (t === "Externo" && P !== null && !(P > 0)) {
                e.push(f("costoExternoMayorCero"));
                n = !1;
              } else if (t === "Interno" && P !== null && P < 0) {
                e.push(f("costoInternoNoNegativo"));
                n = !1;
              }
            }
          })(),
          n ? j() : c(e))
        : (e.push(
            "Estimado usuario, las habitaciones de la torre Piramide ahora cuentan con telefonos IP, por lo que no es posible asignar una etiqueta de teléfono a una habitación de la torre Piramide desde el modulo de Mantenimiento, por favor dirijase al módulo de Tecnología para realizar esta acción.",
          ),
          (n = !1),
          c(e)),
      n
    );
  }
  function c(n) {
    ((g.innerHTML = n.join("<br>")), C());
  }
  function j() {
    g.innerHTML = "";
  }
  function S(n) {
    const e = n;
    ((document.getElementById("modalOkMensaje").innerText = e),
      s.classList.remove("mostrarModal"),
      (A.style.display = "flex"),
      console.log("Modal de éxito mostrado con mensaje:", e));
  }
  function I() {
    const n = {
        tecnologiaInterno: "tecnologia",
        tecnologiaExterno: "tecnologia",
        mantenimientoInterno: "mantenimiento",
        mantenimientoExterno: "mantenimiento",
        tickets: "tickets",
        "lost-found": "lost-found",
        glitch: "glitch",
      },
      e = document.getElementById("codigoConfirmacion").value;
    if ((q("mensajeAdvertenciaCodigo"), e.length !== 8)) {
      E(
        "mensajeAdvertenciaCodigo",
        "El código de confirmación debe tener 8 dígitos.",
      );
      return;
    }
    const r = document.querySelector('meta[name="csrf-token"]');
    if (!r) {
      E("mensajeAdvertenciaCodigo", "El token CSRF no se encontró.");
      return;
    }
    ((l.disabled = !0),
      (l.innerText = "Enviando..."),
      fetch("/validar-codigo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": r.getAttribute("content"),
        },
        body: JSON.stringify({ codigoConfirmacion: e }),
      })
        .then((a) => a.json())
        .then((a) => {
          if (a.success) {
            const u = document.getElementById(m);
            u &&
              b(u).then((d) => {
                d.success
                  ? (S(d.message || "MI acción se realizó correctamente."),
                    (window.location.href = `${window.location.origin}/${n[d.module]}?origin=${d.module}`))
                  : ((l.disabled = !1),
                    R(
                      "mensajeAdvertenciaCodigo",
                      "Hubo un error al enviar el formulario. Inténtalo de nuevo.",
                    ));
              });
          } else
            ((l.disabled = !1),
              (l.innerText = "Reintentar"),
              E(
                "mensajeAdvertenciaCodigo",
                "El código de confirmación es incorrecto.",
              ));
        })
        .catch((a) => {
          (console.error(
            "Error en la solicitud de validación del código:",
            a.message,
          ),
            (l.disabled = !1),
            (l.innerText = "Reintentar"),
            E(
              "mensajeAdvertenciaCodigo",
              "Hubo un error en la validación del código.",
            ));
        }));
  }
  function E(n, e) {
    const r = document.getElementById(n);
    r && ((r.innerHTML = e), (r.style.display = "flex"));
  }
  function R(n, e) {
    const r = document.getElementById(n),
      a = document.getElementById("codigoConfirmacion"),
      u = document.getElementById("title");
    ((a.style.display = "none"),
      (u.style.display = "none"),
      (l.innerText = "Volver a intentar"),
      r && ((r.innerHTML = e), (r.style.display = "flex")));
  }
  function q(n) {
    const e = document.getElementById(n);
    e && ((e.innerHTML = ""), (e.style.display = "none"));
  }
  window.submitForm = I;
}
export { $ as a };
