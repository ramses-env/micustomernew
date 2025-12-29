<x-layout>

    <head>
        @vite(['resources/css/asignar.css', 'resources/css/estatus.css'])
    </head>
    <div class="containerAsignar">
        <div class="btn-regresar-container">
            <a href="{{ route('tickets.index') }}" class="btn-regresar" aria-label="Volver atrás">
                <i class="fa-solid fa-arrow-left"></i>
            </a>
        </div>
        <div class="containerAT">
            <div class="headerAT">
                <i class='fa-solid fa-user-pen'></i>
                <h1 class="titleAT">Asignar Anfitrión</h1>
                <p class="sub-titleAT">Ticket</p>
            </div>

            <div class="datos-de-referenciaAT">
                <div class="contenedorAT">
                    <div class="tituloAT">Datos de referencia</div>
                    <div class="folioAT">Ticket:
                        {{ $ticket->folioTicket ?? 'No disponible' }}
                    </div>
                </div>
                <div class="clearfix"></div>

                <p><span class="etiquetaAT">Habitación:</span><span class="valorAT">
                        {{ $ticket->habitacionLugar->nombreHL ?? 'No disponible' }}
                    </span></p>
                <p><span class="etiquetaAT">Etiqueta:</span><span class="valorAT">
                        {{ $ticket->etiqueta->nombreEtiqueta ?? 'No disponible' }}
                    </span></p>
                <p><span class="etiquetaAT">Departamento responsable:</span><span class="valorAT">
                        {{ $departamentoEtiqueta }}
                    </span></p>
                <p><span class="etiquetaAT">Prioridad:</span><span class="valorAT">
                        @if (isset($ticket->prioridadTicket))
                            <span class="{{ $clasePrioridad }}">
                                <i class='fa-solid fa-triangle-exclamation'></i> {{ $ticket->prioridadTicket }}
                            </span>
                        @else
                            No disponible
                        @endif
                    </span></p>
                <p>
                    <span class="etiquetaAT">Estatus:</span>
                    <span class="valorAT">
                        @if (isset($ticket->estatusTicket))
                            <span class="nombre-{{ strtolower(str_replace(' ', '', $ticket->estatusTicket)) }}">
                                {{ $ticket->estatusTicket }}
                                <i
                                    class="fa-solid fa-circle estatus circulo-{{ strtolower(str_replace(' ', '', $ticket->estatusTicket)) }}"></i>
                            </span>
                        @else
                            No disponible
                        @endif
                    </span>
                </p>

                <div class="separadorAT"></div>
            </div>
            <!-- Formulario para asignar anfitrión -->
            <form id="asignarAnfitrionTicketForm" action="{{ route('tickets.asignarAnfitrionStore') }}" method="POST">
                @csrf
                <input type="hidden" name="idModuloTicket" value="{{ $ticket->idModuloTicket }}">
                <!-- Cambiado a idModuloTicket -->
                <input type="hidden" name="moduleRedirect" value="{{ $moduleRedirect }}">
                <div class="">
                    <label for="anfitrion">Anfitrión</label>
                    <select id="anfitrion" name="anfitrionTicket" class="form-control" data-source="anfitrionTicket"
                        data-departamento="{{ $departamentoEtiqueta }}" required>
                        <option value="">Seleccione el anfitrión</option>
                    </select>
                    @error('asignarAnfitrionTicket')
                        <div class="text-danger">{{ $message }}</div>
                    @enderror
                </div>

                <div id="create-btn-container">
                    <div class="button-container">
                        <button type="button" class="abrirModal crearticket"
                            data-formulario="asignarAnfitrionTicketForm">
                            <i class="fa-solid fa-circle-plus"></i>Asignar Anfitrión
                        </button>
                    </div>
                </div>
            </form>
        </div>
    </div>
    </div>
    @include('components.modalCodigoConfirmacion')

    @push('scripts')
        @vite(['resources/js/busqueda.js', 'resources/js/abrirModal.js', 'resources/js/erroresFormulario.js'])
    @endpush
</x-layout>
