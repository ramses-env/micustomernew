import { o as f } from "../Tickets/retrasados.js";
function b(o) {
  const e = o.ticket,
    a = `
      <h1>Ticket - <span style="color: var(--azul);">${e.folioTicket}</span></h1>
      <div class="modal_body">

      <p><strong>Estatus:</strong>
          <span class="estatus ${e.estatusTicket.replace(/\s+/g, "").toLowerCase()}">
              ${e.estatusTicket}
              <i class="fa-solid fa-circle estatus ${e.estatusTicket.replace(/\s+/g, "").toLowerCase()}" style="margin-left:10px;"></i>
          </span>
      </p>
      <p><strong>Prioridad:</strong>
          <span class="prioridad-${e.prioridadTicket.toLowerCase().trim().replace(" ", "")}">
           ${e.prioridadTicket.trim()}
             <i class="fa-solid fa-triangle-exclamation prioridad ${e.prioridadTicket.toLowerCase().trim().replace(" ", "")}"></i>
          </span>
      </p>
      <p><strong>Habitación:</strong> 
          ${e.nombreArea ? e.nombreArea : "Sin habitación"} - ${e.nombreHL ? e.nombreHL : "Sin área"}
      </p>

      <p><strong>Nombre huésped:</strong> ${e.nombreHuespedTicket ? e.nombreHuespedTicket : "No registrado"}</p>
       <p><strong>Etiqueta:</strong> 
          ${e.nombreEtiqueta ? e.nombreEtiqueta : "Sin etiqueta"}
      </p>

      <p><strong>Departamento:</strong> 
          ${e.nombreDepartamentoTicket ? e.nombreDepartamentoTicket : "Sin departamento"}
      </p>
      ${
        e.fecha_programada
          ? `<p><strong>Fecha programada:</strong> ${new Date(e.fecha_programada).toLocaleDateString()}</p>
      <p><strong>Hora programada:</strong> ${new Date(e.fecha_programada).toLocaleTimeString()}</p>`
          : ""
      }
      <p><strong>Fecha de creación:</strong> ${new Date(e.fCreacionTicket).toLocaleDateString()}</p>
      <p><strong>Hora de creación:</strong> ${new Date(e.fCreacionTicket).toLocaleTimeString()}</p>

      <p><strong>Anfitrión a cargo:</strong> ${e.nombreAnfitrion ? e.nombreAnfitrion : "Sin asignar"}</p>
      
      <p><strong>Comentario:</strong> ${e.descripcionTicket ? e.descripcionTicket : "Sin capturar"}</p>

        <p><strong>Comentario Final:</strong> ${e.comentarioFinalTicket ? e.comentarioFinalTicket : "Sin capturar"}</p>

                   <p><strong>Comentario de Cierre:</strong> ${e.comentarioCierreTicket ? e.comentarioCierreTicket : "Sin capturar"}</p>

      <p><strong>Fecha llegada del huésped:</strong> ${e.llegadaHuespedTicket ? e.llegadaHuespedTicket : "No registrada"}</p>
      <p><strong>Fecha salida del huésped:</strong> ${e.salidaHuespedTicket ? e.salidaHuespedTicket : "No registrada"}</p>
      </div>
  `;
  document.querySelector(".modal-content").innerHTML = a;
}
const u = (o, e, a, s, t, r) => {
    let i = "";
    r &&
      ((r = r.toLowerCase()),
      (t = t.toLowerCase()),
      r === "tecnología"
        ? (i = "tecnologia")
        : r === "mantenimiento"
          ? (i = "mantenimiento")
          : (i = "tickets"));
    const n = {
      Retrasado: `<a href="${window.location.origin}/tickets/${s}/asignar-anfitrion?origin=${i}"><i id="iconoAsignar" class="fa-solid fa-user-pen"></i></a>`,
      Pendiente: `<a href="${window.location.origin}/tickets/${s}/asignar-anfitrion?origin=${i}"><i id="iconoAsignar" class="fa-solid fa-user-pen asignar"></i></a>`,
      "En progreso": `<a href="${window.location.origin}/tickets/${s}/completar?origin=${i}"><i id="iconoCompletar" class="fa-solid fa-circle-check complete"></i></a>`,
      Completado: `<a href="${window.location.origin}/tickets/${s}/cerrar?origin=${i}"><i id="iconoCerrar" class="fa-solid fa-circle-check cerrar"></i></a>`,
    };
    if (a === "Cerrado") return "";
    if (o === "Master" || o === "Administrador")
      return a === "Retrasado" ? n[e] : n[a];
    if (t === "Servicio Imperial" && r === "Servicio Imperial")
      return a === "Retrasado" ? n[e] : n[a];
    if (
      (o === "Control" && e === "Completado") ||
      (o === "Control" && a === "Completado")
    )
      return n.Completado;
    if (t === r && o !== "Anfitrion") {
      if (a === "Retrasado")
        return e === "Completado" && o === "Departamental" ? "" : n[e];
      if (o !== "Anfitrion")
        return a === "Completado" && o === "Departamental" ? "" : n[a];
    }
    return "";
  },
  T = (o, e, a, s) => {
    const t = document.createElement("div"),
      r = new Date(e.fCreacionTicket),
      i = e.fecha_programada ? new Date(e.fecha_programada) : null,
      n = e.estatusTicket.toLowerCase().replace(/\s+/g, "");
    t.innerHTML = `
       <div class="ticket-container" data-folio="${e.folioTicket}">
          <div
              class="ticket ${n} ${e.fecha_programada !== null ? "ticket-futuro" : "ticket-normal"}">
              ${e.fecha_programada !== null ? '<span class="badge badge-futuro">Evento Programado</span>' : ""}
              <div class="folio">
                  <p class="folioTicket">${e.folioTicket}</p>
              </div>
              <div class="datos">
                  <p class="habitacionHuespedTicket">${e.nombreArea} - ${e.nombreHL}</p>
                  <p class="nombreHuespedTicket">${e.nombreHuespedTicket}</p>
              </div>

              <div class="lugar">
                  <p class="nombreLugar">Fecha de registro:
                  ${r.toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "2-digit" })}
              </p>
              ${
                i
                  ? `
                      <p class="nombreLugar">Fecha programada:
                          ${i.toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "2-digit" })}
                      </p>
                      <p class="nombreLugar">Hora programada:
                          ${i.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                      </p>
                      `
                  : `
                      <p class="nombreLugar">Hora de registro:
                          ${r.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                      </p>
                      `
              }
              </div>

              <div class="suceso">
                  <p class="descripcionGlitch">${e.nombreEtiqueta}</p>
                  <!-- Aquí mostramos el departamento de la etiqueta -->
                  <p class="fcierreGlitch"><i class="fa-solid fa-building"></i> Departamento:
                      ${e.nombreDepartamentoTicket}
                  </p>
              </div>

              <div class="detalles">
                  <p class="${e.clasePrioridad}">Prioridad: <i
                      class="fa-solid fa-triangle-exclamation"></i> ${e.prioridadTicket}</p>
                  <div class="linea-divisorsa"></div>

                  <p class="fcreacionGlitch"> <i class="fa-solid fa-hand"></i>Anfitrión a cargo:
                  ${e.nombreAnfitrion ? e.nombreAnfitrion : "No asignado"}</p>
                  <!-- Aquí usamos la clase de prioridad generada en el controlador -->

                  <!-- Aquí mostramos el departamento de la etiqueta -->
                  <p class="solucionGlitch"><i class="fa-solid fa-user-tie"></i></> Creado por: 
                  ${e.nombreUsuarioCreador} ${e.apPaternoUsuarioCreador}</p>
              </div>

              <div class="acciones">
              </div>
          </div>
      </div>`;
    const l = t.querySelector(".acciones");
    l.innerHTML = `
               <p class="visualizar-a">
                  <a href="#" data-id="${e.idModuloTicket}" class="visualizar-a btn_view">
                      <i class="fa-solid fa-eye"></i>
                  </a>
              </p>
              ${i !== null ? (i <= o ? u(a, e.estatusPrevio, e.estatusTicket, e.idModuloTicket, s, e.nombreDepartamentoTicket) : "") : u(a, e.estatusPrevio, e.estatusTicket, e.idModuloTicket, s, e.nombreDepartamentoTicket)}`;
    const c = l.querySelector(".btn_view"),
      d = l.querySelector(".asignar"),
      p = l.querySelector(".complete"),
      m = l.querySelector(".cerrar");
    return (
      d && (d.style.color = "#092034"),
      m && (m.style.color = "#092034"),
      p && (p.style.color = "#B9D01A"),
      c &&
        c.addEventListener("click", function (g) {
          (g.preventDefault(), f(c, "tickets", b));
        }),
      t
    );
  },
  h = (o, e) => {
    const a = document.createElement("div"),
      s = new Date().toLocaleTimeString("es-ES", {
        day: "2-digit",
        month: "2-digit",
        year: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }),
      t = new Date(),
      r = t.getTimezoneOffset() * 6e4,
      i = new Date(t.getTime() - r),
      n = i.toISOString().split("T")[0],
      l = i.setDate(i.getDate() + 7),
      c = new Date(l),
      d = new Date(c.getTime() - r).toISOString().split("T")[0];
    return (
      a.classList.add("form-contenedorticket"),
      (a.innerHTML = `
            <form id="crearTicketForm" action="${o}" method="POST">
                <div class="form-row">
                    <div class="form-group">
                        <label for="nombre">Folio Ticket</label>
                        <input disabled type="search" name="folioTicket" id="folioTicket"
                            value="Se generará automáticamente" class="input-folio">
                    </div>

                    <div class="form-group">
                        <label for="nombreHuespedTicket">Nombre del Huésped
                            <strong>
                                &#40;Opcional&#41;
                            </strong>
                        </label>
                        <input type="text" name="nombreHuespedTicket" id="nombreHuespedTicket" class="form-control"
                            placeholder="Ingrese el nombre del huésped" value="">
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="llegadaHuespedTicket">Llegada del Huésped
                            <strong>
                                &#40;Opcional&#41;
                            </strong>
                        </label>
                        <input type="date" name="llegadaHuespedTicket" id="llegadaHuespedTicket" class="form-control"
                            value="">
                    </div>

                    <div class="form-group">
                        <label for="salidaHuespedTicket">Salida del Huésped
                            <strong>
                                &#40;Opcional&#41;
                            </strong>
                        </label>
                        <input type="date" name="salidaHuespedTicket" id="salidaHuespedTicket" class="form-control"
                            value="" min="${n}">
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="habitacionHuesped">Habitación del Huésped</label>
                        <select id="habitacionHuesped" name="idHabitacionHuesped" class="form-control" required>
                            <option value="">Selecciona una habitación</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="contraseñaUsuario">Estatus del ticket por defecto</label>
                        <input disabled type="tel" name="estatusTicket" id="estatusTicket" value="Pendiente"
                            class="input-status">
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="etiqueta">Etiqueta</label>
                        <select id="etiqueta" name="etiqueta" class="form-control" required
                            data-source="etiqueta">
                            <option value="">Selecciona una etiqueta</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="contraseñaUsuario">Fecha de creación</label>
                        <input disabled type="search" name="fCreacionTicket" id="fCreacionTicket"
                            value="${s}">
                    </div>
                </div>

                <div class="form-group">
                    <label for="prioridadTicket">Prioridad</label>
                    <div class="prioridad">
                        <input type="radio" name="prioridadTicket" id="baja" value="Baja" required>
                        <label for="baja"><span class="radio-button"><i
                                    class="fa-solid fa-triangle-exclamation icono-check"></i></span>Baja</label>

                        <input type="radio" name="prioridadTicket" id="media" value="Media" required>
                        <label for="media"><span class="radio-button"><i
                                    class="fa-solid fa-triangle-exclamation icono-check"></i></span>Media</label>

                        <input type="radio" name="prioridadTicket" id="alta" value="Alta" required>
                        <label for="alta"><span class="radio-button"><i
                                    class="fa-solid fa-triangle-exclamation icono-check"></i></span>Alta</label>
                    </div>
                </div>
                <div class="form-group">
                    <label class="switch">
                        <input type="checkbox" id="toggleSwitch">
                        <span class="slider"></span>
                        </label>
                        <label for="toggleSwitch">Programar para después</label>
                </div>
                <div class="form-row hidden-event-programated" id="eventoProgramado">
                    <div class="form-group">
                        <label for="fecha_programada">Fecha programada
                        </label>
                        <input type="date" name="fecha_programada" id="fecha_programada" class="form-control"
                            value="" min="${n}"
                            max="${d}" required>
                    </div>
                    <div class="form-group">
                        <label for="hora_programada">Hora
                        </label>
                        <select id="hora_programada" name="hora_programada" class="form-control" >
                            <option disabled selected>Seleccione una hora</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="minuto">Minuto
                        </label>
                        <select id="minuto" name="minuto" >
                            <option disabled selected>Seleccione un minuto</option>
                        </select>
                    </div>
                </div>
                <div class="form-group">
                    <label for="descripcionTicket">Comentarios</label>
                    <textarea name="descripcionTicket" id="descripcionTicket"
                        placeholder="Ingrese un comentario describiendo su solicitud" class="form-control"></textarea>
                </div>

                <div id="create-btn-container">
                    <div class="button-container">
                        <button type="button" class="abrirModal crearticket" data-formulario="crearTicketForm">
                            <i class="fa-solid fa-circle-plus"></i>Crear Ticket
                        </button>
                    </div>
                </div>
            </form>
    `),
      (function(){
        const salida = a.querySelector("#salidaHuespedTicket");
        const form = a.querySelector("#crearTicketForm");
        if (!salida || !form) return;
        const todayStr = new Date().toISOString().split("T")[0];
        salida.setAttribute("min", todayStr);
        const validate = () => {
          if (salida.value && salida.value < todayStr) {
            salida.setCustomValidity("La fecha de salida no puede ser anterior a la actual");
          } else {
            salida.setCustomValidity("");
          }
        };
        salida.addEventListener("change", validate);
        form.addEventListener("submit", (ev) => {
          validate();
          if (!salida.reportValidity()) {
            ev.preventDefault();
          }
        });
      })(),
      a
    );
  };
export { T as a, h as r };
