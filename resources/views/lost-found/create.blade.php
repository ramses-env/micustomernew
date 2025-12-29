<x-layout>
    <head>
        @vite(['resources/css/plantillaFormularios.css'])
    </head>
    
    <div class="container">
        <div class="btn-regresar-container">
            <a href="{{ route('lost-found.index') }}" class="btn-regresar" aria-label="Volver atrás">
                <i class="fa-solid fa-arrow-left"></i>
            </a>
        </div>
        <h1>Crear nuevo Lost & Found</h1>
        <div class="form-contenedorticket">
            <form id="crearLyFForm" action="{{ route('lost-found.store') }}" method="POST">
                @csrf
                <div class="form-row">
                    <div class="form-group">
                        <label for="folioLyf">Folio Lost & Found</label>
                        <input disabled type="search" name="folioLyf" id="folioLyf" value="{{ old('folioLyf', 'Se generará automáticamente') }}">
                    </div>
    
                    <div class="form-group">
                        <label for="estatusLyf">Estatus del objeto</label>
                        <input disabled type="tel" name="estatusLyf" id="estatusLyf" value="Pendiente" >
                    </div>
                </div>
    
                <div class="form-row">
                    <div class="form-group">
                        <label for="anfitrion">Anfitrión</label>
                        <input disabled type="search" name="anfitrion" id="anfitrionDefault" value="{{ $nombreAnfitrion }}" class="form-control"">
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
    
                <div class="form-row">
                    <div class="form-group">
                        <label for="nombreAnfitrionLyf">Nombre del Anfitrión o Huésped</label>
                        <input type="text" name="nombreAnfitrionLyf" id="nombreAnfitrionLyf" class="form-control" placeholder="Ingrese el nombre del Anfitrión o Huésped" value="{{ old('nombreAnfitrionLyf') }}" required>
                        @error('nombreAnfitrionLyf')
                            <div class="text-danger">{{ $message }}</div>
                        @enderror
                    </div>
    
                    <div class="form-group">
                        <label for="valorObjetoLyf">Valor Estimado</label>
                        <select id="valorObjetoLyf" name="valorObjetoLyf" class="form-control" required>
                            <option value="">Seleccione una opción</option>
                            <option value="0" {{ old('valorObjetoLyf') == '0' ? 'selected' : '' }}>Caja de seguridad</option>
                            <option value="1" {{ old('valorObjetoLyf') == '1' ? 'selected' : '' }}>Mayor de 80</option>
                            <option value="2" {{ old('valorObjetoLyf') == '2' ? 'selected' : '' }}>Menor de 80</option>
                            <option value="3" {{ old('valorObjetoLyf') == '3' ? 'selected' : '' }}>Menor de 10</option>
                            <option value="4" {{ old('valorObjetoLyf') == '4' ? 'selected' : '' }}>Precederos</option>
                        </select>
                        @error('valorObjetoLyf')
                            <div class="text-danger">{{ $message }}</div>
                        @enderror
                    </div>
                </div>
    
                <div class="form-row">
                    <div class="form-group">
                        <label for="telefonoAnfitrionLyf">Teléfono</label>
                        <input name="telefonoAnfitrionLyf" id="telefonoAnfitrionLyf" class="form-control" placeholder="Ingrese un número de Contacto" value="{{ old('telefonoAnfitrionLyf') }}" pattern="\d{10}" maxlength="10">
                        @error('telefonoAnfitrionLyf')
                            <div class="text-danger">{{ $message }}</div>
                        @enderror
                    </div>
    

                </div>

                <div class="form-group">
                    <label for="nombreObjetoLyf">Información del Objeto(s)</label>
                    <textarea 
                        name="nombreObjetoLyf" 
                        id="nombreObjetoLyf" 
                        placeholder="Ingrese el nombre y/o una breve descripción del objeto o los objetos relacionados, especificando características importantes como tamaño, color, material, o cualquier detalle relevante que facilite su identificación. Asegúrese de no exceder el límite de 500 caracteres." 
                        class="form-control" 
                        required>{{ old('nombreObjetoLyf') }}</textarea>
                    @error('nombreObjetoLyf')
                        <div class="text-danger">{{ $message }}</div>
                    @enderror
                </div>
    
                <div id="create-btn-container">
                    <div class="button-container">
                        <button type="button" class="abrirModal crearticket" data-formulario="crearLyFForm">
                            <i class="fa-solid fa-circle-plus"></i>Crear Objeto
                        </button>
                    </div>
                </div>
            </form>
        </div>
    </div>
    
<!-- Modal para Código de Confirmación -->
@include('components.modalCodigoConfirmacion')

@push('scripts')
@vite(['resources/js/LostFound/form.js', 'resources/js/erroresFormulario.js','resources/js/busqueda.js','resources/js/permitirCaracter.js'])

@endpush
</x-layout>
