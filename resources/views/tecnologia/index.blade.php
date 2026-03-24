<x-layout>
    <x-menuModulos :modulos="$modulos" />

    <head>
        @vite(['resources/css/ticket.css', 'resources/css/visualizar.css', 'resources/css/global.css'])
    </head>

    <!-- Contenedor de estatus -->
    <div class="contenedor-estatus">
        <x-status :context="'ticketTi'" />

        <!-- Botones de acción: Crear ticket, Filtrar, Ver estadísticas -->
        <div class="button-container">
            <a data-url={{route('tecnologia.create')}} class="crearticket" id="hiperlink">
                <i class="fa-solid fa-circle-plus"></i> Crear Ticket Tecnología
            </a>
            <button class="filtroticket">
                <i class="fa-solid fa-magnifying-glass"></i>
            </button>
            <a href="{{ route('tecnologia.diagramaGantt') }}" id="linkToGantt">
                <button class="estadisticas">
                    <i class="fa-solid fa-chart-gantt"></i>
                </button>
            </a>

            <a data-url="{{ route('tecnologia.consultarEstadisticas') }}" id="linkToStatistics">
                <button class="estadisticas">
                    <i class="fa-solid fa-chart-pie"></i>
                </button>
            </a>
        </div>
    </div>

    <!-- Filtro de fecha -->
    @include('components.filtroFetchingFecha', ['context' => 'ticketTi'])

    <div class="group-bar">
        <div class="selector">
            <button class="option selected" data-value="gpt-3.5" data-target="tecnologiaExterno">
                <i class="fa-solid fa-user-group"></i>
                Huéspedes
            </button>
            <button class="option" data-value="gpt-4" data-target="tecnologiaInterno">
                <i class="fa-solid fa-hammer"></i>
                Interno
            </button>
        </div>
    </div>
   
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
    <div class="content" data-selected={{ $moduleRedirect }} id="container">
        <div id="tecnologiaExterno" class="tab-content" data-target="tecnologiaExterno">
        </div>
        <div id="tecnologiaInterno" class="tab-content" data-target="tecnologiaInterno">
        </div>
    </div>

    <div id="modalContainer" class="modal-container">
        <div class="modal">
            <div class="modal-content"></div>
            <span class="close-button">&times;</span>
        </div>
    </div>
    <input data-module="tecnologia" id="moduleType" type="hidden"></input>
    <input data-rol="{{ session('rol') }}" id="rol" type="hidden"></input>
    <input data-departamento="{{ $usuarioDepartamento }}" id="departamento" type="hidden"></input>
    <input data-id="{{ $idUser }}" id="idUser" type="hidden"></input>
    @push('scripts')
        @vite(['resources/js/filtroFecha.js', 'resources/js/verTicket.js', 'resources/js/Tecnologia/index.js', 'resources/js/Buscador/index.js'])
    @endpush
</x-layout>
