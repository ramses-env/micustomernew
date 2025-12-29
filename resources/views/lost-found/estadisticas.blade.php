<x-layout>

    <head>
        @vite(['resources/css/estadisticas.css'])
    </head>

    <section class="contenedor-estadisticas">
        <div class="btn-regresar-container">
            <a href="{{ route('lost-found.index') }}" class="btn-regresar" aria-label="Volver atrás">
                <i class="fa-solid fa-arrow-left"></i>
            </a>
        </div>
        <h2 class="titulo-estadisticas">Estadísticas Lost & Found</h2>

        <section class="filtroFecha">
            <form action="{{ route('lost-found.consultarEstadisticas') }}" method="GET">
                <div class="filtros-horizontal">
                    <div class="status-item">
                        <label for="fechaInicio">Fecha Inicio:</label>
                        <input type="date" name="fechaInicio" value="{{ $fechaInicio }}">
                    </div>
                    <div class="status-item">
                        <label for="fechaFin">Fecha Fin:</label>
                        <input type="date" name="fechaFin" value="{{ $fechaFin }}">
                    </div>
                    <div class="status-item">
                        <label for="estatus">Estatus:</label>
                        <select name="estatus">
                            <option value="" {{ $estatusSeleccionado == '' ? 'selected' : '' }}>Todos los Estatus
                            </option>
                            <option value="Pendiente" {{ $estatusSeleccionado == 'Pendiente' ? 'selected' : '' }}>
                                Pendiente</option>
                            <option value="Completado" {{ $estatusSeleccionado == 'Completado' ? 'selected' : '' }}>
                                Completado</option>
                            <option value="Vencido" {{ $estatusSeleccionado == 'Vencido' ? 'selected' : '' }}>Vencido
                            </option>
                        </select>
                    </div>
                    <div class="status-item button-container">
                        <button type="submit" class="btn-accion">Filtrar</button>
                    </div>
                    <div class="status-item button-container">
                        <a href="{{ route('lost-found.exportExcel') }}" id="exportExcelBtn" class="btn-accion">Exportar
                            a Excel</a>
                    </div>
                    <div class="status-item button-container">
    <a href="{{ route('lost-found.exportPDF', [
        'fechaInicio' => $fechaInicio,
        'fechaFin' => $fechaFin,
        'estatus' => $estatusSeleccionado
    ]) }}" class="btn-accion">Exportar a PDF</a>
</div>

                </div>
            </form>
        </section>

        @if ($stats->isEmpty())
            <p>No se han encontrado resultados.</p>
        @else
            <!-- Información general (rosa) -->
            <div class="info-general">
                <div class="info-box">
                    <p><strong>Cantidad de Objetos Registrados:</strong></p>
                    <p>{{ $estadisticas['totalRegistros'] }}</p>
                </div>
                <div class="info-box">
                    <p><strong>Objetos Completados:</strong></p>
                    <p>{{ $estadisticas['completados'] }}</p>
                </div>
                <div class="info-box">
                    <p><strong>Objetos Vencidos:</strong></p>
                    <p>{{ $estadisticas['vencidos'] }}</p>
                </div>
                <div class="info-box">
                    <p><strong>Porcentaje de Objetos Entregados:</strong></p>
                    <p>{{ number_format($estadisticas['porcentajeRecuperados'], 2) }}%</p>
                </div>
            </div>

            <!-- Resultados y gráfica -->
            <div class="resultados-y-grafica">
                <!-- Tabla de resultados -->
                <div class="tabla-resultados" id="tablaTickets">
                    <table>
                        <thead>
                            <tr>
                                <th>Folio</th>
                                <th>Habitación / Lugar</th>
                                <th>Información Objeto(s)</th>
                                <th>Estatus</th>
                                <th>Fecha Entrada</th>
                                <th>Fecha Salida</th>
                                <th>Anfitrión</th>
                            </tr>
                        </thead>
                        <tbody>
                            @foreach ($stats as $stat)
                                <tr>
                                    <td>{{ $stat->folioLyf ?? 'N/A' }}</td>
                                    <td>{{ $stat->habitacionlugar->nombreHL ?? 'N/A' }}</td>
                                    <td>{{ $stat->nombreObjetoLyf ?? 'N/A' }}</td>
                                    <td>{{ $stat->estatusLyf ?? 'N/A' }}</td>
                                    <td>{{ $stat->fEntradaObjetoLyf ? \Carbon\Carbon::parse($stat->fEntradaObjetoLyf)->format('d/m/Y') : 'N/A' }}</td>
                                    <td>{{ $stat->fSalidaObjetoLyf ? \Carbon\Carbon::parse($stat->fSalidaObjetoLyf)->format('d/m/Y') : 'N/A' }}</td>
                                    <td>{{ $stat->nombreAnfitrionLyf ?? 'N/A' }}</td>
                                </tr>
                            @endforeach
                        </tbody>
                    </table>                    
                </div>

                <!-- Gráfico de Lost and Found -->
                <div class="grafico-contenedor">
                    <canvas id="myPieChart"></canvas>
                </div>

            </div>
    </section>
    <input data-module="lost-found" id="moduleType" type="hidden"></input>
    <input data-lost={{ $estadisticas['pendientes'] }} id="totalPendientes" type="hidden"></input>
    <input data-lost={{ $estadisticas['completados'] }} id="totalCompletados" type="hidden"></input>
    <input data-lost={{ $estadisticas['vencidos'] }} id="totalVencidos" type="hidden"></input>
    @endif
    @push('scripts')
        @vite(['resources/js/busqueda.js', 'resources/js/erroresFormulario.js', 'resources/js/general.js'])
    @endpush
</x-layout>
