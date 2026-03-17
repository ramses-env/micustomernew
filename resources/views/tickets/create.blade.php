<x-layout>

    <head>
        @vite(['resources/css/plantillaFormularios.css'])
    </head>

    <div class="container">
        <div class="btn-regresar-container">
            <a href="{{ route('tickets.index') }}" class="btn-regresar" aria-label="Volver atrás">
                <i class="fa-solid fa-arrow-left"></i>
            </a>
        </div>
        <h1>Crear nuevo Ticket</h1>
        <div class="form-contenedorticket">
            <form id="crearTicketForm" action="{{ route('tickets.store') }}" method="POST">
                @csrf
                <div class="form-row">
                    <div class="form-group">
                        <label for="nombre">Folio Ticket</label>
                        <input disabled type="search" name="folioTicket" id="folioTicket"
                            value="{{ old('folioTicket', 'Se generará automáticamente') }}" class="input-folio">
                    </div>

                    <div class="form-group">
                        <label for="nombreHuespedTicket">Nombre del Huésped
                            <strong>
                                &#40;Opcional&#41;
                            </strong>
                        </label>
                        <input type="text" name="nombreHuespedTicket" id="nombreHuespedTicket" class="form-control"
                            placeholder="Ingrese el nombre del huésped" value="{{ old('nombreHuespedTicket') }}">
                        @error('nombreHuespedTicket')
                            <div class="text-danger">{{ $message }}</div>
                        @enderror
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
                            value="{{ old('llegadaHuespedTicket') }}" min="{{ date('Y-m-d') }}">
                    </div>

                    <div class="form-group">
                        <label for="salidaHuespedTicket">Salida del Huésped
                            <strong>
                                &#40;Opcional&#41;
                            </strong>
                        </label>
                        <input type="date" name="salidaHuespedTicket" id="salidaHuespedTicket" class="form-control"
                            value="{{ old('salidaHuespedTicket') }}" min="{{ date('Y-m-d') }}">
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="habitacionHuesped">Habitación del Huésped</label>
                        <select id="habitacionHuesped" name="idHabitacionHuesped" class="form-control" required>
                            <option value="">Selecciona una habitación</option>
                        </select>
                        @error('idHabitacionHuesped')
                            <div class="text-danger">{{ $message }}</div>
                        @enderror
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

                        @error('etiquetaTicket')
                            <div class="text-danger">{{ $message }}</div>
                        @enderror
                    </div>

                    <div class="form-group">
                        <label for="contraseñaUsuario">Fecha de creación</label>
                        <input disabled type="search" name="fCreacionTicket" id="fCreacionTicket"
                            value="{{ now()->format('Y-m-d H:i:s') }}">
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
                    Mantenimiento Preventivo
                </div>
                <div class="form-row hidden-event-programated" id="eventoProgramado">
                    <div class="form-group">
                        <label for="fecha_programada">Fecha programada
                        </label>
                        <input type="date" name="fecha_programada" id="fecha_programada" class="form-control"
                            value="{{ old('fecha_programada') }}" min="{{ date('Y-m-d') }}"
                            max="{{ date('Y-m-d', strtotime('+7 days')) }}" required>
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
        </div>
    </div>

    @include('components.modalCodigoConfirmacion')

    @push('scripts')
        @vite(['resources/js/busqueda.js', 'resources/js/erroresFormulario.js', 'resources/js/permitirCaracter.js', 'resources/js/fechaMinHoy.js', 'resources/js/ticketsForm.js','resources/js/Tickets/form.js'])
    @endpush
</x-layout>
