<x-layout>
    <head>
        @vite(['resources/css/estadisticas.css'])
        <style>
            /* Container Styling */
            .gantt-container {
                background: #fff;
                border-radius: 8px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.05);
                overflow: hidden;
                font-family: 'Inter', system-ui, -apple-system, sans-serif;
                position: relative;
                opacity: 0;
                transform: translateY(8px);
                transition: opacity .6s ease, transform .6s ease;
            }

            .gantt-container.is-ready {
                opacity: 1;
                transform: none;
            }

            /* Staggered child reveal */
            .gantt-header,
            .gantt-legend,
            #visualization {
                opacity: 0;
                transform: translateY(6px);
            }
            .gantt-container.is-ready .gantt-header {
                opacity: 1;
                transform: none;
                transition: opacity .45s ease, transform .45s ease;
                transition-delay: 80ms;
            }
            .gantt-container.is-ready .gantt-legend {
                opacity: 1;
                transform: none;
                transition: opacity .45s ease, transform .45s ease;
                transition-delay: 160ms;
            }
            .gantt-container.is-ready #visualization {
                opacity: 1;
                transform: none;
                transition: opacity .45s ease, transform .45s ease;
                transition-delay: 240ms;
            }
            /* Header Styling (Fake Table Header) */
            .gantt-header {
                display: flex;
                background-color: #f8f9fa;
                border-bottom: 1px solid #e2e8f0;
                font-weight: 600;
                color: #475569;
                font-size: 1rem;
                height: 48px;
                align-items: center;
            }
            
            .gantt-header-cell {
                padding: 0 12px;
                border-right: 1px solid #e2e8f0;
                display: flex;
                align-items: center;
            }

            /* Column Widths */
            .col-task { width: 250px; flex-shrink: 0; }
            .col-start { width: 100px; flex-shrink: 0; text-align: center; justify-content: center; }
            .col-end { width: 100px; flex-shrink: 0; text-align: center; justify-content: center; }
            .col-status { width: 100px; flex-shrink: 0; text-align: center; justify-content: center; }
            .col-timeline { flex-grow: 1; justify-content: center; border-right: none; }

            /* Vis Timeline Overrides for "Table" look */
            .vis-timeline {
                border: none !important;
                font-family: inherit;
            }

            /* Panel fade-in (background/grid and labels) */
            .gantt-container .vis-panel {
                opacity: 0;
                transform: translateY(4px);
            }
            .gantt-container.is-ready .vis-panel {
                opacity: 1;
                transform: none;
                transition: opacity .45s ease, transform .45s ease;
            }
            .gantt-container.is-ready .vis-panel.vis-left { transition-delay: 120ms; }
            .gantt-container.is-ready .vis-panel.vis-background { transition-delay: 240ms; }

            .vis-panel.vis-left {
                width: 550px !important; /* Total width of left columns */
                background-color: #fff;
                border-right: 1px solid #e2e8f0;
            }

            .vis-label {
                padding: 0 !important;
                border-bottom: 1px solid #f1f5f9;
            }

            .vis-label .vis-inner {
                padding: 0 !important;
                display: block;
                width: 100%;
            }
            /* Fallback: si el contenido del label viene como divs simples, formatear en columnas */
            .vis-label .vis-inner > div {
                display: flex;
                align-items: center;
                height: 100%;
                font-size: 1.15rem;
                color: #334155;
            }
            .vis-label .vis-inner > div > div:nth-child(1) {
                width: 250px;
                flex-shrink: 0;
                padding: 8px 12px;
                border-right: 1px solid #f1f5f9;
                overflow: hidden;
                white-space: nowrap;
                text-overflow: ellipsis;
                font-weight: 600;
                color: #1e293b;
            }
            .vis-label .vis-inner > div > div:nth-child(2),
            .vis-label .vis-inner > div > div:nth-child(3),
            .vis-label .vis-inner > div > div:nth-child(4) {
                width: 100px;
                flex-shrink: 0;
                padding: 12px 16px;
                border-right: 1px solid #f1f5f9;
                text-align: center;
                color: #334155;
                font-size: 1.05rem;
            }
            .vis-label .vis-inner > div > div:nth-child(4) {
                /* estado/badge columna */
                color: #334155;
            }

            /* Group Row Content */
            .gantt-group-row {
                display: flex;
                align-items: center;
                height: 100%;
                font-size: 0.85rem;
                color: #334155;
            }

            .gantt-cell {
                padding: 12px 16px;
                height: 100%;
                display: flex;
                align-items: center;
                border-right: 1px solid #f1f5f9;
                overflow: hidden;
                white-space: nowrap;
                text-overflow: ellipsis;
            }
            
            .gantt-cell.task-name { font-weight: 500; color: #1e293b; }
            .gantt-cell.date { justify-content: center; color: #64748b; font-size: 0.8rem; }
            .gantt-cell.status { justify-content: center; }

            /* Status Badges */
            .badge {
                padding: 2px 8px;
                border-radius: 12px;
                font-size: 0.7rem;
                font-weight: 600;
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }
            .badge-scheduled { background: #e0f2fe; color: #0284c7; }
            .badge-progress { background: #dbeafe; color: #2563eb; }
            .badge-completed { background: #dcfce7; color: #16a34a; }
            .badge-delayed { background: #fee2e2; color: #dc2626; }

            /* Timeline Items Styling */
            .vis-item {
                border-radius: 4px;
                border: none;
                font-size: 12px;
                box-shadow: 0 1px 2px rgba(0,0,0,0.1);
                height: 28px;
                min-height: 28px;
            }
            
            .vis-item .vis-item-overflow {
                overflow: visible;
            }

            .vis-item-content {
                padding: 0 4px;
                display: flex;
                align-items: center;
                height: 100%;
                line-height: 28px;
            }

            /* Professional Colors */
            .vis-item.vis-range {
                background-color: #3b82f6; /* Default Blue */
            }
            
            .vis-item.task-blue { background: #3b82f6; }
            .vis-item.task-teal { background: #14b8a6; }
            .vis-item.task-indigo { background: #6366f1; }
            .vis-item.task-amber { background: #f59e0b; }
            .vis-item.task-rose { background: #f43f5e; }

            /* Avatar/User Initials */
            .task-avatar {
                width: 24px;
                height: 24px;
                background: #fff;
                border-radius: 50%;
                color: #334155;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 10px;
                font-weight: 700;
                margin-left: 8px;
                border: 2px solid rgba(255,255,255,0.5);
                box-shadow: 0 1px 2px rgba(0,0,0,0.1);
                position: absolute;
                right: -12px;
                top: 50%;
                transform: translateY(-50%);
                z-index: 10;
            }

            /* Grid & Time Axis */
            .vis-time-axis .vis-text {
                color: #64748b;
                font-size: 0.75rem;
                padding-top: 4px;
            }
            .vis-time-axis .vis-grid.vis-minor {
                border-color: #f1f5f9;
            }
            .vis-time-axis .vis-grid.vis-major {
                border-color: #e2e8f0;
            }
            
            /* Current Time Marker */
            .vis-current-time {
                background-color: #ef4444;
                width: 2px;
                z-index: 100;
            }
            
            /* Nested Group indentation */
            .vis-group-level-1 .gantt-cell.task-name { padding-left: 24px; }
            .vis-group-level-2 .gantt-cell.task-name { padding-left: 40px; }

            /* Legend */
            .gantt-legend {
                position: absolute;
                right: 12px;
                top: 56px;
                display: flex;
                flex-direction: column;
                gap: 8px;
                padding: 10px;
                background: rgba(255,255,255,0.95);
                border: 1px solid #e2e8f0;
                border-radius: 10px;
                box-shadow: 0 6px 20px rgba(0,0,0,0.06);
                color: #475569;
                font-size: 0.85rem;
                z-index: 20;
            }
            .legend-item {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                cursor: pointer;
                user-select: none;
                padding: 6px 10px;
                border-radius: 6px;
                transition: background-color .2s ease;
            }
            .legend-item:hover { background-color: #f1f5f9; }
            .legend-swatch {
                width: 16px;
                height: 16px;
                border-radius: 4px;
            }
            .legend-swatch.status-scheduled { background: #0284c7; }
            .legend-swatch.status-progress { background: #2563eb; }
            .legend-swatch.status-completed { background: #16a34a; }
            .legend-swatch.status-delayed { background: #dc2626; }

            @media (max-width: 900px) {
                .gantt-legend {
                    position: static;
                    flex-direction: row;
                    gap: 12px;
                    padding: 10px 20px 0 20px;
                    box-shadow: none;
                    border: none;
                    background: transparent;
                }
            }

            /* Highlight/Dimming on hover */
            .vis-item { transition: opacity .15s ease, box-shadow .15s ease, filter .15s ease; }
            .vis-item.dim { opacity: .25; filter: grayscale(.2) saturate(.6); }
            .vis-item.highlight { box-shadow: 0 0 0 2px rgba(0,0,0,.08), 0 0 0 3px rgba(255,255,255,.6) inset; }

            /* Export menu */
            .export-wrapper { position: relative; display: inline-block; }
            .export-menu {
                position: absolute;
                right: 0;
                top: 36px;
                background: #ffffff;
                color: #475569;
                padding: 10px;
                border-radius: 8px;
                display: none;
                box-shadow: 0 6px 20px rgba(0,0,0,0.1);
                border: 1px solid #e2e8f0;
                z-index: 50;
            }
            .export-menu.active { display: flex; gap: 10px; }
            .export-item {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                width: 60px;
                height: 60px;
                background: #f8fafc;
                border-radius: 8px;
                cursor: pointer;
                border: 1px solid #e2e8f0;
                font-size: .75rem;
                color: #334155;
            }
            .export-item:hover { background: #f1f5f9; border-color: #cbd5e1; }
            .export-item i { font-size: 20px; margin-bottom: 6px; }
            .export-item[data-type="jpg"] i { color: #0284c7; } /* Sky-600 */
            .export-item[data-type="pdf"] i { color: #dc2626; } /* Red-600 */
            .export-item[data-type="excel"] i { color: #16a34a; } /* Green-600 */

            /* Tooltip custom theme */
            .vis-tooltip {
                --accent: #64748b;
                background: linear-gradient(180deg, rgba(2,6,23,0.95), rgba(15,23,42,0.95));
                color: #e5e7eb !important;
                border: 1px solid rgba(255,255,255,0.12);
                border-radius: 14px;
                padding: 12px 14px;
                box-shadow: 0 8px 30px var(--accent);
                backdrop-filter: blur(6px);
                max-width: 320px;
                border-left: 3px solid var(--accent);
                line-height: 1.35;
            }
            .vis-tooltip *, .vis-tooltip strong {
                color: #e5e7eb !important;
            }
            .vis-tooltip::after {
                content: '';
                position: absolute;
                left: 50%;
                bottom: -6px;
                transform: translateX(-50%) rotate(45deg);
                width: 10px;
                height: 10px;
                background: linear-gradient(180deg, rgba(2,6,23,0.95), rgba(15,23,42,0.95));
                border-right: 1px solid rgba(255,255,255,0.1);
                border-bottom: 1px solid rgba(255,255,255,0.1);
            }
            .vis-tooltip .tooltip-title {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                font-weight: 700;
                color: #f8fafc !important;
                font-size: 0.95rem;
                margin-bottom: 8px;
            }
            .vis-tooltip .tooltip-row {
                display: flex;
                align-items: center;
                gap: 6px;
                font-size: 0.85rem;
                color: #e2e8f0 !important;
                margin: 2px 0;
            }
            .vis-tooltip .tooltip-row strong { color: #f8fafc !important; font-weight: 600; }
            .vis-tooltip .tooltip-badge {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                padding: 2px 8px;
                border-radius: 12px;
                font-size: 0.75rem;
                font-weight: 600;
                letter-spacing: .2px;
                color: #0b1220;
                background: #e5e7eb;
            }
            .vis-tooltip .tooltip-chip {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                padding: 2px 8px;
                border-radius: 10px;
                font-size: 0.75rem;
                font-weight: 600;
                color: #0b1220;
                background: #e2e8f0;
            }
            .vis-tooltip.tooltip-scheduled { box-shadow: 0 8px 30px rgba(2,132,199,0.25); border-color: rgba(2,132,199,0.35); }
            .vis-tooltip.tooltip-progress { box-shadow: 0 8px 30px rgba(37,99,235,0.25); border-color: rgba(37,99,235,0.35); }
            .vis-tooltip.tooltip-completed { box-shadow: 0 8px 30px rgba(22,163,74,0.25); border-color: rgba(22,163,74,0.35); }
            .vis-tooltip.tooltip-delayed { box-shadow: 0 8px 30px rgba(220,38,38,0.25); border-color: rgba(220,38,38,0.35); }
            .vis-tooltip.tooltip-scheduled { --accent: rgba(2,132,199,0.35); }
            .vis-tooltip.tooltip-progress { --accent: rgba(37,99,235,0.35); }
            .vis-tooltip.tooltip-completed { --accent: rgba(22,163,74,0.35); }
            .vis-tooltip.tooltip-delayed { --accent: rgba(220,38,38,0.35); }
            .vis-tooltip.tooltip-scheduled .tooltip-badge { background: #e0f2fe; color: #0284c7; }
            .vis-tooltip.tooltip-progress .tooltip-badge { background: #dbeafe; color: #2563eb; }
            .vis-tooltip.tooltip-completed .tooltip-badge { background: #dcfce7; color: #16a34a; }
            .vis-tooltip.tooltip-delayed .tooltip-badge { background: #fee2e2; color: #dc2626; }

            /* Light variant (invert theme) */
            .vis-tooltip.tooltip-light {
                background: #ffffff;
                color: #0f172a !important;
                border: 1px solid #e2e8f0;
                border-left: 4px solid var(--accent);
                box-shadow: 0 10px 28px rgba(2,6,23,0.12);
                padding: 16px 20px;
                border-radius: 18px;
                line-height: 1.45;
            }
            .vis-tooltip.tooltip-light *, .vis-tooltip.tooltip-light strong {
                color: #0f172a !important;
            }
            .vis-tooltip.tooltip-light .tooltip-title {
                color: #0b1220 !important;
                margin-bottom: 10px;
                font-size: 1rem;
            }
            .vis-tooltip.tooltip-light .tooltip-row {
                color: #334155 !important;
                font-size: 0.9rem;
                margin: 4px 0;
            }
            .vis-tooltip.tooltip-light::after {
                background: #ffffff;
                border-right: 1px solid #e2e8f0;
                border-bottom: 1px solid #e2e8f0;
            }

        </style>
        <script src="https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js"></script>
    </head>

    <section class="contenedor-estadisticas">
        <div class="btn-regresar-container" style="margin-bottom: 20px;">
            <a href="{{ route('mantenimiento.index') }}" class="btn-regresar" aria-label="Volver atrás">
                <i class="fa-solid fa-arrow-left"></i> 
            </a>
        </div>
        
        <div class="header-section" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; padding: 0 20px;">
            <h2 class="titulo-estadisticas" style="margin: 0; text-align: center; flex: 1;">Mantenimiento Preventivo</h2>
            <div class="controls" style="display:flex; gap:8px; align-items:center;">
                <button class="btn-action" id="btnZoomIn" style="background:none; border:1px solid #cbd5e1; padding: 5px 10px; border-radius: 4px; cursor: pointer;"><i class="fa-solid fa-magnifying-glass-plus"></i></button>
                <button class="btn-action" id="btnZoomOut" style="background:none; border:1px solid #cbd5e1; padding: 5px 10px; border-radius: 4px; cursor: pointer;"><i class="fa-solid fa-magnifying-glass-minus"></i></button>
                <div class="export-wrapper">
                    <button class="btn-action" id="btnExportToggle" title="Exportar" style="background:none; border:1px solid #cbd5e1; padding: 5px 10px; border-radius: 4px; cursor: pointer;">
                        <i class="fa-solid fa-download"></i>
                    </button>
                    <div class="export-menu" id="exportMenu" aria-hidden="true">
                        <div class="export-item" data-type="jpg" title="JPG">
                            <i class="fa-regular fa-file-image"></i>
                            JPG
                        </div>
                        <div class="export-item" data-type="pdf" title="PDF">
                            <i class="fa-regular fa-file-pdf"></i>
                            PDF
                        </div>
                        <div class="export-item" data-type="excel" title="Excel">
                            <i class="fa-regular fa-file-excel"></i>
                            Excel
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="gantt-container" style="margin: 0 20px;">
            <div class="gantt-legend" id="ganttLegend">
                <div class="legend-item" data-status="scheduled"><span class="legend-swatch status-scheduled"></span> Programado</div>
                <div class="legend-item" data-status="progress"><span class="legend-swatch status-progress"></span> En progreso</div>
                <div class="legend-item" data-status="completed"><span class="legend-swatch status-completed"></span> Completado</div>
                <div class="legend-item" data-status="delayed"><span class="legend-swatch status-delayed"></span> Retrasado</div>
            </div>
            <div class="gantt-header">
                <div class="gantt-header-cell col-task">Tarea / Actividad</div>
                <div class="gantt-header-cell col-start">Inicio</div>
                <div class="gantt-header-cell col-end">Fin</div>
                <div class="gantt-header-cell col-status">Estado</div>
                <div class="gantt-header-cell col-timeline">Linea de Tiempo</div>
            </div>
            <div id="visualization"></div>
        </div>
    </section>

    @push('scripts')
        @vite(['resources/js/Mantenimiento/Preventivo/diagrama_gantt.js'])
    @endpush
</x-layout>
