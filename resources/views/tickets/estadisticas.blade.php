<x-layout>

    <head>
        @vite(['resources/css/estadisticas.css'])
    </head>
    <section class="contenedor-estadisticas">
        <!-- Título de la página (azul) -->
        <div class="btn-regresar-container">
            <a href="{{ route('tickets.index') }}" class="btn-regresar" aria-label="Volver atrás">
                <i class="fa-solid fa-arrow-left"></i>
            </a>
        </div>
        <h2 class="titulo-estadisticas">Estadísticas - Tickets</h2>

        <!-- Filtros de búsqueda (verde) -->
        <section class="filtroFecha">
            <form action="{{ route('tickets.consultarEstadisticas') }}" method="GET">
                <div class="filtros-horizontal">
                    <!-- Campos de filtros -->
                    <div class="status-item">
                        <label for="fechaInicio">Fecha Inicio:</label>
                        <input type="date" name="fechaInicio" value="{{ $fechaInicio }}">
                    </div>
                    <div class="status-item">
                        <label for="fechaFin">Fecha Fin:</label>
                        <input type="date" name="fechaFin" value="{{ $fechaFin }}">
                    </div>
                    <div class="status-item">
                        <label for="habitacionHuesped">Lugar:</label>
                        <select id="habitacionHuesped" name="habitacionHuesped" class="select2">
                            <option value="0" {{ $habitacionHuesped == 0 ? 'selected' : '' }}>Todas las
                                habitaciones</option>
                            @foreach ($habitaciones as $habitacion)
                                <option value="{{ $habitacion->idHL }}"
                                    {{ $habitacionHuesped == $habitacion->idHL ? 'selected' : '' }}>
                                    {{ $habitacion->nombreHL }}
                                </option>
                            @endforeach
                        </select>
                    </div>
                    <div class="status-item">
                        <label for="departamentoTicket">Departamento:</label>
                        <select id="departamentoTicket" name="departamentoTicket" class="select2" style="width: 100%;">
                            <option value="" {{ $departamentoTicket ? 'selected' : '' }}>Todos los departamentos</option>
                            @foreach ($departamentos as $departamento)
                                <option value="{{ $departamento->departamento->nombre_departamento }}"
                                    {{ $departamentoTicket == $departamento->departamento->nombre_departamento ? 'selected' : '' }}>
                                    {{ $departamento->departamento->nombre_departamento }}
                                </option>
                            @endforeach
                        </select>                        
                    </div>
                    <div class="status-item">
                        <label for="etiquetaTicket">Etiqueta:</label>
                        <select id="etiquetaTicket" name="etiquetaTicket" class="select2 etiqueta-estadisticas">
                            <option value="0" {{ $etiquetaTicket == 0 ? 'selected' : '' }}>Todas las etiquetas
                            </option>
                            @foreach ($etiquetas as $etiqueta)
                                <option value="{{ $etiqueta->idEtiqueta }}"
                                    {{ $etiquetaTicket == $etiqueta->idEtiqueta ? 'selected' : '' }}>
                                    {{ $etiqueta->nombreEtiqueta }}
                                </option>
                            @endforeach
                        </select>
                    </div>
                    <!-- Botones en línea con los filtros -->
                    <div class="status-item button-container">
                        <button type="submit" class="btn-accion">Filtrar</button>
                    </div>
                    <div class="status-item button-container">
                        <a href="{{ route('tickets.exportExcel') }}" id="exportExcelBtn"
                            class="btn-accion">Exportar</a>
                    </div>
                </div>
            </form>
        </section>

        @if (isset($mensaje))
            <p>{{ $mensaje }}</p>
        @else
            <!-- Información general (rosa) -->
            <div class="info-general">
                <div class="info-box">
                    <p><strong>Cantidad de Tickets:</strong></p>
                    <p>{{ $estadisticas['totalRegistros'] }}</p>
                </div>
                <div class="info-box">
                    <p><strong>Tiempo Productivo Total:</strong></p>
                    <p>{{ $estadisticas['totalTiempoActivo'] }}</p>
                </div>
                <div class="info-box">
                    <p><strong>Promedio de Tiempo Productivo:</strong></p>
                    <p>{{ $estadisticas['promedioTiempoProductivo'] }}</p>
                </div>
                <div class="info-box">
                    <p><strong>Promedio de Tiempo Esperado:</strong></p>
                    <p>{{ $estadisticas['promedioTiempoEstimado'] }}</p>
                </div>
                <div class="info-box">
                    <p><strong>Porcentaje de Cumplimiento:</strong></p>
                    <p>{{ number_format($estadisticas['porcentajeCumplimiento'], 2) }}%</p>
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
                                <th>Habitación</th>
                                <th>Etiqueta</th>
                                <th>Departamento</th>
                                <th>Fecha de creación</th>
                                <th>Hora de creación</th>
                                <th>Fecha de completado</th>
                                <th>Hora de completado</th>
                                <th>Tiempo productivo</th>
                                <th>Tiempo esperado</th>
                            </tr>
                        </thead>
                        <tbody>
                            @foreach ($tickets as $ticket)
                                <tr>
                                    <td>{{ $ticket->folioTicket }}</td>
                                    <td>{{ $ticket->habitacionLugar->nombreHL }}</td>
                                    <td>{{ $ticket->etiqueta->nombreEtiqueta }}</td>
                                    <td>{{ $ticket->etiqueta->departamentoTicket->departamento->nombre_departamento }}
                                    </td>
                                    <td>{{ $ticket->fCreacionTicket->format('Y-m-d') }}</td>
                                    <td>{{ $ticket->fCreacionTicket->format('H:i:s') }}</td>
                                    <td>{{ optional($ticket->fTicketCompletado)->format('Y-m-d') }}</td>
                                    <td>{{ optional($ticket->fTicketCompletado)->format('H:i:s') }}</td>
                                    <td>{{ $ticket->tiempoProduccionTicket }}</td>
                                    <td>{{ $ticket->etiqueta->tiempoEtiqueta }}</td>
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                </div>

                <!-- Gráfico Pareto -->
                <div class="grafico-contenedor">
                    <canvas id="myParetoChart"></canvas>
                </div>

        @endif
        <input data-module="tickets" id="moduleType" type="hidden"></input>
        @push('scripts')
            @vite(['resources/js/busqueda.js', 'resources/js/erroresFormulario.js', 'resources/js/Tickets/statistics.js'])
        @endpush

</x-layout>
