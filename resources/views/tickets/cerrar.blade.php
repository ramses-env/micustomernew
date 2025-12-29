<x-layout>

    <head>
        @vite(['resources/css/asignar.css','resources/css/estatus.css'])
    </head>
    <div class="containerAsignar">
        <div class="btn-regresar-container">
            <a href="{{ route('tickets.index') }}" class="btn-regresar" aria-label="Volver atrás">
                <i class="fa-solid fa-arrow-left"></i>
            </a>
        </div>
        <div class="containerAT">
            <div class="headerAT">
                <i class='fa-solid fa-circle-check'></i>
                <h1 class="titleAT">Cerrar Ticket</h1>
                <p class="sub-titleAT">Ticket</p>
            </div>
    
            <div class="datos-de-referenciaAT">
                <div class="contenedorAT">
                    <div class="tituloAT">Datos de referencia</div>
                    <div class="folioAT">Ticket: {{ $ticket->folioTicket ?? 'No disponible' }}</div>
                </div>
    
                <p><span class="etiquetaAT">Habitación:</span><span class="valorAT">{{ $ticket->habitacionLugar->nombreHL ?? 'No disponible' }}</span></p>
                <p><span class="etiquetaAT">Etiqueta:</span><span class="valorAT">{{ $ticket->etiqueta->nombreEtiqueta ?? 'No disponible' }}</span></p>
                <p><span class="etiquetaAT">Departamento responsable:</span><span class="valorAT">
                    {{ $departamentoEtiqueta }}
                </span></p>              <p><span class="etiquetaAT">Prioridad:</span><span class="valorAT">
                    <span class="{{ $clasePrioridad }}"><i class='fa-solid fa-triangle-exclamation'></i> {{ $ticket->prioridadTicket }}</span>
                </span></p>
                <p><span class="etiquetaAT">Estatus:</span><span class="valorAT">
                    <span class="nombre-{{ strtolower($ticket->estatusTicket) }}">
                        {{ $ticket->estatusTicket }} 
                        <i class="fa-solid fa-circle estatus {{ $colorEstatus }}"></i>
                    </span>
                </span></p>
    
                <div class="separadorAT"></div>
            </div>
    
            <form id="cerrarTicketForm" action="{{ route('tickets.cerrarStore') }}" method="POST">
                @csrf
                <input type="hidden" name="idModuloTicket" value="{{ $ticket->idModuloTicket }}">
                <input type="hidden" name="moduleRedirect" value="{{$moduleRedirect}}">
                <div class="form-group">
                        <label for="comentarioCierreTicket">Comentario de Cierre</label>
                        <textarea name="comentarioCierreTicket" id="comentarioCierreTicket">{{ old('comentarioCierreTicket', $ticket->comentarioCierreTicket) }}</textarea>
                        @error('comentarioCierreTicket')
                            <div class="text-danger">{{ $message }}</div>
                        @enderror
                    </div>
                <div id="create-btn-container">
                    <div class="button-container">
                        <button type="button" class="abrirModal crearticket" data-formulario="cerrarTicketForm">
                            <i class="fa-solid fa-circle-plus"></i>Cerrar Ticket
                        </button>
                    </div>
                </div>
            </form>
        </div>
    </div>
    @include('components.modalCodigoConfirmacion')

    @push('scripts')
    @vite(['resources/js/busqueda.js', 'resources/js/Tickets/form.js', 'resources/js/erroresFormulario.js'])
    @endpush
</x-layout>
