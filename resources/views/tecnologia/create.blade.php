<x-layout>
    <head>
        @vite(['resources/css/plantillaFormularios.css'])
    </head>
    <div class="container" data-selected={{$optionSelected}} id="container">
        <div class="btn-regresar-container">
            <a href="{{ route('tecnologia.index') }}" class="btn-regresar" aria-label="Volver atrás">
                <i class="fa-solid fa-arrow-left"></i>
            </a>
        </div>
        <h1>Crear nuevo Ticket de Tecnología</h1>
        <div class="group-bar">
            <div class="selector">
                <button class="option selected" data-value="toLeft" data-target="tecnologiaExterno"
                    <i class="fa-solid fa-user-group"></i>
                    Huéspedes
                </button>
                <button class="option" data-value="toRight" data-target="tecnologiaInterno">
                    <i class="fa-solid fa-hammer"></i>
                    Interno
                </button>
            </div>
        </div>
        <div class="content" id="form"
            data-user="{{ Auth::user()->nombreUsuario }} {{ Auth::user()->apPaternoUsuario }}"
            data-url="{{ route('tickets.store') }}" data-url2="{{ route('tecnologia.store') }}"
            data-usuarioDepartamento="{{$usuarioDepartamento}}"
            >
            <div id="tecnologiaExterno" class="tab-content">
            </div>
            <div id="tecnologiaInterno" class="tab-content">
            </div>
        </div>
    </div>

    <!-- Modal para Código de Confirmación -->
@include('components.modalCodigoConfirmacion')

@push('scripts')
@vite(['resources/js/busqueda.js', 'resources/js/erroresFormulario.js', 'resources/js/permitirCaracter.js', 'resources/js/Tecnologia/form.js'])
@endpush
</x-layout>
