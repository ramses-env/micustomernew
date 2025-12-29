<x-layout>

    <head>
        @vite(['resources/css/plantillaFormularios.css'])
    </head>
    <div class="container" data-selected={{$optionSelected}} id="container">
        <div class="btn-regresar-container">
            <a href="{{ route('mantenimiento.index') }}" class="btn-regresar" aria-label="Volver atrás">
                <i class="fa-solid fa-arrow-left"></i>
            </a>
        </div>
        <h1>Crear nuevo Ticket de Mantenimiento</h1>
        <div class="group-bar">
            <div class="selector">
                <button class="option selected" data-value="toLeft" data-target="mantenimientoExterno">
                    <i class="fa-solid fa-user-group"></i>
                    Huéspedes
                </button>
                <button class="option" data-value="toRight" data-target="mantenimientoInterno">
                    <i class="fa-solid fa-hammer"></i>
                    Interno
                </button>
            </div>
        </div>
        <div class="content" id="form"
            data-user="{{ Auth::user()->nombreUsuario }} {{ Auth::user()->apPaternoUsuario }}"
            data-url="{{ route('tickets.store') }}" data-url2="{{ route('mantenimiento.store') }}"
            data-usuarioDepartamento="{{$usuarioDepartamento}}"
            >
            <div id="mantenimientoExterno" class="tab-content">
            </div>
            <div id="mantenimientoInterno" class="tab-content">
            </div>
        </div>
    </div>

    @include('components.modalCodigoConfirmacion')

    @push('scripts')
        @vite(['resources/js/erroresFormulario.js', 'resources/js/permitirCaracter.js', 'resources/js/Mantenimiento/form.js'])
    @endpush
</x-layout>
