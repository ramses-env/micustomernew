<x-layout>
    <x-menuModulos :modulos="$modulos" />

    <head>
        @vite(['resources/css/ticket.css', 'resources/css/visualizar.css', 'resources/css/global.css'])
    </head>

    <!-- Contenedor de estatus -->
    <div class="contenedor-estatus">
        <x-status :context="'LyF'" />

        <!-- Botones de acción: Crear objeto, Filtr ar, Ver estadísticas -->
        <div class="button-container">
            @if (
                ($nombreDepartamento !== 'Recepción' && $nombreDepartamento !== 'Talento Humano') ||
                    session('rol') === 'Administrador' ||
                    session('rol') === 'Master')
                <a href="{{ route('lost-found.create') }}" class="crearticket">
                    <i class="fa-solid fa-circle-plus"></i> Registar Objeto
                </a>
            @endif
            <button class="filtroticket">
                <i class="fa-solid fa-magnifying-glass"></i>
            </button>
            <a href="{{ route('lost-found.consultarEstadisticas') }}">
                <button class="estadisticas">
                    <i class="fa-solid fa-chart-pie"></i>
                </button>
            </a>
        </div>
    </div>

     <!-- Filtro de fecha -->
     @include('components.filtroFetchingFecha', ['context' => 'LyF'])

    <div class="content" id="container" data-id="{{ $idUser }}">
        <div id="lostFound" class="tab-content" data-target="lostFound">
        </div>
    </div>

    <div id="modalContainer" class="modal-container">
        <div class="modal">
            <div class="modal-content"></div>
            <span class="close-button">&times;</span>
        </div>
    </div>

    <input data-module="lostFound" id="moduleType" type="hidden"></input>
    <input data-rol="{{ session('rol') }}" id="rol" type="hidden"></input>
    <input data-departamento="{{ $nombreDepartamento }}" id="departamento" type="hidden"></input>
    <input data-id="{{ $idUser }}" id="idUser" type="hidden"></input>
    @push('scripts')
        @vite(['resources/js/filtroFecha.js', 'resources/js/verTicket.js', 'resources/js/LostFound/index.js','resources/js/Buscador/index.js'])
    @endpush
</x-layout>
