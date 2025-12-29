<x-layout>
    <head>
        @vite(['resources/css/asignar.css'])
    </head>

    <div class="containerAsignar">
        <div class="btn-regresar-container">
            <a href="{{ route('lost-found.index') }}" class="btn-regresar" aria-label="Volver atrás">
                <i class="fa-solid fa-arrow-left"></i>
            </a>
        </div>
        <div class="containerAT">
    
            <div class="headerAT">
                <i class='fa-solid fa-box-open'></i>
                <h1 class="titleAT">Actualizar Objeto</h1>
                <p class="sub-titleAT">Lost & Found</p>
            </div>
    
            <div class="datos-de-referenciaAT">
                <div class="contenedorAT">
                    <div class="tituloAT">Datos de referencia</div>
                    <div class="folioAT">Folio: 
                        {{ $objeto->folioLyf ?? 'No disponible' }}
                    </div>
                </div>
                <div class="clearfix"></div>
    
                <p><span class="etiquetaAT">Nombre del Objeto:</span><span class="valorAT">
                    {{ $objeto->nombreObjetoLyf ?? 'No disponible' }}
                </span></p>
                <p><span class="etiquetaAT">Lugar:</span>
                    <span class="valorAT">
                        {{ isset($objeto->habitacionLugar->area->nombreArea) ? $objeto->habitacionLugar->area->nombreArea : 'Área no disponible' }}
                        {{ isset($objeto->habitacionLugar->nombreHL) ? ' - ' . $objeto->habitacionLugar->nombreHL : ' - Lugar no disponible' }}
                    </span>
                </p>            
                <p><span class="etiquetaAT">Valor Estimado:</span><span class="valorAT">
                    @switch($objeto->valorObjetoLyf)
                        @case(0)
                            Caja de seguridad
                            @break
                        @case(1)
                            Mayor de 80
                            @break
                        @case(2)
                            Menor de 80
                            @break
                        @case(3)
                            Menor de 10
                            @break
                        @case(4)
                            Precederos
                            @break
                        @default
                            No disponible
                    @endswitch
                </span></p>
                <p><span class="etiquetaAT">Anfitrión o Huésped:</span><span class="valorAT">
                    {{ $objeto->nombreAnfitrionLyf ?? 'No disponible' }}
                </span></p>
    
                <div class="separadorAT"></div>
            </div>
    
            <!-- Formulario para actualizar el objeto -->
            <form id="actualizarLyFForm" action="{{ route('lost-found.actualizarObjetoStore') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <input type="hidden" name="idmodulolyf" value="{{ $objeto->idmoduloLyf }}">
    
                <div class="form-group">
                    <label for="entregadoPorLyf">Entregado por</label>
                    <input type="text" name="entregadoPorLyf" id="entregadoPorLyf" value="{{ old('entregadoPorLyf', $objeto->entregadoPorLyf) }}" required>
                    @error('entregadoPorLyf')
                        <div class="text-danger">{{ $message }}</div>
                    @enderror
                </div>
    
                <div class="form-group">
                    <label for="destinatarioLyf">Destinatario</label>
                    <input type="text" name="destinatarioLyf" id="destinatarioLyf" value="{{ old('destinatarioLyf', $objeto->destinatarioLyf) }}" required>
                    @error('destinatarioLyf')
                        <div class="text-danger">{{ $message }}</div>
                    @enderror
                </div>
    
                <div class="form-group">
                    <label for="evidenciaLyf">Evidencia</label>
                    <input type="file" name="evidenciaLyf" id="evidenciaLyf" accept="image/*">
                    @if ($objeto->evidenciaLyf)
                        <p>Evidencia actual: <a href="{{ Storage::url($objeto->evidenciaLyf) }}" target="_blank">Ver evidencia</a></p>
                    @endif
                    @error('evidenciaLyf')
                        <div class="text-danger">{{ $message }}</div>
                    @enderror
                </div>
    
                <div id="create-btn-container">
                    <div class="button-container">
                        <button type="button" class="abrirModal crearticket" data-formulario="actualizarLyFForm">
                            <i class="fa-solid fa-circle-plus"></i>Actualizar Objeto
                        </button>
                    </div>
                </div>
            </form>
        </div>
    </div>

    @include('components.modalCodigoConfirmacion')

    @push('scripts')
    @vite(['resources/js/busqueda.js', 'resources/js/abrirModal.js', 'resources/js/erroresFormulario.js','resources/js/permitirCaracter.js'])
    @endpush
</x-layout>
