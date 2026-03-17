import { DataSet, Timeline } from 'vis-timeline/standalone';
import 'vis-timeline/styles/vis-timeline-graph2d.css';
import moment from 'moment';
import 'moment/locale/es';

moment.locale('es');

document.addEventListener('DOMContentLoaded', async function() {
    const container = document.getElementById('visualization');

    if (!container) return;

    async function loadTicketsFromApi() {
        const url = container.getAttribute('data-url');
        if (!url) return null;
        try {
            const resp = await fetch(url, { cache: 'no-store' });
            if (!resp.ok) return null;
            const data = await resp.json();
            return Array.isArray(data) ? data : (data.tickets || data.items || null);
        } catch (e) {
            console.warn('No se pudo cargar datos del API de Gantt:', e);
            return null;
        }
    }

    // Helper para generar HTML de las columnas izquierdas (alineadas al header)
    function createGroupContent(nombre) {
        return `
            <div class="gantt-group-row">
                <div class="gantt-cell col-task task-name" title="${nombre}">${nombre}</div>
                <div class="gantt-cell col-place"></div>
                <div class="gantt-cell col-resp"></div>
                <div class="gantt-cell col-cost"></div>
                <div class="gantt-cell col-class"></div>
                <div class="gantt-cell col-type"></div>
            </div>
        `;
    }

    // 1. Datos de Tickets (API si disponible; si no, mock de respaldo)
    const today = moment().startOf('day');
    const fallbackTickets = [
        { id: 101, folio: 'TKT-2026-001', titulo: 'Revisión Tableros Eléctricos', categoria: 'Instalación Eléctrica', estado: 'En Progreso', responsable: 'Juan Pérez', inicio: today.clone().subtract(2, 'days'), fin: today.clone().subtract(1, 'days'), prioridad: 'Alta' },
        { id: 102, folio: 'TKT-2026-002', titulo: 'Mantenimiento Transformador', categoria: 'Instalación Eléctrica', estado: 'Programado', responsable: 'María Ruiz', inicio: today.clone().add(2, 'days'), fin: today.clone().add(4, 'days'), prioridad: 'Alta' },
        { id: 103, folio: 'TKT-2026-003', titulo: 'Cambio de Filtros HVAC', categoria: 'HVAC (Aire Acondicionado)', estado: 'En Progreso', responsable: 'Ana López', inicio: today.clone().hours(9), fin: today.clone().add(2, 'days').hours(18), prioridad: 'Media' },
        { id: 104, folio: 'TKT-2026-004', titulo: 'Luminarias Nave B', categoria: 'Iluminación', estado: 'Completado', responsable: 'Juan Pérez', inicio: today.clone().subtract(5, 'days'), fin: today.clone().subtract(3, 'days'), prioridad: 'Media' },
    ];
    const apiTickets = await loadTicketsFromApi();
    const tickets = (apiTickets && apiTickets.length ? apiTickets : fallbackTickets).map((t) => {
        // Flexibilidad de nombres de campos
        const start = t.inicio || t.start || t.fecha_inicio || t.fechaInicio;
        const end = t.fin || t.end || t.fecha_fin || t.fechaFin;
        return {
            id: t.id ?? t.ticket_id ?? t.folio ?? Math.random().toString(36).slice(2),
            folio: t.folio ?? '',
            titulo: t.titulo ?? t.nombre ?? t.asunto ?? '',
            categoria: t.categoria ?? t.area ?? 'General',
            estado: t.estado ?? t.status ?? 'Programado',
            responsable: t.responsable ?? t.asignado_a ?? 'Sin asignar',
            inicio: moment(start).isValid() ? moment(start) : today.clone(),
            fin: moment(end).isValid() ? moment(end) : today.clone().add(1, 'days'),
            prioridad: t.prioridad ?? '',
            tipo: t.tipo,
            lugar: t.lugar ?? '',
        };
    });

    // Mapea estado a clases (color + estado) acorde a colores del sistema
    function estadoAClase(estado) {
        const e = (estado || '').toLowerCase();
        if (e.includes('complet')) return { color: 'task-completed', estado: 'status-completed' };
        if (e.includes('retras')) return { color: 'task-delayed', estado: 'status-delayed' };
        if (e.includes('progreso')) return { color: 'task-inprogress', estado: 'status-inprogress' };
        if (e.includes('cerrad')) return { color: 'task-closed', estado: 'status-closed' };
        if (e.includes('pend')) return { color: 'task-pending', estado: 'status-pending' };
        return { color: 'task-pending', estado: 'status-pending' };
    }
    // no-op, labels removidos

    // Construye grupos por categoría con rango min/max
    const categorias = Array.from(new Set(tickets.map(t => t.categoria)));
    const groupMap = new Map();
    const groupsData = categorias.map((cat, idx) => {
        const catTickets = tickets.filter(t => t.categoria === cat);
        const minInicio = moment.min(catTickets.map(t => t.inicio));
        const maxFin = moment.max(catTickets.map(t => t.fin));
        const id = idx + 1;
        groupMap.set(cat, id);
        return { id, content: createGroupContent(cat) };
    });
    const groups = new DataSet(groupsData);

    // 2. Define Items (Tickets -> Items)
    const itemsData = tickets.map((t) => {
        const { color, estado } = estadoAClase(t.estado);
        const cls = `${color} ${estado}`;
        const content = '';
        const inicioStr = moment(t.inicio).format('DD/MM/YYYY');
        const finStr = moment(t.fin).format('DD/MM/YYYY');
        const statusText = t.estado;
        const titleHtml = `
            <div class="tooltip-title">
                <span>${t.titulo}</span>
                <span class="tooltip-badge">${statusText}</span>
            </div>
            <div class="tooltip-row"><strong>Folio:</strong> ${t.folio}</div>
            <div class="tooltip-row"><strong>Inicio:</strong> ${inicioStr}</div>
            <div class="tooltip-row"><strong>Fin:</strong> ${finStr}</div>
            <div class="tooltip-row"><strong>Responsable:</strong> ${t.responsable}</div>
            <div class="tooltip-row"><strong>Prioridad:</strong> <span class="tooltip-chip">${t.prioridad}</span></div>
        `;
        return {
            id: t.id,
            group: groupMap.get(t.categoria),
            content,
            start: t.inicio,
            end: t.fin,
            className: cls,
            type: t.tipo === 'point' ? 'point' : 'range',
            title: titleHtml
        };
    });
    const items = new DataSet(itemsData);

    // 3. Configuration Options
    const options = {
        locale: 'es',
        stack: false,
        start: today.clone().subtract(7, 'days'),
        end: today.clone().add(14, 'days'),
        editable: {
            add: true,
            updateTime: true,
            updateGroup: true,
            remove: true
        },
        orientation: 'top',
        tooltip: {
            followMouse: true,
            overflowMethod: 'cap'
        },
        zoomKey: 'ctrlKey',
        maxHeight: '600px',
        verticalScroll: true,
        showCurrentTime: true,
        margin: { item: 10 },
        groupHeightMode: 'fixed',
        groupHeight: 28,
        
        // Key setting for the "Table" look: ensure groups don't have default styles interfering
        groupTemplate: function(group) {
            return group.content;
        },
        
        format: {
            minorLabels: {
                minute: 'h:mma',
                hour: 'ha',
                weekday: 'ddd D',
                day: 'D',
                week: 'w',
                month: 'MMM',
                year: 'YYYY'
            },
            majorLabels: {
                minute: 'dd D MMMM',
                hour: 'ddd D MMMM',
                weekday: 'MMMM YYYY',
                day: 'MMMM YYYY',
                week: 'MMMM YYYY',
                month: 'YYYY',
                year: ''
            }
        }
    };

    // 4. Create Timeline
    const timeline = new Timeline(container, items, groups, options);

    function updateColumnCount() {
        const header = document.querySelector('.gantt-header');
        const count = header ? header.querySelectorAll('.gantt-header-cell:not(.col-timeline)').length : 0;
        const outer = document.querySelector('.gantt-container');
        if (outer && count > 0) {
            outer.style.setProperty('--gantt-col-count', String(count));
        }
    }
    updateColumnCount();
    const headerEl = document.querySelector('.gantt-header');
    if (headerEl) {
        const mo = new MutationObserver(() => updateColumnCount());
        mo.observe(headerEl, { childList: true, subtree: false });
    }

    // Reveal animation once timeline is ready
    let revealed = false;
    const outer = document.querySelector('.gantt-container');
    const reveal = () => {
        if (revealed) return;
        outer?.classList.add('is-ready');
        revealed = true;
    };
    timeline.on('changed', reveal);
    setTimeout(reveal, 300);

    // 5. Controls Logic
    document.getElementById('btnZoomIn')?.addEventListener('click', function() {
        timeline.zoomIn(0.2);
    });
    document.getElementById('btnZoomOut')?.addEventListener('click', function() {
        timeline.zoomOut(0.2);
    });

    timeline.on('select', function (properties) {
        console.log('Selected items: ' + properties.items);
    });

    // Export (PNG/JPG/PDF)
    const exportToggle = document.getElementById('btnExportToggle');
    const exportMenu = document.getElementById('exportMenu');
    const ganttContainer = document.querySelector('.gantt-container');

    function closeExportMenu() {
        exportMenu?.classList.remove('active');
        exportMenu?.setAttribute('aria-hidden', 'true');
    }
    function openExportMenu() {
        exportMenu?.classList.add('active');
        exportMenu?.setAttribute('aria-hidden', 'false');
    }
    exportToggle?.addEventListener('click', () => {
        if (!exportMenu) return;
        const isActive = exportMenu.classList.contains('active');
        if (isActive) closeExportMenu(); else openExportMenu();
    });
    document.addEventListener('click', (e) => {
        if (!exportMenu || !exportToggle) return;
        if (exportMenu.classList.contains('active')) {
            const target = e.target;
            if (target instanceof Element && !exportMenu.contains(target) && !exportToggle.contains(target)) {
                closeExportMenu();
            }
        }
    });

    async function captureCanvas(type = 'png') {
        const node = ganttContainer || container;
        const html2canvas = window.html2canvas;
        if (!html2canvas || !node) return null;
        const canvas = await html2canvas(node, {
            backgroundColor: '#ffffff',
            scale: 2,
            useCORS: true
        });
        const mime = type === 'jpg' ? 'image/jpeg' : 'image/png';
        return canvas.toDataURL(mime, 0.92);
    }
    async function exportPNG() {
        const dataUrl = await captureCanvas('png');
        if (!dataUrl) return;
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = 'cronograma_mantenimiento.png';
        document.body.appendChild(a);
        a.click();
        a.remove();
    }
    async function exportJPG() {
        const dataUrl = await captureCanvas('jpg');
        if (!dataUrl) return;
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = 'cronograma_mantenimiento.jpg';
        document.body.appendChild(a);
        a.click();
        a.remove();
    }
    async function exportPDF() {
        const dataUrl = await captureCanvas('png');
        if (!dataUrl) return;
        const { jsPDF } = window.jspdf || {};
        if (!jsPDF) return;
        const pdf = new jsPDF('l', 'pt', 'a4');
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const img = new Image();
        img.src = dataUrl;
        await new Promise((res) => { img.onload = res; });
        const ratio = Math.min(pageWidth / img.width, pageHeight / img.height);
        const w = img.width * ratio;
        const h = img.height * ratio;
        const x = (pageWidth - w) / 2;
        const y = (pageHeight - h) / 2;
        pdf.addImage(img, 'PNG', x, y, w, h);
        pdf.save('cronograma_mantenimiento.pdf');
    }

    async function exportExcel() {
        if (!window.ExcelJS) {
            console.error('ExcelJS not loaded');
            alert('Error: La librería ExcelJS no se ha cargado correctamente.');
            return;
        }
        const workbook = new window.ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Cronograma');

        // Columnas
        worksheet.columns = [
            { header: 'Folio', key: 'folio', width: 15 },
            { header: 'Tarea / Actividad', key: 'titulo', width: 30 },
            { header: 'Categoría', key: 'categoria', width: 25 },
            { header: 'Inicio', key: 'inicio', width: 20 },
            { header: 'Fin', key: 'fin', width: 20 },
            { header: 'Estado', key: 'estado', width: 15 },
            { header: 'Responsable', key: 'responsable', width: 20 },
            { header: 'Prioridad', key: 'prioridad', width: 15 },
        ];

        // Estilos de cabecera
        worksheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
        worksheet.getRow(1).fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FF334155' } // Slate-700 similar to diagram header
        };

        // Datos
        tickets.forEach(ticket => {
            const row = worksheet.addRow({
                folio: ticket.folio,
                titulo: ticket.titulo,
                categoria: ticket.categoria,
                inicio: moment(ticket.inicio).format('DD/MM/YYYY HH:mm'),
                fin: moment(ticket.fin).format('DD/MM/YYYY HH:mm'),
                estado: ticket.estado,
                responsable: ticket.responsable,
                prioridad: ticket.prioridad
            });

            // Estilos de celda Estado (match CSS colors)
            const estadoCell = row.getCell('estado');
            let argbBg = 'FFFFFFFF';
            let argbFg = 'FF0B1220';
            
            const e = (ticket.estado || '').toLowerCase();
            if (e.includes('complet')) { // completed (verde lima)
                argbBg = 'FF84CC16'; argbFg = 'FF0B1220';
            } else if (e.includes('retras')) { // delayed (rojo)
                argbBg = 'FFDC2626'; argbFg = 'FFFFFFFF';
            } else if (e.includes('progreso')) { // in progress (ámbar)
                argbBg = 'FFF59E0B'; argbFg = 'FF0B1220';
            } else if (e.includes('cerrad')) { // closed (azul marino oscuro)
                argbBg = 'FF0F172A'; argbFg = 'FFFFFFFF';
            } else if (e.includes('pend')) { // pending (celeste)
                argbBg = 'FF0EA5E9'; argbFg = 'FFFFFFFF';
            } else { // fallback
                argbBg = 'FF0EA5E9'; argbFg = 'FFFFFFFF';
            }

            estadoCell.fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: argbBg }
            };
            estadoCell.font = {
                color: { argb: argbFg },
                bold: true
            };
            estadoCell.alignment = { horizontal: 'center' };
        });

        // Descargar
        const buffer = await workbook.xlsx.writeBuffer();
        const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'cronograma_mantenimiento.xlsx';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }

    exportMenu?.addEventListener('click', async (e) => {
        const target = e.target;
        const el = target instanceof Element ? target.closest('.export-item') : null;
        if (!el) return;
        const type = el.getAttribute('data-type');
        closeExportMenu();
        if (type === 'png') await exportPNG();
        else if (type === 'jpg') await exportJPG();
        else if (type === 'pdf') await exportPDF();
        else if (type === 'excel') await exportExcel();
    });

    // Highlight by color (legend and item hover)
    const colorClasses = ['task-pending','task-inprogress','task-completed','task-delayed','task-closed'];
    function highlightByColor(colorClass) {
        const itemsEls = container.querySelectorAll('.vis-item');
        itemsEls.forEach((el) => {
            if (el.classList.contains(colorClass)) {
                el.classList.add('highlight');
                el.classList.remove('dim');
            } else {
                el.classList.add('dim');
                el.classList.remove('highlight');
            }
        });
    }
    function clearHighlights() {
        const itemsEls = container.querySelectorAll('.vis-item');
        itemsEls.forEach((el) => {
            el.classList.remove('dim');
            el.classList.remove('highlight');
        });
    }
    const legend = document.getElementById('ganttLegend');
    legend?.addEventListener('mouseenter', (e) => {
        const target = e.target;
        const item = target instanceof Element ? target.closest('.legend-item') : null;
        if (!item) return;
        const status = item.getAttribute('data-status');
        if (status) {
            const cls = `status-${status}`;
            const itemsEls = container.querySelectorAll('.vis-item');
            itemsEls.forEach((el) => {
                if (el.classList.contains(cls)) {
                    el.classList.add('highlight');
                    el.classList.remove('dim');
                } else {
                    el.classList.add('dim');
                    el.classList.remove('highlight');
                }
            });
        }
    }, true);
    legend?.addEventListener('mouseleave', () => clearHighlights(), true);

    container.addEventListener('mouseover', (e) => {
        const target = e.target;
        const itemEl = target instanceof Element ? target.closest('.vis-item') : null;
        if (!itemEl) return;
        const colorClass = colorClasses.find((c) => itemEl.classList.contains(c));
        if (colorClass) highlightByColor(colorClass);
        const tooltip = document.querySelector('.vis-tooltip');
        if (tooltip) {
            tooltip.classList.remove('tooltip-scheduled','tooltip-progress','tooltip-completed','tooltip-delayed','tooltip-pending','tooltip-inprogress','tooltip-closed');
            tooltip.classList.add('tooltip-light');
            if (itemEl.classList.contains('status-pending')) tooltip.classList.add('tooltip-pending');
            else if (itemEl.classList.contains('status-inprogress')) tooltip.classList.add('tooltip-inprogress');
            else if (itemEl.classList.contains('status-completed')) tooltip.classList.add('tooltip-completed');
            else if (itemEl.classList.contains('status-delayed')) tooltip.classList.add('tooltip-delayed');
            else if (itemEl.classList.contains('status-closed')) tooltip.classList.add('tooltip-closed');
        }
    });
    container.addEventListener('mouseout', (e) => {
        const related = e.relatedTarget;
        if (related instanceof Element && container.contains(related)) return;
        clearHighlights();
    });
});
