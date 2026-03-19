const i = {
  nombreHuespedTicketVacio: "Por favor, ingrese el nombre del huésped.",
  idHabitacionHuespedVacio: "Por favor, seleccione una habitación.",
  etiquetaTicketVacio: "Por favor, seleccione una etiqueta.",
  prioridadTicketVacio: "Por favor, seleccione una prioridad para el ticket.",
  anfitrionTicketVacio: "Por favor, asigne un Anfitrión para el ticket.",
  nombreObjetoLyfVacio: "Por favor, ingrese el nombre del objeto.",
  idHLVacio: "Por favor, seleccione un lugar.",
  nombreAnfitrionLyfVacio:
    "Por favor, ingrese el nombre del Anfitrión o Huésped.",
  valorObjetoLyfVacio: "Por favor, seleccione el valor del objeto.",
  telefonoAnfitrionLyfVacio:
    "Por favor, ingrese el número de teléfono del Anfitrión que encontró el objeto.",
  entregadoPorLyfVacio:
    "Por favor, ingrese el nombre de quien entregó el objeto.",
  destinatarioLyfVacio: "Por favor, ingrese el nombre del destinatario.",
  evidenciaLyfVacio: "El archivo es obligatorio.",
  evidenciaLyfTipoInvalido:
    "El archivo debe ser de tipo imagen (jpg, jpeg, png) o pdf.",
  evidenciaLyfTamanoExcedido: "El archivo no debe superar los 2MB.",
  evidenciaGlitchTipoInvalido:
    "El archivo del glitch debe ser de tipo imagen (jpg, jpeg, png) o pdf.",
  evidenciaGlitchTamanoExcedido:
    "El archivo del glitch no debe superar los 2MB.",
  evidenciaMantenimientoVacio: "El archivo de mantenimiento es obligatorio.",
  evidenciaMantenimientoTipoInvalido:
    "El archivo de mantenimiento debe ser de tipo imagen (jpg, jpeg, png) o pdf.",
  evidenciaMantenimientoTamanoExcedido:
    "El archivo de mantenimiento no debe superar los 2MB.",
  ingresosGlitchVacio:
    "Por favor, ingrese el monto de los ingresos estimados del huésped.",
  nombreHuespedVacio: "Por favor, ingrese el nombre del huésped.",
  habitacionHuespedVacio: "Por favor, seleccione una habitación.",
  descripcionGlitchVacio: "Por favor, describa el glitch.",
  descripcionGlitchLargo:
    "La descripción del glitch no debe exceder los 1000 caracteres.",
  solucionGlitchVacio: "Por favor, describa la solución del glitch.",
  solucionGlitchLargo:
    "La solución del glitch no debe exceder los 1000 caracteres.",
  etiquetaTiVacio: "Por favor, seleccione una etiqueta.",
  prioridadTiVacio: "Por favor, seleccione una prioridad para el ticket.",
  nombreVacio: "Por favor, ingrese el nombre.",
  apPaternoUsuarioVacio: "Por favor, ingrese el apellido paterno.",
  userUsuarioVacio: "Por favor, ingrese el nombre de usuario.",
  contraseñaUsuarioVacio: "Por favor, ingrese la contraseña.",
  codigoUsuarioVacio: "Por favor, ingrese el código de usuario (8 caracteres).",
  departamentoGeneralVacio: "Por favor, seleccione un departamento.",
  rolVacio: "Por favor, seleccione un rol.",
  cantidadPresupuestoGlitchVacio:
    "Por favor, ingrese la cantidad de presupuesto.",
  mesPresupuestoGlitchVacio: "Por favor, seleccione el mes.",
  nombreAreaVacio: "Por favor, ingrese el nombre del área.",
  areaVacio: "Por favor, seleccione un área.",
  nombreHLVacio: "Por favor, ingrese el nombre del lugar.",
  departamentoTicket_idDepartamentoVacio:
    "Por favor, seleccione un departamento.",
  nombreEtiquetaVacio: "Por favor, ingrese el nombre de la etiqueta.",
  categoriaEtiquetaVacio: "Por favor, seleccione una categoría.",
  tiempoEtiquetaVacio: "Por favor, seleccione un tiempo.",
  dependenciaEliminar:
    "No se puede eliminar el registro porque depende de otro registro.",
  comentarioTiLargo:
    "El comentario para TI no debe exceder los 200 caracteres.",
  comentarioMantenimientoLargo:
    "El comentario para mantenimiento no debe exceder los 200 caracteres.",
  descripcionTicketLargo:
    "La descripción del ticket no debe exceder los 200 caracteres.",
  nombreObjetoLyfLargo: "Ha excedido el numero de caracteres.",
  usuarioAsignadoMantenimientoVacio:
    "Por favor, asigne un Anfitrión para el ticket de Mantenimiento. ",
  fCompromisoMantenimientoVacio: "Por favor, asigne un fecha compromiso. ",
  anfitrionTiVacio:
    "Por favor, asigne un Anfitrión para el ticket de Tecnología.",
  habitacionLugarVacio: "Por favor, seleccione un lugar.",
  etiquetaMantenimientoVacio: "Por favor, seleccione una etiqueta.",
  comentarioFinalTicketLargo:
    "El comentario final del ticket no debe exceder los 200 caracteres.",
  comentarioFinalMantenimientoLargo:
    "El comentario final del ticket Mantenimiento no debe exceder los 200 caracteres.",
  comentarioFinalTiLargo:
    "El comentario final del ticket Ti no debe exceder los 200 caracteres.",
  fecha_programadaVacio: "Por favor, seleccione una fecha programada.",
  hora_programadaVacio: "Por favor, seleccione una hora programada.",
  tipoMantenimientoVacio: "Por favor, seleccione un tipo de mantenimiento.",
  // Validaciones de costo para Mantenimiento Preventivo
  costoRequeridoVacio:
    "Por favor, capture el costo (MXN) para Mantenimiento Preventivo.",
  costoExternoMayorCeroVacio:
    "Para clasificación Externo el costo debe ser mayor a 0.",
  costoInternoNoNegativoVacio:
    "Para clasificación Interno el costo no puede ser negativo.",
  comentarioCierreTicketLargo:
    "El comentario de cierre del ticket no debe exceder los 200 caracteres.",
  comentarioLargo:
    "El comentario de seguimiento no debe exceder los 500 caracteres.",
  evidenciaseguimientoTipoInvalido:
    "El archivo del glitch debe ser de tipo imagen (jpg, jpeg, png) o pdf.",
  evidenciaseguimientoTamanoExcedido:
    "El archivo del glitch no debe superar los 2MB.",
};
function r(o, e = "vacio") {
  const a = `${o}${e === "largo" ? "Largo" : e === "tipoInvalido" ? "TipoInvalido" : e === "tamanoExcedido" ? "TamanoExcedido" : "Vacio"}`;
  return i[a] || `El campo "${o}" es obligatorio.`;
}
export { r as o };
