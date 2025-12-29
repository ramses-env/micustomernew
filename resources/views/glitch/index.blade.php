<x-layout>
    <!-- Menú de módulos -->
    <x-menuModulos :modulos="$modulos" />

    <head>
        @vite(['resources/css/ticket.css', 'resources/css/visualizar.css', 'resources/css/global.css'])
    </head>
    
    <!-- Contenedor de estatus -->
    <div class="contenedor-estatus">
        <x-status :context="'glitch'" />

        <!-- Botones de acción: Crear glitch, Filtrar, Ver estadísticas -->
        <div class="button-container">
            <a href="{{ route('glitch.create') }}" class="crearticket">
                <i class="fa-solid fa-circle-plus"></i> Crear Glitch
            </a>
            <button class="filtroticket">
                <i class="fa-solid fa-magnifying-glass"></i>
            </button>
            <a href="{{ route('glitch.consultarEstadisticas') }}">
                <button class="estadisticas">
                    <i class="fa-solid fa-chart-pie"></i>
                </button>
            </a>
        </div>
    </div>

    <!-- Filtro de fecha -->
    @include('components.filtroFetchingFecha', ['context' => 'glitch'])

    <div class="content" id="container" data-id="{{ $idUser }}">
        <div id="glitch" class="tab-content" data-target="glitch">
        </div>
    </div>
 
    
    <!-- Modal para visualizar -->
    <div id="modalContainer" class="modal-container">
        <div class="modal">
            <div class="modal-content"></div>
            <span class="close-button">&times;</span>
        </div>
    </div>
    
    <input data-module="glitch" id="moduleType" type="hidden" ></input>
    <input data-rol="{{ session('rol') }}" id="rol" type="hidden"></input>
    <input data-departamento="none" id="departamento" type="hidden"></input>
    <input data-id="{{ $idUser }}" id="idUser" type="hidden"></input>
    @push('scripts')
        @vite(['resources/js/filtroFecha.js', 'resources/js/verTicket.js', 'resources/js/Glitch/index.js','resources/js/Buscador/index.js'])
    @endpush

</x-layout>
