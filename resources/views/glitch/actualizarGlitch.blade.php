<x-layout>

    <head>
        @vite(['resources/css/asignar.css'])
    </head>

    <div class="containerAsignar">
        <div class="btn-regresar-container">
            <a href="{{ route('glitch.index') }}" class="btn-regresar" aria-label="Volver atrás">
                <i class="fa-solid fa-arrow-left"></i>
            </a>
        </div>
        <div class="containerAT">
            <div class="headerAT">
                <i class='fa-solid fa-box-open'></i>
                <h1 class="titleAT">Actualizar Glitch</h1>
                <p class="sub-titleAT">Detalles del Glitch</p>
            </div>

            <div class="datos-de-referenciaAT">
                <div class="contenedorAT">
                    <div class="tituloAT">Datos de referencia</div>
                    <div class="folioAT">Folio: {{ $glitch->folioGlitch ?? 'No disponible' }}</div>
                </div>

                <div class="clearfix"></div>

                <p><span class="etiquetaAT">Nombre del Huésped:</span><span
                        class="valorAT">{{ $glitch->nombreHuespedGlitch ?? 'No disponible' }}</span></p>
                <p><span class="etiquetaAT">Descripción:</span><span
                        class="valorAT">{{ $glitch->descripcionGlitch ?? 'No disponible' }}</span></p>
                <p><span class="etiquetaAT">Lugar:</span>
                    <span class="valorAT">
                        {{ isset($glitch->habitacionLugar->area->nombreArea) ? $glitch->habitacionLugar->area->nombreArea : 'Área no disponible' }}
                        {{ isset($glitch->habitacionLugar->nombreHL) ? ' - ' . $glitch->habitacionLugar->nombreHL : ' - Lugar no disponible' }}
                    </span>
                </p>
                <div class="separadorAT"></div>
            </div>

            <!-- Formulario para actualizar el glitch -->
            <form id="actualizarGlitchForm" action="{{ route('glitch.actualizarGlitchStore') }}" method="POST"
                enctype="multipart/form-data">
                @csrf
                <input type="hidden" name="idModuloGlitch" value="{{ $glitch->idModuloGlitch }}">

                <div class="form-group">
                    <label for="solucionGlitch">Solución del Glitch</label>
                    <textarea name="solucionGlitch" id="solucionGlitch" required>{{ old('solucionGlitch', $glitch->solucionGlitch) }}</textarea>
                    @error('solucionGlitch')
                        <div class="text-danger">{{ $message }}</div>
                    @enderror
                </div>

                <div class="form-group">
                    <label for="anfitrionGlitch">Solucionado por</label>
                    <input type="text" name="anfitrionGlitch" id="anfitrionGlitch"
                        value="{{ old('anfitrionGlitch', $glitch->anfitrionGlitch) }}" required>
                    @error('anfitrionGlitch')
                        <div class="text-danger">{{ $message }}</div>
                    @enderror
                </div>

                <div class="form-group">
                    <label for="costosGlitch">Costo del Glitch</label>
                    <input type="number" name="costosGlitch" id="costosGlitch"
                        value="{{ old('costosGlitch', $glitch->costosGlitch) }}" step="0.01" required>
                    @error('costosGlitch')
                        <div class="text-danger">{{ $message }}</div>
                    @enderror
                </div>

                <div class="form-group">
                    <label for="evidenciaGlitch">Evidencia (Imagen o PDF)</label>
                    <input type="file" name="evidenciaGlitch" id="evidenciaGlitch" accept="image/*,application/pdf">
                    @if ($glitch->evidenciaGlitch)
                        <p>Evidencia actual: <a href="{{ Storage::url($glitch->evidenciaGlitch) }}" target="_blank">Ver
                                evidencia</a></p>
                    @endif
                    @error('evidenciaGlitch')
                        <div class="text-danger">{{ $message }}</div>
                    @enderror
                </div>

                <div id="create-btn-container">
                    <div class="button-container">
                        <button type="button" class="abrirModal crearticket" data-formulario="actualizarGlitchForm">
                            <i class="fa-solid fa-circle-plus"></i>Actualizar Glitch
                        </button>
                    </div>
                </div>
            </form>
        </div>
    </div>

    @include('components.modalCodigoConfirmacion')

    @push('scripts')
        @vite(['resources/js/abrirModal.js', 'resources/js/erroresFormulario.js'])
    @endpush
</x-layout>
