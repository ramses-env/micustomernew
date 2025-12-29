<x-layout>

    <head>
        @vite(['resources/css/estadisticas.css'])
    </head>

    <section class="contenedor-estadisticas" id="estadisticas-mantenimiento" data-selected={{ $moduleRedirect }}>
        <div class="btn-regresar-container">
            <a href="{{ route('mantenimiento.index') }}" class="btn-regresar" aria-label="Volver atrás">
                <i class="fa-solid fa-arrow-left"></i>
            </a>
        </div>
        <h2 class="titulo-estadisticas">Estadísticas - Tickets de Mantenimiento</h2>
        <div class="group-bar">
            <div class="selector">
                <button class="option selected" data-value="gpt-3.5" data-target="mantenimientoExterno">
                    <i class="fa-solid fa-user-group"></i>
                    Huéspedes
                </button>
                <button class="option" data-value="gpt-4" data-target="mantenimientoInterno">
                    <i class="fa-solid fa-hammer"></i>
                    Interno
                </button>
            </div>
        </div>
        <section class="filtroFecha" data-url={{ route('mantenimiento.consultarEstadisticas') }}
            data-urlInterno="{{ route('mantenimiento.exportExcel') }}"
            data-urlExterno="{{ route('tickets.exportExcel') }}">
        </section>
        <div class="content" id="container" data-target="mantenimientoExterno">
            <div class="info-general">
            </div>
            <div class="resultados-y-grafica">
                <div class="tabla-resultados">
                    <div id="tablaTickets"></div>
                </div>
                <div class="grafico-contenedor">
                    <canvas id="myParetoChart"></canvas>
                </div>
            </div>
        </div>
        <div id="emptyResults" class="empty hidden">
        </div>
        @push('scripts')
            @vite(['resources/js/erroresFormulario.js', 'resources/js/Mantenimiento/statistics.js'])
        @endpush
</x-layout>
