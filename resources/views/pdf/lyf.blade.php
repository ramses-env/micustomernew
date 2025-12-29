<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Acuse Lost & Found - Folio: {{ $objeto->folioLyf }}</title>
    <style>
        @page {
            margin: 10px;
        }
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
        }
        .parent-container {
            page-break-inside: avoid; /* Evitar que se divida en páginas */
        }
        .container {
            width: 100%;
            max-width: 700px;
            margin: 10px auto;
            border: 1px solid #ddd;
            border-radius: 10px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            background-color: #ffffff;
            overflow: hidden;
            position: relative;
        }
        .header {
            background-color: #092034;
            color: white;
            padding: 10px;
            border-radius: 10px 10px 0 0;
        }
        .header-table {
            width: 100%;
            border-collapse: collapse;
        }
        .header-table td {
            vertical-align: middle;
            padding: 5px;
        }
        .header-text {
            text-align: left;
        }
        .header-text h1 {
            margin: 0;
            font-size: 20px;
        }
        .header-text h3 {
            margin: 0;
            font-size: 14px;
        }
        .header-logo {
            text-align: right;
        }
        .header-logo img {
            width: 100px;
        }
        .content {
            padding: 10px;
            margin: 0 auto;
            color: #333;
            line-height: 1.4;
        }
        .divider {
            border-top: 2px dashed #a5a5a5;
            width: 100%;
            margin: 10px 0;
        }
        .content p {
            margin: 8px 0;
            font-size: 14px;
            line-height: 1.5;
        }
        .content p strong {
            color: #092034;
        }
        .footer {
            background-color: #092034;
            color: #fff;
            text-align: center;
            padding: 10px;
            border-radius: 0 0 10px 10px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .footer p {
            margin: 0;
            font-size: 12px;
        }
        .footer .logo {
            width: 50px;
        }
    </style>
</head>
<body>
    <div class="parent-container">
        <!-- Primer Contenedor -->
        <div class="container">
            <!-- Encabezado -->
            <div class="header">
                <table class="header-table">
                    <tr>
                        <td class="header-text">
                            <h1>Acuse Lost & Found</h1>
                            <h3>{{ $objeto->habitacionlugar->area->unidad->nombreUnidad }}</h3>
                        </td>
                        <td class="header-logo">
                            <img src="{{ public_path('img/MundoImperial1.png') }}" alt="Logo" />
                        </td>
                    </tr>
                </table>
            </div>

            <!-- Contenido -->
            <div class="content">
                <p><strong>Folio:</strong> {{ $objeto->folioLyf }}</p>
                <p><strong> Lugar:</strong> {{ ($objeto->habitacionlugar->area->nombreArea ?? 'Sin área') . ' - ' . ($objeto->habitacionlugar->nombreHL ?? 'Sin lugar') }}</p>
                <p><strong> Anfitrión:</strong> {{ $objeto->nombreAnfitrionLyf }}</p>
                <p><strong>Información del Objeto(s):</strong> 
                    <span style="display: inline-block; word-wrap: break-word; overflow-wrap: break-word;">
                        {{ $objeto->nombreObjetoLyf }}
                    </span>
                </p>
                <p><strong> Teléfono:</strong> {{ $objeto->telefonoAnfitrionLyf ? $objeto->telefonoAnfitrionLyf : 'Sin capturar' }}</p>
                <p><strong> Fecha de Registro:</strong> {{ $objeto->fEntradaObjetoLyf }}</p>
                <div class="signature">
                    <table style="width: 80%; margin: 2px auto; padding: 2px;">
                        <tr>
                            <td style="text-align: center; width: 50%; padding-left: 10px;">
                                <p style="font-size: 14px; color: #092034;"><strong>Firma Anfitrión:</strong> </p>
                                <p>__________________</p>
                            </td>
                            <td style="text-align: center; width: 50%; padding-right: 10px;">
                                <p style="font-size: 14px; color: #092034;"><strong>Firma Destinatario:</strong> </p>
                                <p>__________________</p>
                            </td>
                        </tr>
                    </table>
                </div>   
            </div>
             <!-- Pie de Página -->
        <div class="footer">
            <p>Mi Customer Service - Lost & Found</p>
        </div>
        </div>

        <div class="divider"></div>

        <!-- Segundo Contenedor -->
        <div class="container">
            <!-- Encabezado -->
            <div class="header">
                <table class="header-table">
                    <tr>
                        <td class="header-text">
                            <h1>Acuse Lost & Found</h1>
                            <h3>{{ $objeto->habitacionlugar->area->unidad->nombreUnidad }}</h3>
                        </td>
                        <td class="header-logo">
                            <img src="{{ public_path('img/MundoImperial1.png') }}" alt="Logo" />
                        </td>
                    </tr>
                </table>
            </div>

            <!-- Contenido -->
            <div class="content">
                <p><strong>Folio:</strong> {{ $objeto->folioLyf }}</p>
                <p><strong> Lugar:</strong> {{ ($objeto->habitacionlugar->area->nombreArea ?? 'Sin área') . ' - ' . ($objeto->habitacionlugar->nombreHL ?? 'Sin lugar') }}</p>
                <p><strong> Anfitrión:</strong> {{ $objeto->nombreAnfitrionLyf }}</p>
                <p><strong>Información del Objeto(s):</strong> 
                    <span style="display: inline-block; word-wrap: break-word; overflow-wrap: break-word;">
                        {{ $objeto->nombreObjetoLyf }}
                    </span>
                </p>
                <p><strong> Teléfono:</strong> {{ $objeto->telefonoAnfitrionLyf ? $objeto->telefonoAnfitrionLyf : 'Sin capturar' }}</p>
                <p><strong> Fecha de Registro:</strong> {{ $objeto->fEntradaObjetoLyf }}</p>
                <div class="signature">
                    <table style="width: 80%; margin: 5px auto; padding: 5px;">
                        <tr>
                            <td style="text-align: center; width: 50%; padding-left: 10px;">
                                <p style="font-size: 14px; color: #092034;"><strong>Firma Anfitrión:</strong> </p>
                                <p>__________________</p>
                            </td>
                            <td style="text-align: center; width: 50%; padding-right: 10px;">
                                <p style="font-size: 14px; color: #092034;"><strong>Firma Destinatario:</strong> </p>
                                <p>__________________</p>
                            </td>
                        </tr>
                    </table>
                </div>   
            </div>
             <!-- Pie de Página -->
        <div class="footer">
            <p>Mi Customer Service - Lost & Found</p>
        </div>
        </div>
    </div>
</body>
</html>
