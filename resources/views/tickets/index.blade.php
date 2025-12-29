<x-layout>
    <x-menuModulos :modulos="$modulos" />

    <head>
        @vite(['resources/css/ticket.css', 'resources/css/visualizar.css', 'resources/css/global.css'])
    </head>

    <div class="contenedor-estatus">
        <x-status :context="'tickets'" />

        <div class="button-container">
            <a href="{{ route('tickets.create') }}" class="crearticket">
                <i class="fa-solid fa-circle-plus"></i> Crear Ticket
            </a>
            <button class="filtroticket">
                <i class="fa-solid fa-magnifying-glass"></i>
            </button>
            <a href="{{ route('tickets.consultarEstadisticas') }}" id="hiperlink">
                <button class="estadisticas">
                    <i class="fa-solid fa-chart-pie"></i>
                </button>
            </a>
        </div>
    </div>

    <!-- Filtro de fecha -->
    @include('components.filtroFetchingFecha', ['context' => 'tickets'])

    <div id="alertBanner" class="alert-banner hidden">
        <p>
            <span id="warningIcon" class="icon">
                <i class="fa-solid fa-circle-exclamation"></i>
            </span>
            <span id="message"></span>
        </p>
        <button id="showTicketsButton" class="btn-show-tickets">
            <i class="fa-solid fa-chevron-up  hidden onview"></i>
            <i class="fa-solid fa-chevron-down offview"></i>
        </button>
    </div>

    <div id="ticketsDelayed" class="ticket-details hidden">
        <div id="loadingSpinner" class="spinner hidden"></div>
        <!-- Aquí se cargarán dinámicamente los tickets -->
    </div>

    <div class="content" id="container" data-id="{{ $idUser }}">
        <div id="tickets" class="tab-content" data-target="tickets">
        </div>
    </div>

    <div id="modalContainer" class="modal-container">
        <div class="modal">
            <div class="modal-content"></div>
            <span class="close-button">&times;</span>
        </div>
    </div>
    <input data-module="tickets" id="moduleType" type="hidden"></input>
    <input data-rol="{{ session('rol') }}" id="rol" type="hidden"></input>
    <input data-departamento="{{ $usuarioDepartamento }}" id="departamento" type="hidden"></input>
    <input data-id="{{ $idUser }}" id="idUser" type="hidden"></input>
    @push('scripts')
        @vite(['resources/js/filtroFecha.js', 'resources/js/verTicket.js', 'resources/js/Tickets/index.js', 'resources/js/Buscador/index.js'])
    @endpush
</x-layout>
