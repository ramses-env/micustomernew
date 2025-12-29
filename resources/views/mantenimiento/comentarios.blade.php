<x-layout>

    <head>
        @vite(['resources/css/asignar.css', 'resources/css/estatus.css'])
    </head>
    <div class="containerAsignar">
        <div class="btn-regresar-container">
            <a href="{{ route('mantenimiento.index') }}" class="btn-regresar" aria-label="Volver atrás">
                <i class="fa-solid fa-arrow-left"></i>
            </a>
        </div>
        <div class="containerAT">
            <div class="headerAT">
                <i class='fa-solid fa-comment-dots' id="iconCerrar"></i>
                <h1 class="titleAT">Seguimiento</h1>
                <p class="sub-titleAT">Ticket Mantenimiento</p>
            </div>

            <div class="datos-de-referenciaAT">
                <div class="contenedorAT">
                    <div class="tituloAT">Datos de referencia</div>
                    <div class="folioAT">Ticket Mantenimiento:
                        {{ $ticket->folioMantenimiento ?? 'No disponible' }}
                    </div>
                </div>
                <div class="clearfix"></div>

                <p><span class="etiquetaAT">Lugar:</span>
                    <span class="valorAT">
                        {{ isset($ticket->habitacionLugar->area->nombreArea) ? $ticket->habitacionLugar->area->nombreArea : 'Área no disponible' }}
                        {{ isset($ticket->habitacionLugar->nombreHL) ? ' - ' . $ticket->habitacionLugar->nombreHL : ' - Lugar no disponible' }}
                    </span>
                </p>
                <p><span class="etiquetaAT">Etiqueta:</span><span class="valorAT">
                        {{ $ticket->etiqueta->nombreEtiqueta ?? 'No disponible' }}
                    </span></p>
                <p><span class="etiquetaAT">Departamento responsable:</span><span class="valorAT">
                        {{ $departamentoEtiqueta }}
                    </span></p>
                <p><span class="etiquetaAT">Prioridad:</span><span class="valorAT">
                        @if (isset($ticket->prioridadMantenimiento))
                            <span class="{{ $clasePrioridad }}">
                                <i class='fa-solid fa-triangle-exclamation'></i> {{ $ticket->prioridadMantenimiento }}
                            </span>
                        @else
                            No disponible
                        @endif
                    </span></p>
                <p>
                    <span class="etiquetaAT">Estatus:</span>
                    <span class="valorAT">
                        @if (isset($ticket->estatusMantenimiento))
                            <span class="nombre-{{ strtolower(str_replace(' ', '', $ticket->estatusMantenimiento)) }}">
                                {{ $ticket->estatusMantenimiento }}
                                <i
                                    class="fa-solid fa-circle estatus circulo-{{ strtolower(str_replace(' ', '', $ticket->estatusMantenimiento)) }}"></i>
                            </span>
                        @else
                            No disponible
                        @endif
                    </span>
                </p>

                <div class="separadorAT"></div>
            </div>

            <form id="comentariosTicketMantForm" action="{{ route('mantenimiento.comentariosStore') }}" method="POST"
                enctype="multipart/form-data">
                @csrf
                <input type="hidden" name="idModuloMantenimiento" value="{{ $ticket->idModuloMantenimiento }}">

                <div class="form-group">
                    <label for="comentario">Agregar comentario de seguimiento</label>
                    <textarea name="comentario" id="comentario">{{ old('comentario', $ticket->comentario) }}</textarea>
                    @error('comentario')
                        <div class="text-danger">{{ $message }}</div>
                    @enderror
                </div>

                <div class="form-group">
                    <label for="evidenciaseguimiento">Evidencia (Imagen o PDF)</label>
                    <input type="file" name="evidenciaseguimiento" id="evidenciaseguimiento"
                        accept="image/*,application/pdf">
                    <!--  @if ($ticket->evidenciaseguimiento)
<p>Evidencia actual: <a href="{{ Storage::url($ticket->evidenciaseguimiento) }}" target="_blank">Ver evidencia</a></p>
@endif
                    @error('evidenciaseguimiento')
    <div class="text-danger">{{ $message }}</div>
@enderror -->
                </div>

                <div id="create-btn-container">
                    <div class="button-container">
                        <button type="submit" class="abrirModal crearticket"
                            data-formulario="comentariosTicketMantForm">
                            <i class="fa-solid fa-circle-plus"></i>Agregar comentario
                        </button>
                    </div>
                </div>
            </form>

        </div>
    </div>
    @include('components.modalCodigoConfirmacion')
    <input data-module="mantenimiento" id="moduleType" type="hidden"></input>
    @push('scripts')
        @vite(['resources/js/busqueda.js', 'resources/js/abrirModal.js', 'resources/js/erroresFormulario.js', 'resources/js/general.js'])
    @endpush
</x-layout>
