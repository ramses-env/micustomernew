<x-layout>
    <head>
        @vite(['resources/css/estadisticas.css'])
        <style>
            .contenedor-estadisticas {
                margin-top: 24px;
            }

            /* Container Styling */
            .gantt-container {
                background: #fff;
                border-radius: 8px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.05);
                overflow: hidden;
                font-family: 'Inter', system-ui, -apple-system, sans-serif;
                position: relative;
                --gantt-col-width: 130px;
                --gantt-col-count: 6;
                /* Ajustar altura de fila para que se ajuste mejor al contenido */
                --gantt-row-height: 45px;
                /* Anchos específicos por columna (manteniendo el total: 780px) */
                --col-task: 190px;
                --col-place: 110px;
                --col-resp: 120px;
                --col-cost: 100px;
                --col-class: 120px;
                --col-type: 120px;
                
                opacity: 0;
                transform: translateY(8px);
                transition: opacity .6s ease, transform .6s ease;
            }
            /* Revertir altura auto forzada: dejar que vis calcule la altura correcta */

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
                background-color: #092034;
                border-bottom: 1px solid #e2e8f0;
                font-weight: 700;
                color: #ffffff;
                font-size: 1.05rem;
                height: 52px;
                align-items: center;
            }
            
            .gantt-header-cell {
                padding: 0 10px;
                border-right: 1px solid rgba(255,255,255,0.12);
                display: flex;
                align-items: center;
                justify-content: center;
            }

            /* Column Widths */
            .gantt-header-cell:not(.col-timeline) { width: var(--gantt-col-width); flex-shrink: 0; }
            .col-timeline { flex-grow: 1; justify-content: center; border-right: none; }
            /* Column specific widths (override) */
            .gantt-header-cell.col-task { width: var(--col-task); justify-content: flex-start; padding-left: 20px; }
            .gantt-header-cell.col-place { width: var(--col-place); }
            .gantt-header-cell.col-resp { width: var(--col-resp); }
            .gantt-header-cell.col-cost { width: var(--col-cost); }
            .gantt-header-cell.col-class { width: var(--col-class); }
            .gantt-header-cell.col-type { width: var(--col-type); }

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
                width: calc(var(--col-task) + var(--col-place) + var(--col-resp) + var(--col-cost) + var(--col-class) + var(--col-type)) !important;
                background-color: #fff;
                border-right: 1px solid #e2e8f0;
            }

            .vis-label {
                padding: 0 !important;
                border-bottom: none;
                height: var(--gantt-row-height) !important;
                box-sizing: border-box;
            }
 /* Altura Linea de Tiempo (celdas)*/
 
            .vis-label .vis-inner {
                padding: 0 !important;
                display: block;
                width: 100%;
                height: 102%;
            }
            
            /* Fallback: si el contenido del label viene como divs simples, formatear en columnas */
            .vis-label .vis-inner > div {

                display: flex;
                align-items: center;
                height: 100%;
                font-size: 1.15rem; 
                margin-left: 10px;  /* relativo al html */
              
                color: #444444ff;
            }
            .vis-label .vis-inner > div > div {
                width: var(--gantt-col-width);
                flex-shrink: 0;
                padding: 12px 15px;
                border-right: 1px solid #e2e8f0;
                text-align: center;
                color: #334155;
                font-size: 0.95rem;
                height: var(--gantt-row-height);
                display: flex;
                align-items: center;
                justify-content: center;
                box-sizing: border-box;
                border-bottom: 1px solid #e2e8f0;
                overflow: hidden;
                white-space: nowrap;
                text-overflow: ellipsis;
            }
            .vis-label .vis-inner > div > div:nth-child(1) {
                width: var(--col-task);
                flex-shrink: 0;
                border-right: 1px solid #e2e8f0;
                overflow: hidden;
                white-space: nowrap;
                text-overflow: ellipsis;
                font-weight: 600;
                color: #1e293b;
                justify-content: flex-start;
                text-align: left;
            }
            .vis-label .vis-inner > div > div:nth-child(2) { width: var(--col-place); }
            .vis-label .vis-inner > div > div:nth-child(3) {
                width: var(--col-resp);
                flex-shrink: 0;
                border-right: 1px solid #e2e8f0;
            }
            .vis-label .vis-inner > div > div:nth-child(4) {
                width: var(--col-cost);
                flex-shrink: 0;
                border-right: 1px solid #e2e8f0;
            }
            .vis-label .vis-inner > div > div:nth-child(5) {
                width: var(--col-class);
                flex-shrink: 0;
                border-right: 1px solid #e2e8f0;
            }
            .vis-label .vis-inner > div > div:nth-child(6) {
                width: var(--col-type);
                flex-shrink: 0;
                border-right: none;
            }

            .vis-label .vis-inner > div.gantt-area-group {
                display: flex;
                align-items: center;
                height: var(--gantt-row-height);
                font-size: 1.1rem;
                font-weight: 700;
                color: #1e293b;
                background-color: #ffffff;
                padding-left: 20px;
                border-right: 1px solid #e2e8f0;
                width: 100%;
                box-sizing: border-box;
                border-bottom: 1px solid #e2e8f0;
                border-top: 1px solid #e2e8f0;
            }
            
            .vis-group-area {
                background-color: #ffffff !important;
                border-bottom: none;
            }
            
            .vis-group-task {
                background-color: #ffffff;
            }
            
            .gantt-area-group .area-title {
                display: inline-block;
                padding: 12px 0;
            }

            /* Group Row Content */
            .gantt-group-row {
                display: flex;
                align-items: center;
                height: var(--gantt-row-height);
                font-size: 0.95rem;
                color: #334155;
            }
            
            .vis-group-task-content {
                background-color: transparent;
            }

            .gantt-cell {
                padding: 15px 15px;
                height: var(--gantt-row-height);
                display: flex;
                align-items: center;
                justify-content: center;
                border-right: 1px solid #e2e8f0;
                overflow: hidden;
                white-space: nowrap;
                text-overflow: ellipsis;
                font-size: 0.95rem;
                color: #334155;
                border-bottom: 1px solid #e2e8f0;
                box-sizing: border-box;
            }
            
            .gantt-cell.task-name { font-weight: 600; color: #1e293b; justify-content: flex-start; text-align: left; }
            .gantt-cell.date { justify-content: center; color: #64748b; font-size: 0.8rem; }
            .gantt-cell.status { justify-content: center; }

            /* Remove right border on the last cell if needed, but we keep it matching the image */
            .gantt-cell.col-type { border-right: 1px solid #e2e8f0; }
            
            /* Add some padding to tasks to indent them */
            .vis-group-task-content .gantt-cell.task-name {
                padding-left: 20px !important;
                font-weight: 600;
                color: #1e293b;
            }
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

            /* Adjust vis-item layout */
            .vis-item {
                border-radius: 4px;
                border: none;
                font-size: 13px;
                font-weight: 500;
                box-shadow: 0 1px 2px rgba(0,0,0,0.1);
                height: 38px !important;
                min-height: 38px !important;
                margin-top: 3px; /* Centrado vertical ajustado */
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .vis-item .vis-item-overflow {
                overflow: hidden;
            }

            .vis-item-content {
                padding: 0 8px;
                display: flex;
                align-items: center;
                height: 100%;
                line-height: normal !important;
                width: 100%;
                justify-content: flex-start; /* Alinear texto a la izquierda en la barrita */
            }
            
            .task-inner-text {
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                color: white; /* Texto en blanco para que resalte en las barritas de colores */
            }

            /* Utilidad: tamaño de celda/row de la línea de tiempo */
            .gantt-cell-size {
                width: var(--gantt-col-width);
                min-height: var(--gantt-row-height);
                display: flex;
                align-items: center;
                box-sizing: border-box;
            }

            /* Professional Colors */
            .vis-item.vis-range {
                background-color: #3b82f6; /* Default Blue */
            }
            
            .vis-item.task-pending { background: var(--azul); }
            .vis-item.task-inprogress { background: var(--amarillo); }
            .vis-item.task-completed { background: var(--verde); }
            .vis-item.task-delayed { background: var(--rojo); }
            .vis-item.task-closed { background: var(--azul-marino); }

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
                background-color: #BC8A55;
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
                gap: 6px;
                padding: 10px;
                background: rgba(255,255,255,0.95);
                border: 1px solid #e2e8f0;
                border-radius: 10px;
                box-shadow: 0 6px 20px rgba(0,0,0,0.06);
                color: #475569;
                font-size: 0.85rem;
                z-index: 20;
                cursor: move;
                user-select: none;
            }
            .legend-item {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                cursor: pointer;
                user-select: none;
                padding: 4px 6px;
                border-radius: 6px;
                transition: background-color .2s ease;
                background: transparent;
                border: none;
            }
            .legend-item:hover { background-color: #f1f5f9; }
            .legend-swatch {
                width: 16px;
                height: 16px;
                border-radius: 4px;
            }
            .legend-swatch.status-pending { background: var(--azul); }
            .legend-swatch.status-inprogress { background: var(--amarillo); }
            .legend-swatch.status-completed { background: var(--verde); }
            .legend-swatch.status-delayed { background: var(--rojo); }
            .legend-swatch.status-closed { background: var(--azul-marino); }
            .header-section .controls { flex-wrap: wrap; gap: 10px; }

            @media (max-width: 900px) {
                .gantt-legend {
                    position: static;
                    flex-direction: row;
                    gap: 12px;
                    padding: 10px 0 0 0;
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
            .vis-tooltip.tooltip-pending { box-shadow: 0 8px 30px rgba(14,165,233,0.25); border-color: rgba(14,165,233,0.35); }
            .vis-tooltip.tooltip-inprogress { box-shadow: 0 8px 30px rgba(245,158,11,0.25); border-color: rgba(245,158,11,0.35); }
            .vis-tooltip.tooltip-completed { box-shadow: 0 8px 30px rgba(22,163,74,0.25); border-color: rgba(22,163,74,0.35); }
            .vis-tooltip.tooltip-delayed { box-shadow: 0 8px 30px rgba(220,38,38,0.25); border-color: rgba(220,38,38,0.35); }
            .vis-tooltip.tooltip-closed { box-shadow: 0 8px 30px rgba(15,23,42,0.25); border-color: rgba(15,23,42,0.35); }
            .vis-tooltip.tooltip-pending { --accent: rgba(14,165,233,0.35); }
            .vis-tooltip.tooltip-inprogress { --accent: rgba(245,158,11,0.35); }
            .vis-tooltip.tooltip-completed { --accent: rgba(22,163,74,0.35); }
            .vis-tooltip.tooltip-delayed { --accent: rgba(220,38,38,0.35); }
            .vis-tooltip.tooltip-closed { --accent: rgba(15,23,42,0.35); }
            .vis-tooltip.tooltip-scheduled .tooltip-badge { background: #e0f2fe; color: #0284c7; }
            .vis-tooltip.tooltip-progress .tooltip-badge { background: var(--azul); color: #fff; }
            .vis-tooltip.tooltip-completed .tooltip-badge { background: var(--verde); color: #0b1220; }
            .vis-tooltip.tooltip-delayed .tooltip-badge { background: var(--rojo); color: #fff; }
            .vis-tooltip.tooltip-pending .tooltip-badge { background: var(--azul); color: #fff; }
            .vis-tooltip.tooltip-inprogress .tooltip-badge { background: var(--amarillo); color: #0b1220; }
            .vis-tooltip.tooltip-closed .tooltip-badge { background: var(--azul-marino); color: #fff; }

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

            /* Estilos profesionales para Select2 */
            .select2-container--default .select2-selection--single {
                background-color: #ffffff;
                border: 1px solid #cbd5e1;
                border-radius: 6px;
                height: 37px; /* Un poco más grande */
                display: flex;
                align-items: center;
                transition: border-color 0.2s ease, box-shadow 0.2s ease;
                box-shadow: 0 1px 2px rgba(0,0,0,0.02);
            }
            .select2-container--default .select2-selection--single:hover {
                border-color: #94a3b8;
            }
            .select2-container--default.select2-container--focus .select2-selection--single,
            .select2-container--default.select2-container--open .select2-selection--single {
                border-color: #3b82f6;
                box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
                outline: none;
            }
            .select2-container--default .select2-selection--single .select2-selection__rendered {
                color: #334155;
                font-size: 1.35rem; /* Un poco más grande (de 1.25rem a 1.35rem) */
                font-weight: 500;
                padding-left: 14px;
                padding-right: 36px;
                line-height: normal;
                width: 100%;
            }
            .select2-container--default .select2-selection--single .select2-selection__placeholder {
                color: #64748b;
            }
            .select2-container--default .select2-selection--single .select2-selection__arrow {
                height: 100%; 
                position: absolute;
                top: 0;
                right: 5px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .select2-container--default .select2-selection--single .select2-selection__arrow b {
                border-color: #64748b transparent transparent transparent;
                border-width: 6px 5px 0 5px; 
                margin-top: 0;
                position: relative;
                top: auto;
                left: auto;
            }
            .select2-container--default.select2-container--open .select2-selection--single .select2-selection__arrow b {
                border-color: transparent transparent #64748b transparent;
                border-width: 0 5px 6px 5px; 
            }
            .select2-dropdown {
                border: 1px solid #e2e8f0;
                border-radius: 8px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.08);
                overflow: hidden;
                z-index: 9999;
                padding-top: 4px;
                padding-bottom: 4px;
            }
            .select2-search--dropdown .select2-search__field {
                border: 1px solid #cbd5e1;
                border-radius: 4px;
                padding: 10px 14px;
                font-size: 1.3rem; /* Un poco más grande (de 1.2rem a 1.3rem) */
                outline: none;
                transition: border-color 0.2s;
            }
            .select2-search--dropdown .select2-search__field:focus {
                border-color: #3b82f6;
            }
            .select2-container--default .select2-results__option {
                padding: 12px 16px; 
                font-size: 1.3rem; /* Un poco más grande (de 1.2rem a 1.3rem) */
                color: #334155;
                transition: background-color 0.15s ease;
            }
            .select2-container--default .select2-results__option--highlighted[aria-selected] {
                background-color: #f1f5f9;
                color: #0f172a;
            }
            .select2-container--default .select2-results__option[aria-selected=true] {
                background-color: #e0f2fe;
                color: #0284c7;
                font-weight: 600;
            }
            .select2-container--default .select2-selection--single .select2-selection__clear {
                position: absolute;
                right: 25px;
                top: 50%;
                transform: translateY(-50%);
                color: #94a3b8;
                font-size: 1.6rem;
                font-weight: normal;
                cursor: pointer;
                z-index: 2;
            }
            .select2-container--default .select2-selection--single .select2-selection__clear:hover {
                color: #ef4444;
            }

            /* Unificación de estilos para los botones de control (Manteniendo su tamaño original) */
            .header-section .controls .btn-action, 
            .header-section .controls #filtroMes {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                box-sizing: border-box;
                border-radius: 6px !important;
                transition: all 0.2s ease;
            }
            .header-section .controls .btn-action:hover,
            .header-section .controls #filtroMes:hover {
                border-color: #94a3b8 !important;
                background-color: #f8fafc !important;
            }

            /* Buscador por palabras - Estilos personalizados */
            .gantt-search-form button {
                border: none;
                background: none;
                color: #8b8ba7;
            }
            .gantt-search-form {
                --timing: 0.3s;
                --width-of-input: 200px;
                --height-of-input: 38px;
                --border-height: 2px;
                --input-bg: #fff;
                --border-color: #3b82f6; /* Usando azul del sistema en lugar de #2f2ee9 */
                --border-radius: 6px; /* Modificado de 30px a 6px para consistencia con los otros botones */
                --after-border-radius: 1px;
                position: relative;
                width: var(--width-of-input);
                height: var(--height-of-input);
                display: flex;
                align-items: center;
                padding-inline: 0.8em;
                border-radius: var(--border-radius);
                transition: border-radius 0.5s ease;
                background: var(--input-bg, #fff);
                border: 1px solid #cbd5e1; /* Añadido borde base consistente con otros filtros */
                box-sizing: border-box;
            }
            .gantt-search-input {
                font-size: 0.9rem;
                background-color: transparent;
                width: 100%;
                height: 100%;
                padding-inline: 0.5em;
                padding-block: 0.7em;
                border: none;
                color: #334155;
            }
            .gantt-search-form:before {
                content: "";
                position: absolute;
                background: var(--border-color);
                transform: scaleX(0);
                transform-origin: center;
                width: 100%;
                height: var(--border-height);
                left: 0;
                bottom: 0;
                border-radius: 1px;
                transition: transform var(--timing) ease;
            }
            .gantt-search-form:focus-within {
                border-radius: var(--after-border-radius);
                border-color: transparent; /* Oculta el borde base cuando el animado toma el control */
            }
            .gantt-search-input:focus {
                outline: none;
            }
            .gantt-search-form:focus-within:before {
                transform: scale(1);
            }
            .gantt-search-form .reset {
                border: none;
                background: none;
                opacity: 0;
                visibility: hidden;
                cursor: pointer;
            }
            .gantt-search-input:not(:placeholder-shown) ~ .reset {
                opacity: 1;
                visibility: visible;
            }
            .gantt-search-form svg {
                width: 17px;
                margin-top: 3px;
            }

            .price-range-filter {
                width: min(320px, 100%);
                min-width: 260px;
                padding: 12px 14px;
                border: 1px solid #cbd5e1;
                border-radius: 14px;
                background: #f8fafc;
                display: flex;
                flex-direction: column;
                gap: 10px;
                box-sizing: border-box;
            }
            .price-range-title {
                font-size: 0.95rem;
                font-weight: 700;
                color: #0f172a;
                line-height: 1;
            }
            .price-range-values {
                font-size: 1.15rem;
                font-weight: 800;
                color: #0f172a;
                line-height: 1.2;
            }
            .price-range-slider {
                --range-left: 0%;
                --range-right: 100%;
                position: relative;
                height: 42px;
                display: flex;
                align-items: center;
            }
            .price-range-slider-track {
                position: absolute;
                left: 0;
                right: 0;
                height: 12px;
                border-radius: 999px;
                background: #d1d5db;
            }
            .price-range-slider-fill {
                position: absolute;
                left: var(--range-left);
                width: calc(var(--range-right) - var(--range-left));
                height: 12px;
                border-radius: 999px;
                background: #2b6cb0;
            }
            .price-range-slider input[type="range"] {
                -webkit-appearance: none;
                appearance: none;
                pointer-events: none;
                position: absolute;
                left: 0;
                width: 100%;
                height: 42px;
                margin: 0;
                background: transparent;
            }
            .price-range-slider input[type="range"]::-webkit-slider-runnable-track {
                height: 12px;
                background: transparent;
            }
            .price-range-slider input[type="range"]::-moz-range-track {
                height: 12px;
                background: transparent;
                border: none;
            }
            .price-range-slider input[type="range"]::-webkit-slider-thumb {
                -webkit-appearance: none;
                appearance: none;
                pointer-events: auto;
                width: 24px;
                height: 24px;
                margin-top: -6px;
                border-radius: 50%;
                border: 5px solid #2b6cb0;
                background: #ffffff;
                box-shadow: 0 6px 14px rgba(15, 23, 42, 0.16);
                cursor: pointer;
            }
            .price-range-slider input[type="range"]::-moz-range-thumb {
                pointer-events: auto;
                width: 24px;
                height: 24px;
                border-radius: 50%;
                border: 5px solid #2b6cb0;
                background: #ffffff;
                box-shadow: 0 6px 14px rgba(15, 23, 42, 0.16);
                cursor: pointer;
            }
            .price-range-slider input[type="range"]:disabled::-webkit-slider-thumb {
                border-color: #94a3b8;
                cursor: not-allowed;
            }
            .price-range-slider input[type="range"]:disabled::-moz-range-thumb {
                border-color: #94a3b8;
                cursor: not-allowed;
            }

        </style>
        <script src="https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js"></script>
    </head>

    <section class="contenedor-estadisticas">
        <div class="btn-regresar-container" style="margin-bottom: 20px;">
            <a href="{{ route('tecnologia.index') }}" class="btn-regresar" aria-label="Volver atrás">
                <i class="fa-solid fa-arrow-left"></i> 
            </a>
        </div>
        
        <div class="header-section" style="display: flex; flex-direction: column; align-items: center; margin-bottom: 20px; padding: 0 20px;">
            <h2 class="titulo-estadisticas" style="margin: 0 0 25px 0; text-align: center; width: 100%;">Mantenimiento Preventivo (Tecnología)</h2>
            <div class="controls" style="display:flex; gap:8px; align-items:center; justify-content: flex-end; width: 100%; flex-wrap: wrap;">
                <div style="min-width: 150px;">
                    <select id="filtroArea" class="form-control" style="width: 100%;">
                        <option value="">Área asociada</option>
                    </select>
                </div>
                <div style="min-width: 150px;">
                    <select id="filtroLugar" class="form-control" style="width: 100%;">
                        <option value="">Nombre de lugar</option>
                    </select>
                </div>
                <!-- Buscador por palabras -->
                <form class="gantt-search-form">
                    <button type="button">
                        <svg width="17" height="16" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="search">
                            <path d="M7.667 12.667A5.333 5.333 0 107.667 2a5.333 5.333 0 000 10.667zM14.334 14l-2.9-2.9" stroke="currentColor" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round"></path>
                        </svg>
                    </button>
                    <input class="gantt-search-input" placeholder="Buscar palabra..." required="" type="text">
                    <button class="reset" type="reset">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </form>
                <div class="price-range-filter" id="priceRangeFilter">
                    <div class="price-range-title">Precio</div>
                    <div class="price-range-values" id="priceRangeValues">$0 - $0</div>
                    <div class="price-range-slider" id="priceRangeSlider">
                        <div class="price-range-slider-track"></div>
                        <div class="price-range-slider-fill"></div>
                        <input id="filtroPrecioMin" type="range" min="0" max="0" step="1" value="0" aria-label="Precio mínimo">
                        <input id="filtroPrecioMax" type="range" min="0" max="0" step="1" value="0" aria-label="Precio máximo">
                    </div>
                </div>
                <button class="btn-action" id="btnLimpiarFiltros" title="Limpiar filtros" style="background:none; border:1px solid #cbd5e1; padding: 5px 10px; border-radius: 4px; cursor: pointer; display: none;">
                    <i class="fa-solid fa-filter-circle-xmark"></i>
                </button>
                <button class="btn-action" id="btnPrevMonth" title="Mes anterior" style="background:none; border:1px solid #cbd5e1; padding: 5px 10px; border-radius: 4px; cursor: pointer;">
                    <i class="fa-solid fa-chevron-left"></i>
                </button>
                <input type="month" id="filtroMes" title="Filtrar por mes" style="border:1px solid #cbd5e1; padding:4px 6px; border-radius:4px;">
                <button class="btn-action" id="btnNextMonth" title="Mes siguiente" style="background:none; border:1px solid #cbd5e1; padding: 5px 10px; border-radius: 4px; cursor: pointer;">
                    <i class="fa-solid fa-chevron-right"></i>
                </button>
                <button class="btn-action" id="btnMesActual" title="Mes actual" style="background:none; border:1px solid #cbd5e1; padding: 5px 10px; border-radius: 4px; cursor: pointer;">
                    <i class="fa-solid fa-calendar-day"></i>
                </button>
                <button class="btn-action" id="btnRefresh" title="Actualizar" style="background:none; border:1px solid #cbd5e1; padding: 5px 10px; border-radius: 4px; cursor: pointer;">
                    <i class="fa-solid fa-rotate-right"></i>
                </button>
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
            <div class="gantt-header">
                <div class="gantt-header-cell col-task">Tarea / Actividad</div>
                <div class="gantt-header-cell col-place">Lugar</div>
                <div class="gantt-header-cell col-resp">Responsable</div>
                <div class="gantt-header-cell col-cost">Costo</div>
                <div class="gantt-header-cell col-class">Clasificación</div>
                <div class="gantt-header-cell col-type">Tipo de Actividad</div>
                <div class="gantt-header-cell col-timeline">Linea de Tiempo</div>
            </div>
            <div class="gantt-legend" id="ganttLegend">
                <div class="legend-item" data-status="pending"><span class="legend-swatch status-pending"></span> Pendiente</div>
                <div class="legend-item" data-status="inprogress"><span class="legend-swatch status-inprogress"></span> En Progreso</div>
                <div class="legend-item" data-status="completed"><span class="legend-swatch status-completed"></span> Completado</div>
                <div class="legend-item" data-status="delayed"><span class="legend-swatch status-delayed"></span> Retrasado</div>
                <div class="legend-item" data-status="closed"><span class="legend-swatch status-closed"></span> Cerrado</div>
            </div>
            <div id="visualization" data-url="{{ route('tecnologia.api.gantt.preventivo') }}"></div>
        </div>
    </section>

    @push('scripts')
        @vite(['resources/js/Tecnologia/Preventivo/diagrama_gantt.js'])
    @endpush
</x-layout>
