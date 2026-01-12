<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Reporte Lost & Found</title>
    <style>
        @page {
            margin: 20px;
            size: landscape; /* Configuración para formato horizontal */
        }
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #ffffff;
        }
        .container {
            width: 100%;
            max-width: 1000px; /* Ajustado para formato horizontal */
            margin: 20px auto;
           /*  border: 1px solid #ddd; */
            border-radius: 10px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            background-color: #ffffff;
            overflow: hidden;
        }
        .header {
            background-color: #ffffff;
            color: black;
            padding: 15px;
            border-radius: 10px 10px 0 0;
        }
        .header-table {
            width: 100%;
            border-collapse: collapse; /* Eliminar líneas blancas */
            border-spacing: 0; /* Prevenir espacios entre celdas */
            border: none; /* Quitar los bordes de la tabla */
        }
        .header-table td {
            vertical-align: middle;
            padding: 5px;
            border: none; /* Asegurar que las celdas no tengan bordes */
        }
        .header-text {
            text-align: left;
        }
        .header-text h1 {
            margin: 0;
            font-size: 24px;
        }
        .header-text h3 {
            margin: 0;
            font-size: 16px;
        }
        .header-logo {
            text-align: right;
        }
        .header-logo img {
            width: 100px;
        }
        .content {
            padding: 20px;
            color: #333;
            line-height: 1.6;
        }
        .content p {
            margin: 10px 0;
            font-size: 14px;
        }
        .content p strong {
            color: black;
        }
        .simple-table {
            width: 100%;
            border-collapse: collapse;
            border-spacing: 0;
        }
        .simple-table th {
            color: black; /* Texto negro para encabezados */
            font-size: 14px;
            text-align: center; /* Texto centrado */
            background-color: transparent; /* Sin color de fondo */
            padding: 5px; /* Espaciado interno */
        }
        .simple-table td {
            color: black; /* Texto negro para celdas */
            font-size: 12px;
            text-align: center; /* Texto centrado */
            border: none; /* Sin bordes */
            padding: 5px; /* Espaciado interno */
        }

        .table-container{
            margin-top: 25px;
        }

        .detailed-table {
    width: 100%;
    border-collapse: collapse;
    border-spacing: 0;
}

.detailed-table th, .detailed-table td {
    border: 1px solid #f1f1f1;
    padding: 8px;
    text-align: center;
    font-size: 12px;
}

.detailed-table th {
    background-color: #ffffff;
    color: black;
    font-size: 14px;
}

        .footer {
            background-color: #ffffff;
            color: black;
            text-align: center;
            padding: 10px;
            border-radius: 0 0 10px 10px;
        }
        .footer p {
            margin: 0;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class="container">
        <!-- Header -->
        <div class="header">
            <table class="header-table">
                <tr>
                    <td class="header-text">
                        <h1>Reporte Lost & Found</h1>
                        <h3>{{ $nombreUnidad }}</h3>
                    </td>
                    <td class="header-logo">
                        <img src="{{ public_path('img/MundoImperial.png') }}" alt="Logo">
                    </td>
                </tr>
            </table>
        </div>

        <!-- Content -->
        <div class="content">
        <table class="simple-table">
                <thead>
                    <tr>
                        <th>Rango de Fechas de registros</th>
                        <th>Total de Objetos Registrados</th>
                        <th>Objetos Completados</th>
                        <th>Objetos Vencidos</th>
                        <th>Porcentaje de Objetos Entregados</th>
                        <th>Fecha del reporte</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>{{ $fechaInicio }} a {{ $fechaFin }}</td>
                        <td>{{ $totalRegistros }}</td>
                        <td>{{ $totalCompletados }}</td>
                        <td>{{ $totalVencidos }}</td>
                        <td>{{ number_format($porcentajeRecuperados, 2) }}%</td>
                        <td>{{ $fechaReporte }}</td>
                    </tr>
                </tbody>
            </table>

            <div class="table-container">
                <table class="detailed-table">
                    <thead>
                        <tr>
                            <th>Folio</th>
                            <th>Habitación / Lugar</th>
                            <th>Información Objeto(s)</th>
                            <th>Estatus</th>
                            <th>Fecha Entrada</th>
                            <th>Fecha Salida</th>
                            <th>Fecha Vencimiento</th> 
                            <th>Anfitrión</th>
                            <th>Objeto entregado a</th>
                            <th>Persona que entregó objeto</th> 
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
                                <td>{{ $stat->fVencimientoObjetoLyf ? \Carbon\Carbon::parse($stat->fVencimientoObjetoLyf)->format('d/m/Y') : 'N/A' }}</td>
                                <td>{{ $stat->nombreAnfitrionLyf ?? 'N/A' }}</td>
                                <td></td>
                                <td></td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Footer -->
        <div class="footer">
            <p>Mi Customer Service - Lost & Found</p>
        </div>
    </div>
</body>
</html>
