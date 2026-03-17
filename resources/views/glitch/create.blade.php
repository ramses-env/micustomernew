<x-layout>
    <head>
        @vite(['resources/css/plantillaFormularios.css'])
    </head>

<div class="container">
    <div class="btn-regresar-container">
        <a href="{{ route('glitch.index') }}" class="btn-regresar" aria-label="Volver atrás">
            <i class="fa-solid fa-arrow-left"></i>
        </a>
    </div>
    <h1>Crear nuevo Glitch</h1>
    <div class="form-contenedorticket">
        <form id="crearGlitchForm" action="{{ route('glitch.store') }}" method="POST" {{-- enctype="multipart/form-data" --}}>
            @csrf
            <div class="form-row">
                <div class="form-group">
                    <label for="folioTicket">Folio Ticket</label>
                    <input disabled type="search" name="folioTicket" id="folioTicket" value="{{ old('folioTicket', 'Se generará automáticamente') }}">
                </div>
                
                <div class="form-group">
                    <label for="estatusGlitch">Estatus del ticket</label>
                    <input disabled type="tel" name="estatusGlitch" id="estatusGlitch" value="Pendiente">
                </div>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label for="nombreHuesped">Nombre del huésped</label>
                    <input type="text" id="nombreHuesped" name="nombreHuesped" placeholder="Ingrese el nombre del huésped" value="{{ old('nombreHuesped') }}" required>
                    @error('nombreHuesped')
                        <div class="text-danger">{{ $message }}</div>
                    @enderror
                </div>

                <div class="form-group">
                    <label for="ingresosGlitch">Ingresos del huésped</label>
                    <input type="number" id="ingresosGlitch" name="ingresosGlitch" placeholder="Ingrese los ingresos estimados" step="0.01" value="{{ old('ingresosGlitch') }}" required>
                    @error('ingresosGlitch')
                        <div class="text-danger">{{ $message }}</div>
                    @enderror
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
                    <label for="habitacionLugar">Habitación / Lugar del suceso</label>
                    <select id="habitacionLugar" name="idHL" class="form-control" required>
                        <option value="">Seleccione una habitación o lugar</option>
                    </select>
                    @error('idHL')
                        <div class="text-danger">{{ $message }}</div>
                    @enderror
                </div>
            </div>

            <div class="form-row full-width">
                <div class="form-group">
                    <label for="descripcionGlitch">Descripción del glitch</label>
                    <textarea id="descripcionGlitch" name="descripcionGlitch" placeholder="Describa el incidente" required>{{ old('descripcionGlitch') }}</textarea>
                    @error('descripcionGlitch')
                        <div class="text-danger">{{ $message }}</div>
                    @enderror
                </div>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label for="llegadaHuesped">Llegada del huésped</label>
                    <input type="date" id="llegadaHuesped" name="llegadaHuesped" value="{{ old('llegadaHuesped') }}" min="{{ date('Y-m-d') }}">
                </div>

                <div class="form-group">
                    <label for="salidaHuesped">Salida del huésped</label>
                    <input type="date" id="salidaHuesped" name="salidaHuesped" value="{{ old('salidaHuesped') }}" min="{{ date('Y-m-d') }}">
                </div>
            </div>


            <div id="create-btn-container">
                <div class="button-container">
                    <button type="button" class="abrirModal crearticket" data-formulario="crearGlitchForm">
                        <i class="fa-solid fa-circle-plus"></i> Crear Glitch
                    </button>
                </div>
            </div>
        </form>
    </div>
</div>

<!-- Modal para Código de Confirmación -->
@include('components.modalCodigoConfirmacion')

@push('scripts')
@vite(['resources/js/busqueda.js', 'resources/js/fechaMinHoy.js', 'resources/js/Glitch/form.js', 'resources/js/erroresFormulario.js', 'resources/js/permitirCaracter.js'])
@endpush
</x-layout>
