<x-layout>
    <head>
        @vite(['resources/css/asignar.css','resources/css/estatus.css'])
    </head>
    
    <div class="containerAsignar">
        <div class="btn-regresar-container">
            <a href="{{ route('mantenimiento.index') }}" class="btn-regresar" aria-label="Volver atrás">
                <i class="fa-solid fa-arrow-left"></i>
            </a>
        </div>
        <div class="containerAT">
            
            <div class="headerAT">
                <i class='fa-solid fa-user-pen'></i>
                <h1 class="titleAT">Asignar Anfitrión</h1>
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
                    @if(isset($ticket->prioridadMantenimiento))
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
                        @if(isset($ticket->estatusMantenimiento))
                            <span class="nombre-{{ strtolower(str_replace(' ', '', $ticket->estatusMantenimiento)) }}">
                                {{ $ticket->estatusMantenimiento }}
                                <i class="fa-solid fa-circle estatus circulo-{{ strtolower(str_replace(' ', '', $ticket->estatusMantenimiento)) }}"></i>
                            </span>
                        @else
                            No disponible
                        @endif
                    </span>
                </p>                     
    
                <div class="separadorAT"></div>
            </div>
            
            <!-- Formulario para asignar anfitrión -->
            <form id="asignarAnfitrionTicketMantForm" action="{{ route('mantenimiento.asignarAnfitrionStore') }}" method="POST">
                @csrf
                <input type="hidden" name="idModuloMantenimiento" value="{{ $ticket->idModuloMantenimiento }}">
                
                <div class="">
                    <label for="anfitrion">Anfitrión</label> 
                    <select id="anfitrion" name="usuarioAsignadoMantenimiento" class="form-control" data-source="usuarioAsignadoMantenimiento" data-departamento="{{ $departamentoEtiqueta }}" required>
                        <option value="">Seleccione el anfitrión</option>
                    </select>
                    @error('usuarioAsignadoMantenimiento')
                    <div class="text-danger">{{ $message }}</div>
                    @enderror
                </div>
    
                <!-- Campo para seleccionar la fecha de compromiso -->
                <div class="form-group">
                    <label for="fCompromisoMantenimiento">Fecha de Compromiso</label>
                    <input type="date" id="fCompromisoMantenimiento" name="fCompromisoMantenimiento" class="form-control" required>
                    @error('fCompromisoMantenimiento')
                    <div class="text-danger">{{ $message }}</div>
                    @enderror
                </div>
    
                <div id="create-btn-container">
                    <div class="button-container">
                        <button type="button" class="abrirModal crearticket" data-formulario="asignarAnfitrionTicketMantForm">
                            <i class="fa-solid fa-circle-plus"></i>Asignar Anfitrión
                        </button>
                    </div>
                </div>
            </form>
            
        </div>
    </div>

    @include('components.modalCodigoConfirmacion')

    @push('scripts')
    @vite(['resources/js/busqueda.js', 'resources/js/abrirModal.js', 'resources/js/erroresFormulario.js'])
    
    <script>
        document.addEventListener('DOMContentLoaded', function () {
            var today = new Date().toISOString().split('T')[0];
            document.getElementById('fCompromisoMantenimiento').setAttribute('min', today);
        });
    </script>
    
    @endpush
</x-layout>
