import { o as f } from "../Tickets/retrasados.js";
function u(i, e, o) {
  fetch(`/api/${o}/download-evidencia/${e}/${i}`)
    .then((a) => {
      if (!a.ok) throw new Error(`Error ${a.status}: ${a.statusText}`);
      return a.json();
    })
    .then((a) => {
      const t = atob(a.base64),
        r = new Array(t.length);
      for (let d = 0; d < t.length; d++) r[d] = t.charCodeAt(d);
      const l = new Uint8Array(r),
        c = new Blob([l], { type: a.mimeType }),
        n = URL.createObjectURL(c),
        s = document.createElement("a");
      ((s.href = n),
        s.setAttribute("download", a.filename),
        document.body.appendChild(s),
        s.click(),
        document.body.removeChild(s),
        URL.revokeObjectURL(n));
    })
    .catch((a) =>
      console.error("Error al descargar el archivo de evidencia:", a.message),
    );
}
function v(i) {
  const e = i.mantenimiento,
    o =
      e.areaNombre && e.habitacionLugarNombre
        ? `${e.areaNombre} - ${e.habitacionLugarNombre}`
        : "Habitación o Lugar no asignado";
  e.evidenciaMantenimiento;
  let a = "";
  if (i.comentariosSeguimiento.length > 0) {
    const c = i.comentariosSeguimiento.sort(
      (n, s) => new Date(s.fechaseguimiento) - new Date(n.fechaseguimiento),
    );
    c.forEach((n, s) => {
      const d = n.fechaseguimiento
          ? new Date(n.fechaseguimiento).toLocaleDateString()
          : "Fecha no disponible",
        m = c.length - s;
      a += `
             <div class="comentario-seguimiento">
                 <div class="comentario-header">
                     <p><strong><span class="seguimiento-numero">Seguimiento ${m}  |  </span> 
                     <span class="nombre-anfitrion">${n.anfitrionseguimiento}</span></strong></p>
                 </div>
                 <div class="comentario-body">
                     <p><strong>Fecha:</strong> ${d}</p>
                     <p><strong>Comentario:</strong> ${n.comentario || "Sin comentario"}</p>
                     <p><strong>Evidencia:</strong></p>
                     ${
                       n.evidenciaseguimiento
                         ? `
                             <button id="${n.seguimiento_id}" class="btn-descargar-evidencia btn-seguimiento"
                             data-id="${n.seguimiento_id}" data-nombreevidencia="${n.evidenciaseguimiento}">
                                 <i class="fa fa-download" style="margin-right: 5px;"></i> Descargar Evidencia
                             </button>
                         `
                         : "<p><em>No hay evidencia disponible para este comentario de seguimiento.</em></p>"
                     }
                 </div>
             </div>
         `;
    });
  } else a = "<p><em>No hay comentarios de seguimiento disponibles.</em></p>";
  const t = `
<h1>Mantenimiento - <span style="color: var(--azul);">${e.folioMantenimiento || "Sin folio"}</span></h1>
<div class="modal_body">

<p><strong>Estatus:</strong>
  <span class="estatus ${e.estatusMantenimiento ? e.estatusMantenimiento.replace(/\s+/g, "").toLowerCase() : "sin-estatus"}">
      ${e.estatusMantenimiento || "Sin estatus"}
      <i class="fa-solid fa-circle estatus ${e.estatusMantenimiento ? e.estatusMantenimiento.replace(/\s+/g, "").toLowerCase() : "sin-estatus"}" style="margin-left:10px;"></i>
  </span>
</p>

<p><strong>Prioridad:</strong>
  <span class="prioridad-${e.prioridadMantenimiento ? e.prioridadMantenimiento.toLowerCase().trim().replace(" ", "") : "sin-prioridad"}">
      ${e.prioridadMantenimiento || "Sin capturar"}
      <i class="fa-solid fa-triangle-exclamation prioridad ${e.prioridadMantenimiento ? e.prioridadMantenimiento.toLowerCase().trim().replace(" ", "") : "sin-prioridad"}"></i>
  </span>
</p>
<p><strong>Tipo de Mantenimiento:</strong> ${e.tipo || "Desconocido"}</p>
<p><strong>Lugar:</strong> ${o}</p>

<p><strong>Etiqueta:</strong> 
  ${e.etiquetaNombre || "Sin etiqueta"}
</p>

<p><strong>Fecha de Creación:</strong> ${e.fCreacionMantenimiento ? new Date(e.fCreacionMantenimiento).toLocaleDateString() : "Sin capturar"}</p>

<p><strong>Fecha de Compromiso:</strong> ${e.fCompromisoMantenimiento ? new Date(e.fCompromisoMantenimiento).toLocaleDateString() : "Sin compromiso"}</p>

<p><strong>Anfitrión a cargo:</strong> ${e.nombreAnfitrion || "Sin asignar"}</p>

<p><strong>Comentario:</strong> ${e.comentarioMantenimiento || "Sin comentario"}</p>


      <p><strong>Comentario Final:</strong> ${e.comentarioFinalMantenimiento ? e.comentarioFinalMantenimiento : "Sin capturar"}</p>

<!-- Evidencia -->
<p><strong>Evidencia:</strong></p>
${
  e.evidenciaMantenimiento
    ? `
  <button id="descargar-evidencia" class="btn-descargar-evidencia">
      <i class="fa fa-download" style="margin-right: 5px;"></i> Descargar Evidencia
  </button>`
    : "<p><em>No hay evidencia disponible para este ticket de mantenimiento.</em></p>"
}


<h1><span style="color: var(--azul);"> Seguimiento a solicitud </span></h1>

      <!-- Comentarios de seguimiento -->
${a}
</div>
`;
  document.querySelector(".modal-content").innerHTML = t;
  const r = document.getElementById("descargar-evidencia");
  (r &&
    r.addEventListener("click", () =>
      u(e.evidenciaMantenimiento, e.idModuloMantenimiento, "mantenimiento"),
    ),
    document.querySelectorAll(".btn-seguimiento").forEach((c) => {
      c.addEventListener("click", () => {
        const n = c.getAttribute("data-id"),
          s = c.getAttribute("data-nombreevidencia");
        u(s, n, "mantenimiento");
      });
    }));
}
const b = (i, e, o, a, t, r) => {
    const l = {
      Retrasado: `<a href="${window.location.origin}/mantenimiento/${a}/completar"><i id="iconoCompletar" class="fa-solid fa-circle-check complete"></i></a>`,
      Pendiente: `<a href="${window.location.origin}/mantenimiento/${a}/asignar-anfitrion"><i id="iconoAsignar" class="fa-solid fa-user-pen asignar"></i></a>`,
      "En progreso": `<a href="${window.location.origin}/mantenimiento/${a}/completar"><i id="iconoCompletar" class="fa-solid fa-circle-check complete"></i></a>`,
      Completado: `<a href="${window.location.origin}/mantenimiento/${a}/cerrar"><i id="iconoCerrar" class="fa-solid fa-circle-check cerrar"></i></a>`,
    };
    return r === "Cerrado"
      ? ""
      : o === "Master" ||
          o === "Administrador" ||
          (o === "Departamental" && t === "Mantenimiento")
        ? o === "Departamental" && t === "Mantenimiento" && r === "Completado"
          ? ""
          : l[r]
        : r === "Completado" && i == e
          ? l[r]
          : "";
  },
  M = (i, e, o, a, t) =>
    o === "Cerrado" || o === "Completado" || o === "Pendiente"
      ? ""
      : t <= 2 &&
          (i === "Master" ||
            i === "Administrador" ||
            (i === "Departamental" && e === "Mantenimiento"))
        ? `<p class="visualizar-a"><a href="${window.location.origin}/mantenimiento/${a}/comentarios"><i class="fa-solid fa-comment-dots"></i></a></p>`
        : "",
  $ = (i, e, o, a) => {
    const t = document.createElement("div"),
      r = new Date(i.fCreacionMantenimiento),
      l = new Date(i.fCompromisoMantenimiento),
      c = i.estatusMantenimiento.toLowerCase().replace(/\s+/g, "");
    t.innerHTML = `
       <div class="ticket-container" data-folio="${i.folioMantenimiento}">
          <div
              class="ticket ${c} 
    }">
              <div class="folio">
                  <p class="folioTicket">${i.folioMantenimiento}</p>
              </div>
              <div class="datos">
                <p class="habitacionHuespedTicket">${i.areaNombre ?? "Sin área"} - ${i.habitacionLugarNombre}</p>
                <p class="solucionGlitch"><i class="fa-solid fa-user-tie"></i></> Creado por: 
                ${i.usuarioNombre} ${i.usuarioApellidoPaterno}</p>
              </div>

              <div class="lugar">
                <p class="nombreLugar">Fecha de registro:
                  ${r.toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "2-digit" })}
                </p>
                <p class="nombreLugar">Hora de registro:
                          ${r.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                </p>
                    
              </div>

              <div class="suceso">
                  <p class="descripcionGlitch">${i.etiquetaNombre}</p>
              </div>

              <div class="detalles">
                 
              
              <p class="fcreacionGlitch"> <i class="fa-solid fa-hand"></i>Anfitrión a cargo:
              ${i.nombreAnfitrion ? i.nombreAnfitrion : "Sin asignar"}</p>
                <p class="${i.clasePrioridad}">Prioridad: <i
                      class="fa-solid fa-triangle-exclamation"></i> ${i.prioridadMantenimiento}</p>
                <div class="linea-divisorsa"></div>
                <p class="fcompromisoMantenimiento">
                    <i class="fa-solid fa-calendar-check"></i> Fecha de Compromiso:
                    ${i.fCompromisoMantenimiento ? l.toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "2-digit" }) : "Sin fecha de compromiso"}
                </p>
              </div>

              <div class="acciones">
              </div>
          </div>
      </div>`;
    const n = t.querySelector(".acciones");
    n.innerHTML = `
               <p class="visualizar-a">
                  <a href="#" data-id="${i.idModuloMantenimiento}" class="visualizar-a btn_view">
                      <i class="fa-solid fa-eye"></i>
                  </a>
              </p>
              ${b(i.usuario_idUsuario, a, e, i.idModuloMantenimiento, o, i.estatusMantenimiento)}
              
              ${M(e, o, i.estatusMantenimiento, i.idModuloMantenimiento, i.cantidad_comentarios)}    
              `;
    const s = n.querySelector(".btn_view"),
      d = n.querySelector(".asignar"),
      m = n.querySelector(".complete"),
      p = n.querySelector(".cerrar");
    return (
      d && (d.style.color = "#092034"),
      p && (p.style.color = "#092034"),
      m && (m.style.color = "#B9D01A"),
      s &&
        s.addEventListener("click", function (g) {
          (g.preventDefault(), f(s, "ticketMantenimiento", v));
        }),
      t
    );
  },
  y = (i, e, o) => {
    const a = document.createElement("div"),
      t = new Date().toISOString().split("T")[0],
      r = new Date().toLocaleTimeString("es-ES", {
        hour: "2-digit",
        minute: "2-digit",
      });
    return (
      a.classList.add("form-contenedorticket"),
      (a.innerHTML = `
     <form id="crearTicketMantForm" action="${i}" method="POST" enctype="multipart/form-data">
    <div class="form-row">
        <div class="form-group">
            <label for="folioTicket">Folio Ticket</label>
            <input disabled type="search" name="folioTicket" id="folioTicket" value="Se generará automáticamente">
        </div>

        <div class="form-group">
            <label for="estatusMantenimiento">Estatus del ticket</label>
            <input disabled type="tel" name="estatusMantenimiento" id="estatusMantenimiento" value="Pendiente">
        </div>
    </div>

    <div class="form-row">
        <div class="form-group">
            <label for="habitacionLugar">Habitación / Lugar</label>
            <select id="habitacionLugar" name="habitacionLugar" class="form-control" required>
                <option value="">Seleccione una habitación o lugar</option>
                <!-- Opciones dinámicas aquí -->
            </select>
        </div>

        <div class="form-group">
            <label for="etiquetaMantenimiento">Etiqueta</label>
            <select id="etiquetaMantenimiento" name="etiquetaMantenimiento" class="form-control" required>
                <option value="">Seleccione la etiqueta</option>
                <!-- Opciones dinámicas aquí -->
            </select>
        </div>
    </div>

    <div class="form-row">
        <div class="form-group">
            <label for="fCreacionTicket">Fecha de creación</label>
            <input disabled type="text" name="fCreacionTicket" id="fCreacionTicket" value="${t + " " + r}">
        </div>

        <div class="form-group">
            <label for="evidenciaMantenimiento">Evidencia (Imagen o PDF)</label>
            <input type="file" name="evidenciaMantenimiento" id="evidenciaMantenimiento" accept="image/*,application/pdf">
        </div>
    </div>

    <div class="form-row">
        <div class="form-group">
            <label for="anfitrion">Anfitrión</label>
            <input disabled type="search" name="anfitrion" value="${e}">
        </div>

        <div class="form-group">
            <label for="prioridadMantenimiento">Prioridad</label>
            <div class="prioridad">
                <input type="radio" name="prioridadMantenimiento" id="baja" value="Baja">
                <label for="baja"><span class="radio-button"><i class="fa-solid fa-triangle-exclamation icono-check"></i></span>Baja</label>

                <input type="radio" name="prioridadMantenimiento" id="media" value="Media">
                <label for="media"><span class="radio-button"><i class="fa-solid fa-triangle-exclamation icono-check"></i></span>Media</label>

                <input type="radio" name="prioridadMantenimiento" id="alta" value="Alta">
                <label for="alta"><span class="radio-button"><i class="fa-solid fa-triangle-exclamation icono-check"></i></span>Alta</label>
            </div>
        </div>
    </div>
    <div class="form-group">
        <label class="switch">
            <input type="checkbox" id="toggleSwitch">
            <span class="slider"></span>
        </label>
        <label for="toggleSwitch">Mantenimiento Preventivo</label>
    </div>
    <div class="form-row hidden-event-programated" id="eventoProgramado">
        <div class="form-group">
            <label for="fecha_programada">Fecha programada</label>
            <input type="date" name="fecha_programada" id="fecha_programada" class="form-control" value="" min="${t}" required>
        </div>
        <div class="form-group">
            <label for="hora_programada">Hora</label>
            <select id="hora_programada" name="hora_programada" class="form-control" >
                <option disabled selected>Seleccione una hora</option>
            </select>
        </div>
        <div class="form-group">
            <label for="minuto">Minuto</label>
            <select id="minuto" name="minuto" >
                <option disabled selected>Seleccione un minuto</option>
            </select>
        </div>
    </div>
    <!-- Campos solicitados: Costo, Clasificación e Tipo de ACTIVIDAD -->
    <div id="internoCampos" class="hidden-event-programated">
    <div class="form-row">
        <div class="form-group">
            <label>Clasificación</label>
            <div class="prioridad left">
              <label class="ios-checkbox">
                    <input type="checkbox" id="clasifInterno" value="Interno">
                    <div class="checkbox-wrapper">
                      <div class="checkbox-bg"></div>
                      <svg fill="none" viewBox="0 0 24 24" class="checkbox-icon">
                        <path stroke-linejoin="round" stroke-linecap="round" stroke-width="3" stroke="currentColor" d="M4 12L10 18L20 6" class="check-path"></path>
                      </svg>
                    </div>
                    <span>Interno</span>
              </label>
              <label class="ios-checkbox">
                    <input type="checkbox" id="clasifExterno" value="Externo">
                    <div class="checkbox-wrapper">
                      <div class="checkbox-bg"></div>
                      <svg fill="none" viewBox="0 0 24 24" class="checkbox-icon">
                        <path stroke-linejoin="round" stroke-linecap="round" stroke-width="3" stroke="currentColor" d="M4 12L10 18L20 6" class="check-path"></path>
                      </svg>
                    </div>
                    <span>Externo</span>
              </label>
            </div>
            <input type="hidden" name="clasificacion" id="clasificacionHidden" value="">
        </div>
        <div class="form-group">
            <label>Tipo de Actividad</label>
            <div class="prioridad left">
              <label class="ios-checkbox">
                    <input type="radio" id="actividadMantenimiento" name="tipoActividad" value="Mantenimiento">
                    <div class="checkbox-wrapper">
                      <div class="checkbox-bg"></div>
                      <svg fill="none" viewBox="0 0 24 24" class="checkbox-icon">
                        <path stroke-linejoin="round" stroke-linecap="round" stroke-width="3" stroke="currentColor" d="M4 12L10 18L20 6" class="check-path"></path>
                      </svg>
                    </div>
                    <span>Mantenimiento</span>
              </label>
              <label class="ios-checkbox">
                    <input type="radio" id="actividadLimpieza" name="tipoActividad" value="Limpieza">
                    <div class="checkbox-wrapper">
                      <div class="checkbox-bg"></div>
                      <svg fill="none" viewBox="0 0 24 24" class="checkbox-icon">
                        <path stroke-linejoin="round" stroke-linecap="round" stroke-width="3" stroke="currentColor" d="M4 12L10 18L20 6" class="check-path"></path>
                      </svg>
                    </div>
                    <span>Limpieza</span>
              </label>
              <label class="ios-checkbox">
                    <input type="radio" id="actividadAjuste" name="tipoActividad" value="Ajuste">
                    <div class="checkbox-wrapper">
                      <div class="checkbox-bg"></div>
                      <svg fill="none" viewBox="0 0 24 24" class="checkbox-icon">
                        <path stroke-linejoin="round" stroke-linecap="round" stroke-width="3" stroke="currentColor" d="M4 12L10 18L20 6" class="check-path"></path>
                      </svg>
                    </div>
                    <span>Ajuste</span>
              </label>
            </div>
            <input type="hidden" name="tipoActividadSelected" id="tipoActividadHidden" value="">
        </div>
    </div>
    <div class="form-row">
        <div class="form-group">
            <label for="costo_display">Costo (MXN)</label>
            <input type="text" inputmode="numeric" id="costo_display" class="form-control currency-input" placeholder="$0" autocomplete="off">
            <input type="hidden" name="costo" id="costo">
        </div>
    </div>
    </div>
    <div class="form-group">
        <label for="comentarioMantenimiento">Comentarios</label>
        <textarea name="comentarioMantenimiento" id="comentarioMantenimiento" placeholder="Ingrese un comentario describiendo su solicitud" class="form-control"></textarea>
    </div>

    <div id="create-btn-container">
        <div class="button-container">
            <button type="button" class="abrirModal crearticket" data-formulario="crearTicketMantForm">
                <i class="fa-solid fa-circle-plus"></i>Crear Ticket
            </button>
        </div>
    </div>
</form>
    `),
      // Eventos para asegurar selección única en Clasificación y setear el valor oculto
      (function() {
        const interno = a.querySelector("#clasifInterno");
        const externo = a.querySelector("#clasifExterno");
        const hiddenClas = a.querySelector("#clasificacionHidden");
        const sync = () => {
          hiddenClas && (hiddenClas.value = interno?.checked ? "Interno" : externo?.checked ? "Externo" : "");
        };
        const handle = (e) => {
          if (e.target === interno && interno.checked) externo && (externo.checked = false);
          if (e.target === externo && externo.checked) interno && (interno.checked = false);
          sync();
        };
        interno && interno.addEventListener("change", handle);
        externo && externo.addEventListener("change", handle);
      })(),
      (function() {
        const radios = a.querySelectorAll('input[name="tipoActividad"]');
        const hiddenTipo = a.querySelector("#tipoActividadHidden");
        if (!hiddenTipo) return;
        const syncTipo = () => {
          const selected = Array.from(radios || []).find(r => r.checked);
          hiddenTipo.value = selected ? selected.value : "";
        };
        radios && radios.forEach(r => r.addEventListener("change", syncTipo));
        syncTipo();
      })(),
      (function() {
        const toggle = a.querySelector("#toggleSwitch");
        const hiddenClas = a.querySelector("#clasificacionHidden");
        const hiddenTipo = a.querySelector("#tipoActividadHidden");
        const wrapper = a.querySelector("#internoCampos");
        const applyRequired = () => {
          const required = !!(toggle && toggle.checked);
          if (hiddenClas) {
            required ? hiddenClas.setAttribute("required", "") : hiddenClas.removeAttribute("required");
          }
          if (hiddenTipo) {
            required ? hiddenTipo.setAttribute("required", "") : hiddenTipo.removeAttribute("required");
          }
          if (wrapper) {
            wrapper.classList.toggle("hidden-event-programated", !required);
          }
        };
        applyRequired();
        toggle && toggle.addEventListener("change", applyRequired);
      })(),
      (function() {
        const fecha = a.querySelector("#fecha_programada");
        const form = a.querySelector("#crearTicketMantForm");
        const toggle = a.querySelector("#toggleSwitch");
        if (!fecha) return;
        const todayStr = new Date().toISOString().split("T")[0];
        fecha.setAttribute("min", todayStr);
        const validateDate = () => {
          if (fecha.value && fecha.value < todayStr) {
            fecha.setCustomValidity("La fecha programada no puede ser anterior a la actual");
          } else {
            fecha.setCustomValidity("");
          }
        };
        fecha.addEventListener("change", validateDate);
        form && form.addEventListener("submit", (ev) => {
          // Solo valida si el switch está activo (se requiere programación)
          if (toggle && toggle.checked) {
            validateDate();
            if (!fecha.reportValidity()) {
              ev.preventDefault();
            }
          }
        });
      })(),
      (function() {
        const display = a.querySelector("#costo_display");
        const hidden = a.querySelector("#costo");
        const clasHidden = a.querySelector("#clasificacionHidden");
        const chkExterno = a.querySelector("#clasifExterno");
        const chkInterno = a.querySelector("#clasifInterno");
        if (!display || !hidden) return;
        const parse = (s) => {
          const c = (s || "").toString().replace(/[^\d]/g, "");
          return c ? parseInt(c, 10) : 0;
        };
        const fmt = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 0, maximumFractionDigits: 0 });
        const formatDisplay = () => { display.value = hidden.value ? fmt.format(Number(hidden.value)) : ""; };
        const validate = () => {
          const n = parse(display.value);
          const isExterno = (clasHidden && clasHidden.value === "Externo") || (chkExterno && chkExterno.checked);
          if (isExterno && (!n || n <= 0)) {
            display.setCustomValidity("Para Externo, el costo debe ser mayor a $0");
          } else {
            display.setCustomValidity("");
          }
        };
        // Mostrar formateado inicialmente y al enfocar
        formatDisplay();
        display.addEventListener("focus", formatDisplay);
        chkExterno && chkExterno.addEventListener("change", validate);
        chkInterno && chkInterno.addEventListener("change", validate);
        display.addEventListener("blur", () => {
          const n = parse(display.value);
          hidden.value = n ? String(n) : "";
          formatDisplay();
          validate();
        });
        // Mientras escribe, aplicar formato con $ y separadores de miles
        display.addEventListener("input", () => {
          const n = parse(display.value);
          hidden.value = n ? String(n) : "";
          display.value = n ? fmt.format(n) : "";
          const end = display.value.length;
          try { display.setSelectionRange(end, end); } catch {}
          validate();
        });
        const form = a.querySelector("#crearTicketMantForm");
        form && form.addEventListener("submit", (ev) => {
          const n = parse(display.value);
          hidden.value = n ? String(n) : "";
           validate();
           if (!display.reportValidity()) {
             ev.preventDefault();
           }
        });
      })(),
      a
    );
  };
export { $ as a, u as d, y as r };
