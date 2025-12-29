<x-layout>

    <head>
        @vite(['resources/css/estadisticas.css'])
    </head>

    <section class="contenedor-estadisticas">
        <div class="btn-regresar-container">
            <a href="{{ route('glitch.index') }}" class="btn-regresar" aria-label="Volver atrás">
                <i class="fa-solid fa-arrow-left"></i>
            </a>
        </div>
        <h2 class="titulo-estadisticas">Estadísticas Glitches</h2>

        <!-- Filtros para las estadísticas -->
        <section class="filtroFecha">
            <form action="{{ route('glitch.consultarEstadisticas') }}" method="GET">
                <div class="filtros-horizontal">
                    <div class="status-item">
                        <label for="fechaInicio">Fecha Inicio:</label>
                        <input id="fechaInicio" type="date" name="fechaInicio" value="{{ $fechaInicio }}">
                    </div>
                    <div class="status-item">
                        <label for="fechaFin">Fecha Fin:</label>
                        <input id="fechaFin" type="date" name="fechaFin" value="{{ $fechaFin }}">
                    </div>
                    <div class="status-item">
                        <label for="area">Área:</label>
                        <select id="area" name="area">
                            <option value="">Todas las Áreas</option>
                            @foreach ($areas as $area)
                                <option value="{{ $area }}" {{ $areaSeleccionada === $area ? 'selected' : '' }}>
                                    {{ $area }}</option>
                            @endforeach
                        </select>
                    </div>
                    <div class="status-item button-container">
                        <button type="submit" class="btn-accion">Filtrar</button>
                    </div>
                    <div class="status-item button-container">
                        <a href="{{ route('glitch.exportExcel') }}" id="exportExcelBtn" class="btn-accion">Exportar a
                            Excel</a>
                    </div>
                </div>
            </form>
        </section>


        <!-- Mensaje si no hay estadísticas -->
        @if (!$hayEstadisticas)
            <p>No se han encontrado resultados.</p>
        @else
            <!-- Información general -->
            <div class="info-general">
                <div class="info-box">
                    <p><strong>Total Glitches:</strong></p>
                    <p>{{ $totalGlitches }}</p>
                </div>
                <div class="info-box">
                    <p><strong>Costos Totales:</strong></p>
                    <p>{{ number_format($costoTotal, 2) }}</p>
                </div>
                <div class="info-box">
                    <p><strong>Ingresos Totales:</strong></p>
                    <p>{{ number_format($ingresosTotales, 2) }}</p>
                </div>
            </div>
            <div class="info-general">
                <div class="info-box">
                    <p><strong>Balance:</strong></p>
                    <p>{{ number_format($balance, 2) }}</p>
                </div>
                <div class="info-box">
                    <p><strong>Presupuesto Mensual:</strong></p>
                    <p>{{ number_format($presupuestoMensual, 2) }}</p>
                </div>
                <div class="info-box">
                    <p><strong>Porcentaje de Costos:</strong></p>
                    <p>{{ $porcentajeCostos !== 'N/A' ? number_format($porcentajeCostos, 2) : 'N/A' }}%</p>
                </div>
            </div>

            <div class="info-box">
                <div class="progresobarra">
                    <p><strong>Porcentaje del Presupuesto Gastado</strong></p>
                    <div class="barra-progreso">
                        @php
                            $progressClass =
                                $porcentajeGastado > 100 ? 'progreso sobre-presupuesto' : 'progreso bajo-presupuesto';
                        @endphp
                        <div class="{{ $progressClass }}" id="percentage" data-porcentaje={{$porcentajeGastado}}
                        ></div>
                        <div class="texto-progreso">
                            <span>0%</span>
                            <span>{{ number_format($porcentajeGastado, 2) }}%</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Resultados y gráfica -->
            <div class="resultados-y-grafica">
                <div class="tabla-resultados" id="tablaTickets">
                    <table>
                        <thead>
                            @if ($areaSeleccionada)
                                <tr>
                                    <th>Nombre Lugar</th>
                                    <th>Total Glitches</th>
                                    <th>Costo Promedio</th>
                                    <th>Costo Total</th>
                                    <th>Ingresos Totales</th>
                                    <th>Balance</th>
                                </tr>
                            @else
                                <tr>
                                    <th>Área</th>
                                    <th>Total Glitches</th>
                                    <th>Costo Promedio</th>
                                    <th>Costo Total</th>
                                    <th>Ingresos Totales</th>
                                    <th>Balance</th>
                                </tr>
                            @endif
                        </thead>
                        <tbody>
                            @foreach ($estadisticas as $estadistica)
                                @if (
                                    ($areaSeleccionada && $estadistica['nombreLugar'] == 'Total General') ||
                                        (!$areaSeleccionada && $estadistica['nombreArea'] == 'Total General'))
                                    <tr >
                                        <td>{{ $areaSeleccionada ? 'Total General' : 'Total General' }}</td>
                                        <td>{{ $estadistica['totalGlitches'] ?? 0 }}</td>
                                        <td>${{ number_format($estadistica['costoPromedio'], 2) }}</td>
                                        <td>${{ number_format($estadistica['costoTotal'], 2) }}</td>
                                        <td>${{ number_format($estadistica['ingresosTotales'], 2) }}</td>
                                        <td>${{ number_format($estadistica['balance'], 2) }}</td>
                                    </tr>
                                @else
                                    <tr>
                                        @if ($areaSeleccionada)
                                            <td>{{ $estadistica['nombreLugar'] ?? 'N/A' }}</td>
                                        @else
                                            <td>{{ $estadistica['nombreArea'] ?? 'N/A' }}</td>
                                        @endif
                                        <td>{{ $estadistica['totalGlitches'] ?? 0 }}</td>
                                        <td>${{ number_format($estadistica['costoPromedio'], 2) }}</td>
                                        <td>${{ number_format($estadistica['costoTotal'], 2) }}</td>
                                        <td>${{ number_format($estadistica['ingresosTotales'], 2) }}</td>
                                        <td>${{ number_format($estadistica['balance'], 2) }}</td>
                                    </tr>
                                @endif
                            @endforeach
                        </tbody>
                    </table>
                </div>
                <!-- Gráfico de glitches por área/lugar -->
                <div class="grafico-contenedor">
                    <canvas id="myPieChart"></canvas>
                </div>
            </div>
        @endif
    </section>
    <input data-module="glitch" id="moduleType" type="hidden"></input>
    @push('scripts')
        @vite(['resources/js/busqueda.js', 'resources/js/erroresFormulario.js', 'resources/js/general.js'])
    @endpush

</x-layout>
