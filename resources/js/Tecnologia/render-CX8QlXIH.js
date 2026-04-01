import { o as m } from "./retrasados-CLC7ulZq.js";
function y(i, a, o) {
  fetch(`/api/${o}/download-evidencia/${a}/${i}`)
    .then((t) => {
      if (!t.ok) throw new Error(`Error ${t.status}: ${t.statusText}`);
      return t.json();
    })
    .then((t) => {
      const n = atob(t.base64),
        e = new Array(n.length);
      for (let r = 0; r < n.length; r++) e[r] = n.charCodeAt(r);
      const s = new Uint8Array(e),
        l = new Blob([s], { type: t.mimeType }),
        c = URL.createObjectURL(l),
        d = document.createElement("a");
      ((d.href = c),
        d.setAttribute("download", t.filename),
        document.body.appendChild(d),
        d.click(),
        document.body.removeChild(d),
        URL.revokeObjectURL(c));
    })
    .catch((t) => console.error("Error al descargar el archivo de evidencia:", t.message));
}
function f(i) {
  const a = i.ticket,
    o =
      a.nombreArea && a.nombreHL
        ? `${a.nombreArea} - ${a.nombreHL}`
        : "Habitación o Lugar no asignado",
    t = a.fCompromisoTi ? new Date(a.fCompromisoTi) : null,
    n = a.costoMXN != null && a.costoMXN !== ""
      ? new Intl.NumberFormat("es-MX", {
          style: "currency",
          currency: "MXN",
        }).format(Number(a.costoMXN))
      : "Sin capturar",
    e = `
          <h1>Ticket TI - <span style="color: var(--azul);">${a.folioTi}</span></h1>
          <div class="modal_body">
  
          <p><strong>Estatus:</strong>
              <span class="estatus ${a.estatusTi.replace(/\s+/g, "").toLowerCase()}">
                  ${a.estatusTi}
                  <i class="fa-solid fa-circle estatus ${a.estatusTi.replace(/\s+/g, "").toLowerCase()}" style="margin-left:10px;"></i>
              </span>
          </p>
  
          <p><strong>Prioridad:</strong>
              <span class="prioridad-${a.prioridadTi.toLowerCase().trim().replace(" ", "")}">
               ${a.prioridadTi.trim()}
                 <i class="fa-solid fa-triangle-exclamation prioridad ${a.prioridadTi.toLowerCase().trim().replace(" ", "")}"></i>
              </span>
          </p>
          <p><strong>Tipo de Trabajo:</strong> ${a.tipo || "Desconocido"}</p>
          <p><strong>Lugar:</strong> ${o}</p>
  
          <p><strong>Etiqueta:</strong> 
              ${a.nombreEtiqueta ? a.nombreEtiqueta : "Sin etiqueta"}
          </p>
  
          <p><strong>Departamento:</strong> 
              ${a.nombreDepartamentoTicket ? a.nombreDepartamentoTicket : "Sin departamento"}
          </p>
  
          <p><strong>Fecha de Creación:</strong> ${a.fCreacionTi ? new Date(a.fCreacionTi).toLocaleDateString() : "Sin capturar"}</p>
          <p><strong>Hora de Creación:</strong> ${a.fCreacionTi ? new Date(a.fCreacionTi).toLocaleTimeString() : "Sin capturar"}</p>
          <p><strong>Fecha de Compromiso:</strong> ${t ? t.toLocaleDateString() : "Sin compromiso"}</p>
          <p><strong>Hora de Compromiso:</strong> ${t ? t.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "Sin compromiso"}</p>
          <p><strong>Anfitrión a cargo:</strong> ${a.nombreAnfitrion ? a.nombreAnfitrion : "Sin asignar"}</p>
          <p><strong>Clasificación:</strong> ${a.clasificacion ? a.clasificacion : "Sin capturar"}</p>
          <p><strong>Tipo de Actividad:</strong> ${a.tipoActividad ? a.tipoActividad : "Sin capturar"}</p>
          <p><strong>Costo:</strong> ${n}</p>
          <p><strong>Comentario:</strong> ${a.comentarioTi ? a.comentarioTi : "Sin capturar"}</p>
          <p><strong>Comentario Final:</strong> ${a.comentarioFinalTi ? a.comentarioFinalTi : "Sin capturar"}</p>
          <p><strong>Evidencia:</strong></p>
          ${
            a.evidenciaTi
              ? `
            <button id="descargar-evidencia-ti" class="btn-descargar-evidencia">
                <i class="fa fa-download" style="margin-right: 5px;"></i> Descargar Evidencia
            </button>`
              : "<p><em>No hay evidencia disponible para este ticket de tecnología.</em></p>"
          }
          </div>
      `;
  document.querySelector(".modal-content").innerHTML = e;
  const s = document.getElementById("descargar-evidencia-ti");
  s && s.addEventListener("click", () => y(a.evidenciaTi, a.idModuloTi, "tecnologia"));
}
const g = (i, a, o, t, n, e, s) => {
    const r = {
      Retrasado: `<a href="${window.location.origin}/tecnologia/${t}/completar"><i id="iconoCompletar" class="fa-solid fa-circle-check complete"></i></a>`,
      Pendiente: `<a href="${window.location.origin}/tecnologia/${t}/asignar-anfitrion"><i id="iconoAsignar" class="fa-solid fa-user-pen asignar"></i></a>`,
      "En progreso": `<a href="${window.location.origin}/tecnologia/${t}/completar"><i id="iconoCompletar" class="fa-solid fa-circle-check complete"></i></a>`,
      Completado: `<a href="${window.location.origin}/tecnologia/${t}/cerrar"><i id="iconoCerrar" class="fa-solid fa-circle-check cerrar"></i></a>`,
    };
    return e === "Cerrado"
      ? ""
      : o === "Master" ||
          o === "Administrador" ||
          (o === "Departamental" && n === "Tecnología")
        ? o === "Departamental" && n === "Tecnología" && e === "Completado"
          ? ""
          : e === "Retrasado"
            ? r[s]
            : r[e]
        : e === "Completado" && i == a
          ? r[e]
          : "";
  },
  b = (i, a, o, t) => {
    const n = document.createElement("div"),
      e = new Date(i.fCreacionTi),
      s = i.fCompromisoTi ? new Date(i.fCompromisoTi) : null,
      h = i.estatusTi.toLowerCase().replace(/\s+/g, "");
    n.innerHTML = `
       <div class="ticket-container" data-folio="${i.folioTi}">
          <div
              class="ticket ${h} 
    }">
              ${i.tipo && i.tipo.toLowerCase() === "preventivo" ? '<span class="badge badge-preventivo">Preventivo</span>' : ""}
              <div class="folio">
                  <p class="folioTicket">${i.folioTi}</p>
              </div>
              <div class="datos">
                <p class="habitacionHuespedTicket">${i.nombreArea ?? "Sin área"} - ${i.nombreHL}</p>
                <p class="solucionGlitch"><i class="fa-solid fa-user-tie"></i></> Creado por: 
                ${i.nombreUsuarioCreador} ${i.apPaternoUsuarioCreador}</p>
              </div>

              <div class="lugar">
                <p class="nombreLugar">Fecha de registro:
                  ${e.toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "2-digit" })}
                </p>
                <p class="nombreLugar">Hora de registro:
                          ${e.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                </p>
              </div>

              <div class="suceso">
                  <p class="descripcionGlitch">${i.nombreEtiqueta}</p>
              </div>

              <div class="detalles">
                 
              
              <p class="fcreacionGlitch"> <i class="fa-solid fa-hand"></i>Anfitrión a cargo:
              ${i.nombreAnfitrion ? i.nombreAnfitrion : "Sin asignar"}</p>
                <p class="${i.clasePrioridad}">Prioridad: <i
                      class="fa-solid fa-triangle-exclamation"></i> ${i.prioridadTi}</p>
                <div class="linea-divisorsa"></div>
                <p class="fcompromisoMantenimiento">
                    <i class="fa-solid fa-calendar-check"></i> Fecha de Compromiso:
                    ${s ? s.toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "2-digit" }) : "Sin fecha de compromiso"}
                </p>
              </div>

              <div class="acciones">
              </div>
          </div>
      </div>`;
    const r = n.querySelector(".acciones");
    r.innerHTML = `
               <p class="visualizar-a">
                  <a href="#" data-id="${i.idModuloTi}" class="visualizar-a btn_view">
                      <i class="fa-solid fa-eye"></i>
                  </a>
              </p>
              ${g(i.usuario_idUsuario, t, a, i.idModuloTi, o, i.estatusTi, i.estatusPrevioTi)}`;
    const l = r.querySelector(".btn_view"),
      c = r.querySelector(".asignar"),
      d = r.querySelector(".complete"),
      p = r.querySelector(".cerrar");
    return (
      c && (c.style.color = "#092034"),
      p && (p.style.color = "#092034"),
      d && (d.style.color = "#B9D01A"),
      l &&
        l.addEventListener("click", function (u) {
          (u.preventDefault(), m(l, "ticketsTi", f));
        }),
      n
    );
  },
  T = (i, a) => {
    const o = document.createElement("div"),
      t = new Date().toISOString().split("T")[0],
      n = new Date().toLocaleTimeString("es-ES", {
        hour: "2-digit",
        minute: "2-digit",
      });
    return (
      o.classList.add("form-contenedorticket"),
      (o.innerHTML = `
    <form id="crearTicketTiForm" action="${i}" method="POST">
        <div class="form-row">
            <div class="form-group">
                <label for="folioTicket">Folio Ticket</label>
                <input disabled type="search" name="folioTicket" id="folioTicket" value="Se generará automáticamente">
            </div>

            <div class="form-group">
                <label for="estatusTi">Estatus del ticket</label>
                <input disabled type="tel" name="estatusTi" id="estatusTi" value="Pendiente" >
            </div>
        </div>
        <div class="form-row">

            <div class="form-group">
                <label for="habitacionLugar">Habitación / Lugar</label>
                <select id="habitacionLugar" name="idHL" class="form-control" required>
                    <option value="">Seleccione una habitación o lugar</option>
                </select>
            </div>

            <div class="form-group">
                <label for="etiquetaTi">Etiqueta</label>
                <select id="etiquetaTi" name="etiquetaTi" class="form-control" required>
                    <option value="">Seleccione la etiqueta</option>
                </select>
            </div>                    
        </div>

        <div class="form-row">
            <div class="form-group">
                <label for="fCreacionTicket">Fecha de creación</label>
                <input disabled type="text" name="fCreacionTicket" id="fCreacionTicket" value="${t + " " + n}">
            </div>

            <div class="form-group">
                <label for="prioridadTi">Prioridad</label>
                <div class="prioridad" >
                    <input type="radio" name="prioridadTi" id="baja" value="Baja" required>
                    <label for="baja"><span class="radio-button"><i class="fa-solid fa-triangle-exclamation icono-check"></i></span>Baja</label>
            
                    <input type="radio" name="prioridadTi" id="media" value="Media" required>
                    <label for="media"><span class="radio-button"><i class="fa-solid fa-triangle-exclamation icono-check"></i></span>Media</label>
            
                    <input type="radio" name="prioridadTi" id="alta" value="Alta" required>
                    <label for="alta"><span class="radio-button"><i class="fa-solid fa-triangle-exclamation icono-check"></i></span>Alta</label>
                </div>
            </div>                    
        </div>

        <div class="form-group">
            <label for="comentarioTi">Comentarios</label>
            <textarea name="comentarioTi" id="comentarioTi" placeholder="Ingrese un comentario describiendo su solicitud" class="form-control"></textarea>
        </div> 

         <!-- Nuevo grupo de radio buttons para el tipo de trabajo -->
    ${
      a === "Tecnología"
        ? `
        <div class="form-row">
            <div class="form-group">
                <label>Tipo de Trabajo</label>
                <div class="tipo-mantenimiento">
                    <input type="radio" name="tipoTrabajo" id="preventivo" value="Preventivo" required>
                    <label for="preventivo"><span class="radio-button"></span>Preventivo</label>

                    <input type="radio" name="tipoTrabajo" id="correctivo" value="Correctivo" required>
                    <label for="correctivo"><span class="radio-button"></span>Correctivo</label>
                </div>
            </div>
        </div>`
        : ""
    }

        <div id="create-btn-container">
            <div class="button-container">
                <button type="button" class="abrirModal crearticket" data-formulario="crearTicketTiForm">
                    <i class="fa-solid fa-circle-plus"></i>Crear Ticket
                </button>
            </div>
        </div>
    </form>`),
      o
    );
  };
export { b as a, T as r };
