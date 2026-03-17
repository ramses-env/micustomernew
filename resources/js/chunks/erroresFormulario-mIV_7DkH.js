const i = {
  anfitrionTicketVacio: "Por favor, asigne un Anfitrión para el ticket.",
  anfitrionTiVacio:
    "Por favor, asigne un Anfitrión para el ticket de Tecnología.",
  apPaternoUsuarioVacio: "Por favor, ingrese el apellido paterno.",
  areaVacio: "Por favor, seleccione un área.",
  cantidadPresupuestoGlitchVacio:
    "Por favor, ingrese la cantidad de presupuesto.",
  categoriaEtiquetaVacio: "Por favor, seleccione una categoría.",
  codigoUsuarioVacio: "Por favor, ingrese el código de usuario (8 caracteres).",
  comentarioCierreTicketLargo:
    "El comentario de cierre del ticket no debe exceder los 200 caracteres.",
  comentarioFinalMantenimientoLargo:
    "El comentario final del ticket Mantenimiento no debe exceder los 200 caracteres.",
  comentarioFinalTiLargo:
    "El comentario final del ticket Ti no debe exceder los 200 caracteres.",
  comentarioFinalTicketLargo:
    "El comentario final del ticket no debe exceder los 200 caracteres.",
  comentarioLargo:
    "El comentario de seguimiento no debe exceder los 500 caracteres.",
  comentarioMantenimientoLargo:
    "El comentario para mantenimiento no debe exceder los 200 caracteres.",
  comentarioTiLargo:
    "El comentario para TI no debe exceder los 200 caracteres.",
  clasificacionVacio: "Por favor, seleccione una clasificación.",
  contraseñaUsuarioVacio: "Por favor, ingrese la contraseña.",
  dependenciaEliminar:
    "No se puede eliminar el registro porque depende de otro registro.",
  departamentoGeneralVacio: "Por favor, seleccione un departamento.",
  departamentoTicket_idDepartamentoVacio:
    "Por favor, seleccione un departamento.",
  descripcionGlitchLargo:
    "La descripción del glitch no debe exceder los 1000 caracteres.",
  descripcionGlitchVacio: "Por favor, describa el glitch.",
  descripcionTicketLargo:
    "La descripción del ticket no debe exceder los 200 caracteres.",
  destinatarioLyfVacio: "Por favor, ingrese el nombre del destinatario.",
  entregadoPorLyfVacio:
    "Por favor, ingrese el nombre de quien entregó el objeto.",
  etiquetaMantenimientoVacio: "Por favor, seleccione una etiqueta.",
  etiquetaTicketVacio: "Por favor, seleccione una etiqueta.",
  etiquetaTiVacio: "Por favor, seleccione una etiqueta.",
  evidenciaGlitchTamanoExcedido:
    "El archivo del glitch no debe superar los 2MB.",
  evidenciaGlitchTipoInvalido:
    "El archivo del glitch debe ser de tipo imagen (jpg, jpeg, png) o pdf.",
  evidenciaLyfTamanoExcedido: "El archivo no debe superar los 2MB.",
  evidenciaLyfTipoInvalido:
    "El archivo debe ser de tipo imagen (jpg, jpeg, png) o pdf.",
  evidenciaLyfVacio: "El archivo es obligatorio.",
  evidenciaMantenimientoTamanoExcedido:
    "El archivo de mantenimiento no debe superar los 2MB.",
  evidenciaMantenimientoTipoInvalido:
    "El archivo de mantenimiento debe ser de tipo imagen (jpg, jpeg, png) o pdf.",
  evidenciaMantenimientoVacio: "El archivo de mantenimiento es obligatorio.",
  evidenciaseguimientoTamanoExcedido:
    "El archivo del glitch no debe superar los 2MB.",
  evidenciaseguimientoTipoInvalido:
    "El archivo del glitch debe ser de tipo imagen (jpg, jpeg, png) o pdf.",
  fCompromisoMantenimientoVacio: "Por favor, asigne un fecha compromiso. ",
  fecha_programadaVacio: "Por favor, seleccione una fecha programada.",
  habitacionHuespedVacio: "Por favor, seleccione una habitación.",
  habitacionLugarVacio: "Por favor, seleccione un lugar.",
  hora_programadaVacio: "Por favor, seleccione una hora programada.",
  idHabitacionHuespedVacio: "Por favor, seleccione una habitación.",
  idHLVacio: "Por favor, seleccione un lugar.",
  ingresosGlitchVacio:
    "Por favor, ingrese el monto de los ingresos estimados del huésped.",
  mesPresupuestoGlitchVacio: "Por favor, seleccione el mes.",
  nombreAnfitrionLyfVacio:
    "Por favor, ingrese el nombre del Anfitrión o Huésped.",
  nombreAreaVacio: "Por favor, ingrese el nombre del área.",
  nombreEtiquetaVacio: "Por favor, ingrese el nombre de la etiqueta.",
  nombreHLVacio: "Por favor, ingrese el nombre del lugar.",
  nombreHuespedTicketVacio: "Por favor, ingrese el nombre del huésped.",
  nombreHuespedVacio: "Por favor, ingrese el nombre del huésped.",
  nombreObjetoLyfLargo: "Ha excedido el numero de caracteres.",
  nombreObjetoLyfVacio: "Por favor, ingrese el nombre del objeto.",
  nombreVacio: "Por favor, ingrese el nombre.",
  prioridadTiVacio: "Por favor, seleccione una prioridad para el ticket.",
  prioridadTicketVacio: "Por favor, seleccione una prioridad para el ticket.",
  rolVacio: "Por favor, seleccione un rol.",
  solucionGlitchLargo:
    "La solución del glitch no debe exceder los 1000 caracteres.",
  solucionGlitchVacio: "Por favor, describa la solución del glitch.",
  telefonoAnfitrionLyfVacio:
    "Por favor, ingrese el número de teléfono del Anfitrión que encontró el objeto.",
  tiempoEtiquetaVacio: "Por favor, seleccione un tiempo.",
  tipoActividadSelectedVacio: "Por favor, seleccione el tipo de actividad.",
  tipoMantenimientoVacio: "Por favor, seleccione un tipo de mantenimiento.",
  userUsuarioVacio: "Por favor, ingrese el nombre de usuario.",
  usuarioAsignadoMantenimientoVacio:
    "Por favor, asigne un Anfitrión para el ticket de Mantenimiento. ",
  valorObjetoLyfVacio: "Por favor, seleccione el valor del objeto.",
};
function r(o, e = "vacio") {
  const a = `${o}${
    e === "largo"
      ? "Largo"
      : e === "tipoInvalido"
      ? "TipoInvalido"
      : e === "tamanoExcedido"
      ? "TamanoExcedido"
      : "Vacio"
  }`;
  return i[a] || `El campo "${o}" es obligatorio.`;
}
export { r as o };
