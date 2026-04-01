import { DataSet, Timeline } from "vis-timeline/standalone";
import "vis-timeline/styles/vis-timeline-graph2d.css";
import moment from "moment";
import "moment/locale/es";

moment.locale("es");

document.addEventListener("DOMContentLoaded", async function () {
  const container = document.getElementById("visualization");

  if (!container) return;

  async function loadTicketsFromApi(url) {
    if (!url) return null;
    try {
      const resp = await fetch(url, { cache: "no-store" });
      if (!resp.ok) return null;
      const data = await resp.json();
      return Array.isArray(data) ? data : data.tickets || data.items || null;
    } catch (e) {
      console.warn("No se pudo cargar datos del API de Gantt:", e);
      return null;
    }
  }

  const inputMes = document.getElementById("filtroMes");
  const btnPrev = document.getElementById("btnPrevMonth");
  const btnNext = document.getElementById("btnNextMonth");
  const btnMesActual = document.getElementById("btnMesActual");
  const baseUrl = container.getAttribute("data-url");
  const today = moment().startOf("day");
  const toYM = (m) => m.format("YYYY-MM");
  const parseYM = (ym) => moment(ym + "-01", "YYYY-MM-DD");
  if (inputMes && !inputMes.value) {
    inputMes.value = toYM(today);
  }
  let selectedYM = inputMes && inputMes.value ? inputMes.value : toYM(today);
  let currentUrl = baseUrl ? `${baseUrl}?mes=${selectedYM}` : null;

  // Variables para filtros de area y lugar
  let selectedAreaName = "";
  let selectedLugarName = "";
  let selectedPrecioMin = null;
  let selectedPrecioMax = null;
  let absolutePrecioMin = 0;
  let absolutePrecioMax = 0;
  const btnLimpiarFiltros = document.getElementById("btnLimpiarFiltros");
  const inputPrecioMin = document.getElementById("filtroPrecioMin");
  const inputPrecioMax = document.getElementById("filtroPrecioMax");
  const priceRangeSlider = document.getElementById("priceRangeSlider");
  const priceRangeValues = document.getElementById("priceRangeValues");
  const currencyFormatter = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  });

  function parsePrice(value) {
    if (value == null || value === "") return null;
    const normalized = Number.parseFloat(String(value).replace(/[^0-9.-]/g, ""));
    return Number.isFinite(normalized) ? normalized : null;
  }

  function formatPrice(value) {
    return currencyFormatter.format(value || 0);
  }

  function setPriceSliderBounds(ticketList) {
    const prices = ticketList
      .map((ticket) => parsePrice(ticket.costo))
      .filter((price) => price != null);

    if (prices.length === 0) {
      absolutePrecioMin = 0;
      absolutePrecioMax = 0;
      selectedPrecioMin = null;
      selectedPrecioMax = null;

      if (inputPrecioMin) {
        inputPrecioMin.min = "0";
        inputPrecioMin.max = "0";
        inputPrecioMin.value = "0";
        inputPrecioMin.disabled = true;
      }

      if (inputPrecioMax) {
        inputPrecioMax.min = "0";
        inputPrecioMax.max = "0";
        inputPrecioMax.value = "0";
        inputPrecioMax.disabled = true;
      }

      renderPriceRange();
      return;
    }

    absolutePrecioMin = Math.floor(Math.min(...prices));
    absolutePrecioMax = Math.ceil(Math.max(...prices));

    if (selectedPrecioMin != null) {
      selectedPrecioMin = Math.min(
        Math.max(selectedPrecioMin, absolutePrecioMin),
        absolutePrecioMax
      );
    }

    if (selectedPrecioMax != null) {
      selectedPrecioMax = Math.max(
        Math.min(selectedPrecioMax, absolutePrecioMax),
        absolutePrecioMin
      );
    }

    const currentMin = selectedPrecioMin ?? absolutePrecioMin;
    const currentMax = selectedPrecioMax ?? absolutePrecioMax;

    if (inputPrecioMin) {
      inputPrecioMin.min = String(absolutePrecioMin);
      inputPrecioMin.max = String(absolutePrecioMax);
      inputPrecioMin.value = String(Math.min(currentMin, currentMax));
      inputPrecioMin.disabled = false;
    }

    if (inputPrecioMax) {
      inputPrecioMax.min = String(absolutePrecioMin);
      inputPrecioMax.max = String(absolutePrecioMax);
      inputPrecioMax.value = String(Math.max(currentMin, currentMax));
      inputPrecioMax.disabled = false;
    }

    renderPriceRange();
  }

  function renderPriceRange() {
    const currentMin = selectedPrecioMin ?? absolutePrecioMin;
    const currentMax = selectedPrecioMax ?? absolutePrecioMax;

    if (priceRangeValues) {
      priceRangeValues.textContent = `${formatPrice(currentMin)} - ${formatPrice(
        currentMax
      )}`;
    }

    if (inputPrecioMin) {
      inputPrecioMin.value = String(currentMin);
    }

    if (inputPrecioMax) {
      inputPrecioMax.value = String(currentMax);
    }

    if (priceRangeSlider) {
      const denominator = Math.max(absolutePrecioMax - absolutePrecioMin, 1);
      const left = ((currentMin - absolutePrecioMin) / denominator) * 100;
      const right = ((currentMax - absolutePrecioMin) / denominator) * 100;

      priceRangeSlider.style.setProperty("--range-left", `${left}%`);
      priceRangeSlider.style.setProperty("--range-right", `${right}%`);
    }

    if (inputPrecioMin && inputPrecioMax) {
      inputPrecioMin.style.zIndex = currentMin >= currentMax ? "4" : "3";
      inputPrecioMax.style.zIndex = currentMin >= currentMax ? "3" : "4";
    }
  }

  function syncPriceFilterFromInputs(changedInput) {
    if (!inputPrecioMin || !inputPrecioMax) return;

    let nextMin = Number.parseFloat(inputPrecioMin.value);
    let nextMax = Number.parseFloat(inputPrecioMax.value);

    if (!Number.isFinite(nextMin)) nextMin = absolutePrecioMin;
    if (!Number.isFinite(nextMax)) nextMax = absolutePrecioMax;

    if (changedInput === "min" && nextMin > nextMax) {
      nextMax = nextMin;
    }

    if (changedInput === "max" && nextMax < nextMin) {
      nextMin = nextMax;
    }

    nextMin = Math.max(absolutePrecioMin, Math.min(nextMin, absolutePrecioMax));
    nextMax = Math.max(absolutePrecioMin, Math.min(nextMax, absolutePrecioMax));

    selectedPrecioMin = nextMin <= absolutePrecioMin ? null : nextMin;
    selectedPrecioMax = nextMax >= absolutePrecioMax ? null : nextMax;

    renderPriceRange();
    toggleBtnLimpiarFiltros();
    refreshLocalFilter();
  }

  function toggleBtnLimpiarFiltros() {
    if (btnLimpiarFiltros) {
      if (
        selectedAreaName ||
        selectedLugarName ||
        searchTerm ||
        selectedPrecioMin != null ||
        selectedPrecioMax != null
      ) {
        btnLimpiarFiltros.style.display = "inline-block";
      } else {
        btnLimpiarFiltros.style.display = "none";
      }
    }
  }

  if (btnLimpiarFiltros) {
    btnLimpiarFiltros.addEventListener("click", () => {
      if (window.$) {
        window.$("#filtroArea").val(null).trigger("change");
        window.$("#filtroLugar").val(null).trigger("change");
      }
      selectedAreaName = "";
      selectedLugarName = "";
      selectedPrecioMin = null;
      selectedPrecioMax = null;
      searchTerm = "";
      const searchInput = document.querySelector(".gantt-search-input");
      if (searchInput) searchInput.value = "";
      renderPriceRange();
      toggleBtnLimpiarFiltros();
      refreshLocalFilter();
    });
  }

  // Buscador por palabras
  const searchForm = document.querySelector(".gantt-search-form");
  const searchInput = document.querySelector(".gantt-search-input");
  
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchTerm = e.target.value.trim();
      toggleBtnLimpiarFiltros();
      refreshLocalFilter();
    });
  }
  
  if (searchForm) {
    searchForm.addEventListener("reset", () => {
      setTimeout(() => {
        searchTerm = "";
        toggleBtnLimpiarFiltros();
        refreshLocalFilter();
      }, 10);
    });
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
    });
  }

  if (inputPrecioMin) {
    inputPrecioMin.addEventListener("input", () => {
      syncPriceFilterFromInputs("min");
    });
  }

  if (inputPrecioMax) {
    inputPrecioMax.addEventListener("input", () => {
      syncPriceFilterFromInputs("max");
    });
  }

  // Inicializar Select2 para Área y Lugar
  if (window.$ && window.$("#filtroArea").length) {
    window
      .$("#filtroArea")
      .select2({
        placeholder: "Selecciona un área",
        allowClear: true,
        ajax: {
          url: "/api/buscar-areas",
          dataType: "json",
          delay: 250,
          data: function (params) {
            return { search: params.term };
          },
          processResults: function (data) {
            return {
              results: data.map(function (item) {
                return { id: item.id, text: item.text };
              }),
            };
          },
          cache: true,
        },
      })
      .on("change", function () {
        const data = window.$(this).select2("data");
        selectedAreaName = data.length && data[0].id ? data[0].text : "";

        // Limpiar lugar si se cambia de área
        window.$("#filtroLugar").val(null).trigger("change");
        toggleBtnLimpiarFiltros();
        refreshLocalFilter();
      });
  }

  if (window.$ && window.$("#filtroLugar").length) {
    window
      .$("#filtroLugar")
      .select2({
        placeholder: "Selecciona un lugar",
        allowClear: true,
        ajax: {
          url: "/api/buscar-lugares",
          dataType: "json",
          delay: 250,
          data: function (params) {
            const areaId = window.$("#filtroArea").val();
            return {
              search: params.term,
              area_id: areaId,
            };
          },
          processResults: function (data) {
            return {
              results: data.map(function (item) {
                // Extract just the place name from "Area - Lugar" format if needed
                let text = item.text;
                const separatorIndex = text.indexOf(" - ");
                if (separatorIndex !== -1) {
                  text = text.substring(separatorIndex + 3);
                }
                return { id: item.id, text: text };
              }),
            };
          },
          cache: true,
        },
      })
      .on("change", function () {
        const data = window.$(this).select2("data");
        selectedLugarName = data.length && data[0].id ? data[0].text : "";
        toggleBtnLimpiarFiltros();
        refreshLocalFilter();
      });
  }

  // Almacenar todos los tickets para filtrar localmente
  let allTickets = [];
  let searchTerm = "";

  function highlightText(text, term) {
    if (!term) return text;
    const safeText = String(text).replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const terms = term.trim().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return safeText;
    
    // Crear un regex que coincida con cualquiera de las palabras
    const escapedTerms = terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escapedTerms.join('|')})`, 'gi');
    
    return safeText.replace(regex, '<mark style="background-color: #fef08a; padding: 0 2px; border-radius: 2px; color: #1e293b; font-weight: bold;">$1</mark>');
  }

  function createGroupRow(t) {
    const tn = t.titulo || "Tarea";
    const lugar = t.lugar || "";
    const resp = t.responsable || "";
    const costo =
      t.costo != null
        ? new Intl.NumberFormat("es-MX", {
            style: "currency",
            currency: "MXN",
          }).format(t.costo)
        : "";
    const clasif = t.clasificacion || t.categoria || "";
    const tipoActOrig = t.tipoActividad || "Preventivo";
    const tipoAct =
      tipoActOrig.charAt(0).toUpperCase() + tipoActOrig.slice(1).toLowerCase();

    const highlightedTn = highlightText(tn, searchTerm);
    const highlightedLugar = highlightText(lugar, searchTerm);
    const highlightedResp = highlightText(resp, searchTerm);
    const highlightedClasif = highlightText(clasif, searchTerm);
    const highlightedTipoAct = highlightText(tipoAct, searchTerm);

    return `
      <div class="gantt-group-row vis-group-task-content">
        <div class="gantt-cell col-task task-name" title="${tn}">${highlightedTn}</div>
        <div class="gantt-cell col-place" title="${lugar}">${highlightedLugar}</div>
        <div class="gantt-cell col-resp" title="${resp}">${highlightedResp}</div>
        <div class="gantt-cell col-cost" title="${costo}">${costo}</div>
        <div class="gantt-cell col-class" title="${clasif}">${highlightedClasif}</div>
        <div class="gantt-cell col-type" title="${tipoAct}">${highlightedTipoAct}</div>
      </div>
    `;
  }

  // 1. Datos de Tickets (API si disponible; si no, mock de respaldo)
  const fallbackTickets = [
    {
      id: 101,
      folio: "TKT-2026-001",
      titulo: "Revisión Tableros Eléctricos",
      categoria: "Instalación Eléctrica",
      estado: "En Progreso",
      responsable: "Juan Pérez",
      inicio: today.clone().subtract(2, "days"),
      fin: today.clone().subtract(1, "days"),
      prioridad: "Alta",
    },
    {
      id: 102,
      folio: "TKT-2026-002",
      titulo: "Mantenimiento Transformador",
      categoria: "Instalación Eléctrica",
      estado: "Programado",
      responsable: "María Ruiz",
      inicio: today.clone().add(2, "days"),
      fin: today.clone().add(4, "days"),
      prioridad: "Alta",
    },
    {
      id: 103,
      folio: "TKT-2026-003",
      titulo: "Cambio de Filtros HVAC",
      categoria: "HVAC (Aire Acondicionado)",
      estado: "En Progreso",
      responsable: "Ana López",
      inicio: today.clone().hours(9),
      fin: today.clone().add(2, "days").hours(18),
      prioridad: "Media",
    },
    {
      id: 104,
      folio: "TKT-2026-004",
      titulo: "Luminarias Nave B",
      categoria: "Iluminación",
      estado: "Completado",
      responsable: "Juan Pérez",
      inicio: today.clone().subtract(5, "days"),
      fin: today.clone().subtract(3, "days"),
      prioridad: "Media",
    },
  ];
  const apiTickets = await loadTicketsFromApi(currentUrl);
  allTickets = (apiTickets && apiTickets.length ? apiTickets : []).map((t) => {
    // Flexibilidad de nombres de campos
    const start = t.inicio || t.start || t.fecha_inicio || t.fechaInicio;
    const end = t.fin || t.end || t.fecha_fin || t.fechaFin;
    return {
      id: t.id ?? t.ticket_id ?? t.folio ?? Math.random().toString(36).slice(2),
      folio: t.folio ?? "",
      titulo: t.titulo ?? t.nombre ?? t.asunto ?? "",
      categoria: t.categoria ?? t.area ?? "General",
      estado: t.estado ?? t.status ?? "Programado",
      responsable: t.responsable ?? t.asignado_a ?? "Sin asignar",
      inicio: moment(start).isValid() ? moment(start) : today.clone(),
      fin: moment(end).isValid() ? moment(end) : today.clone().add(1, "days"),
      prioridad: t.prioridad ?? "",
      tipo: t.tipo,
      lugar: t.lugar ?? "",
      clasificacion: t.clasificacion ?? t.etiqueta ?? "",
      tipoActividad: t.tipoActividad ?? "Preventivo",
      costo: t.costo ?? null,
    };
  });
  setPriceSliderBounds(allTickets);
  let tickets = filterTickets(allTickets);

  function filterTickets(ticketList) {
    return ticketList.filter((t) => {
      let matchArea = true;
      let matchLugar = true;
      let matchSearch = true;
      let matchPrecioMin = true;
      let matchPrecioMax = true;
      const costoTicket = parsePrice(t.costo);

      if (selectedAreaName) {
        matchArea = t.categoria === selectedAreaName;
      }
      if (selectedLugarName) {
        matchLugar = t.lugar === selectedLugarName;
      }
      if (searchTerm) {
        const terms = searchTerm.toLowerCase().split(/\s+/).filter(Boolean);
        const searchIn = [
          t.titulo,
          t.lugar,
          t.responsable,
          t.clasificacion || t.categoria,
          t.tipoActividad || "Preventivo"
        ].map(s => (s || "").toLowerCase()).join(" ");
        matchSearch = terms.every(term => searchIn.includes(term));
      }
      if (selectedPrecioMin != null) {
        matchPrecioMin = costoTicket != null && costoTicket >= selectedPrecioMin;
      }
      if (selectedPrecioMax != null) {
        matchPrecioMax = costoTicket != null && costoTicket <= selectedPrecioMax;
      }

      return matchArea && matchLugar && matchSearch && matchPrecioMin && matchPrecioMax;
    });
  }

  function updateDatasets(newTickets) {
    const groupsDataN = buildGroupsData(newTickets);
    groups.update(groupsDataN);
    const newGroupIds = groupsDataN.map((g) => g.id);
    const groupsToRemove = groups
      .getIds()
      .filter((id) => !newGroupIds.includes(id));
    if (groupsToRemove.length > 0) {
      groups.remove(groupsToRemove);
    }

    const itemsDataN = newTickets.map((t) => {
      const { color, estado } = estadoAClase(t.estado);
      const cls = `${color} ${estado}`;
      const content = "";
      const inicioStr = moment(t.inicio).format("DD/MM/YYYY");
      const finStr = moment(t.fin).format("DD/MM/YYYY");
      const statusText = t.estado;
      const tipoActOrig = t.tipoActividad || "Preventivo";
      const tipoAct =
        tipoActOrig.charAt(0).toUpperCase() +
        tipoActOrig.slice(1).toLowerCase();
      const costoFormatted =
        t.costo != null
          ? new Intl.NumberFormat("es-MX", {
              style: "currency",
              currency: "MXN",
            }).format(t.costo)
          : "N/A";
      const titleHtml = `
          <div class="tooltip-title">
              <span>${t.titulo}</span>
              <span class="tooltip-badge">${statusText}</span>
          </div>
          <div class="tooltip-row"><strong>Folio:</strong> ${t.folio}</div>
          <div class="tooltip-row"><strong>Lugar:</strong> ${t.lugar || "Sin lugar"}</div>
          <div class="tooltip-row"><strong>Tipo de Actividad:</strong> ${tipoAct}</div>
          <div class="tooltip-row"><strong>Costo:</strong> ${costoFormatted}</div>
          <div class="tooltip-row"><strong>Inicio:</strong> ${inicioStr}</div>
          <div class="tooltip-row"><strong>Fin:</strong> ${finStr}</div>
          <div class="tooltip-row"><strong>Responsable:</strong> ${t.responsable}</div>
          <div class="tooltip-row"><strong>Prioridad:</strong> <span class="tooltip-chip">${t.prioridad}</span></div>
      `;
      return {
        id: t.id,
        group: t.id,
        content: "",
        start: t.inicio,
        end: t.fin,
        className: cls,
        type: t.tipo === "point" ? "point" : "range",
        title: titleHtml,
      };
    });

    items.update(itemsDataN);
    const newItemIds = itemsDataN.map((i) => i.id);
    const itemsToRemove = items
      .getIds()
      .filter((id) => !newItemIds.includes(id));
    if (itemsToRemove.length > 0) {
      items.remove(itemsToRemove);
    }

    setEmptyState(newTickets.length === 0);
  }

  function refreshLocalFilter() {
    tickets = filterTickets(allTickets);
    updateDatasets(tickets);
  }

  // Mapea estado a clases (color + estado) acorde a colores del sistema
  function estadoAClase(estado) {
    const e = (estado || "").toLowerCase();
    if (e.includes("retras") || e.includes("vencid") || e.includes("atras"))
      return { color: "task-delayed", estado: "status-delayed" };
    if (e.includes("progreso") || e.includes("proceso") || e.includes("atendi"))
      return { color: "task-inprogress", estado: "status-inprogress" };
    if (e.includes("cerrad"))
      return { color: "task-closed", estado: "status-closed" };
    if (
      e.includes("complet") ||
      e.includes("finaliz") ||
      e.includes("resuelt") ||
      e.includes("terminad") ||
      e.includes("hecho")
    )
      return { color: "task-completed", estado: "status-completed" };
    // programado/nuevo/asignado -> pendiente
    if (
      e.includes("pend") ||
      e.includes("program") ||
      e.includes("nuevo") ||
      e.includes("asign")
    )
      return { color: "task-pending", estado: "status-pending" };
    return { color: "task-pending", estado: "status-pending" };
  }
  // no-op, labels removidos

  function buildGroupsData(tickets) {
    const groupsArray = [];
    const areas = {};

    tickets.forEach((t) => {
      // AGRUPAR POR ÁREA ASOCIADA
      const area = t.categoria || t.area || "General";
      if (!areas[area]) {
        areas[area] = [];
      }
      areas[area].push(t);
    });

    let orderIndex = 0;
    Object.keys(areas).forEach((area) => {
      // Usar un ID seguro y determinista para el área para mantener estado al refrescar
      const areaId = `area-${area.replace(/[^a-zA-Z0-9]/g, "-").toLowerCase()}`;

      groupsArray.push({
        id: areaId,
        content: `<div class="gantt-area-group"><span class="area-title">${area}</span></div>`,
        value: orderIndex++,
        className: "vis-group-area", // Añadimos clase para darle estilo a la fila completa del grupo
      });

      areas[area].forEach((t) => {
        groupsArray.push({
          id: t.id,
          content: createGroupRow(t),
          value: orderIndex++,
          className: "vis-group-task", // Añadimos clase a las tareas
        });
      });
    });

    return groupsArray;
  }

  const groupsData = buildGroupsData(tickets);
  const groups = new DataSet(groupsData);

  // 2. Define Items (Tickets -> Items)
  const itemsData = tickets.map((t) => {
    const { color, estado } = estadoAClase(t.estado);
    const cls = `${color} ${estado}`;
    const content = "";
    const inicioStr = moment(t.inicio).format("DD/MM/YYYY");
    const finStr = moment(t.fin).format("DD/MM/YYYY");
    const statusText = t.estado;
    const tipoActOrig = t.tipoActividad || "Preventivo";
    const tipoAct =
      tipoActOrig.charAt(0).toUpperCase() + tipoActOrig.slice(1).toLowerCase();
    const costoFormatted =
      t.costo != null
        ? new Intl.NumberFormat("es-MX", {
            style: "currency",
            currency: "MXN",
          }).format(t.costo)
        : "N/A";
    const titleHtml = `
            <div class="tooltip-title">
                <span>${t.titulo}</span>
                <span class="tooltip-badge">${statusText}</span>
            </div>
            <div class="tooltip-row"><strong>Folio:</strong> ${t.folio}</div>
            <div class="tooltip-row"><strong>Lugar:</strong> ${
              t.lugar || "Sin lugar"
            }</div>
            <div class="tooltip-row"><strong>Tipo de Actividad:</strong> ${tipoAct}</div>
            <div class="tooltip-row"><strong>Costo:</strong> ${costoFormatted}</div>
            <div class="tooltip-row"><strong>Inicio:</strong> ${inicioStr}</div>
            <div class="tooltip-row"><strong>Fin:</strong> ${finStr}</div>
            <div class="tooltip-row"><strong>Responsable:</strong> ${
              t.responsable
            }</div>
            <div class="tooltip-row"><strong>Prioridad:</strong> <span class="tooltip-chip">${
              t.prioridad
            }</span></div>
        `;
    // Regresamos el contenido vacío (sin título dentro) como estaba originalmente,
    // porque al ponerlo rompía el diseño limpio de las barras de colores.
    return {
      id: t.id,
      group: t.id,
      content: "",
      start: t.inicio,
      end: t.fin,
      className: cls,
      type: t.tipo === "point" ? "point" : "range",
      title: titleHtml,
    };
  });
  const items = new DataSet(itemsData);

  // Sincronizar altura de grupos con CSS variable
  const rootStyles = getComputedStyle(document.documentElement);
  const ganttContainerEl = document.querySelector(".gantt-container");
  let rowHeight = 46;
  if (ganttContainerEl) {
    const computedRowHeight =
      getComputedStyle(ganttContainerEl).getPropertyValue("--gantt-row-height");
    if (computedRowHeight) {
      rowHeight = parseInt(computedRowHeight) || 46;
    }
  }

  // 3. Configuration Options
  const options = {
    locale: "es",
    stack: false,
    groupOrder: "value",
    snap: function (date) {
      const d = moment(date);
      return d.startOf("day");
    },
    editable: {
      add: true,
      updateTime: true,
      updateGroup: true,
      remove: true,
    },
    orientation: "top",
    tooltip: {
      followMouse: true,
      overflowMethod: "cap",
    },
    zoomKey: "ctrlKey",
    verticalScroll: true,
    showCurrentTime: true,
    margin: {
      item: 0 /* Eliminado margen para que la barra ocupe más espacio */,
      axis: 0,
    },
    groupHeightMode: "fixed",
    groupHeight: rowHeight,

    // Key setting for the "Table" look: ensure groups don't have default styles interfering
    groupTemplate: function (group) {
      return group.content;
    },

    format: {
      minorLabels: {
        minute: "h:mma",
        hour: "ha",
        weekday: "ddd D",
        day: "D",
        week: "w",
        month: "MMM",
        year: "YYYY",
      },
      majorLabels: {
        minute: "dd D MMMM",
        hour: "ddd D MMMM",
        weekday: "MMMM YYYY",
        day: "MMMM YYYY",
        week: "MMMM YYYY",
        month: "YYYY",
        year: "",
      },
    },
  };

  // 4. Create Timeline
  const timeline = new Timeline(container, items, groups, options);

  // Empty state helper
  function setEmptyState(visible) {
    const outer = document.querySelector(".gantt-container");
    if (!outer) return;
    let el = document.getElementById("ganttEmptyState");
    if (visible) {
      if (!el) {
        el = document.createElement("div");
        el.id = "ganttEmptyState";
        el.textContent = "No hay actividades para mostrar";
        el.style.position = "absolute";
        el.style.left = "0";
        el.style.top = "64px";
        el.style.right = "0";
        el.style.bottom = "0";
        el.style.display = "flex";
        el.style.alignItems = "center";
        el.style.justifyContent = "center";
        el.style.color = "#64748b";
        el.style.fontSize = "1rem";
        el.style.pointerEvents = "none";
        outer.appendChild(el);
      } else {
        el.style.display = "flex";
      }
    } else if (el) {
      el.style.display = "none";
    }
  }
  setEmptyState(tickets.length === 0);

  // ajustar ventana al contenido al iniciar
  setTimeout(() => timeline.fit(), 0);

  // Auto-refresh para reflejar cambios de estado
  const AUTO_REFRESH_MS = 15000;
  setInterval(() => {
    if (!document.body.contains(container)) return;
    refresh();
  }, AUTO_REFRESH_MS);

  let isRefreshing = false;
  async function refresh() {
    if (isRefreshing) return;
    isRefreshing = true;
    try {
      currentUrl = baseUrl ? `${baseUrl}?mes=${selectedYM}` : null;
      const data = await loadTicketsFromApi(currentUrl);
      if (!data) {
        console.warn("Refresh failed: no data received from API.");
        return; // Mantener los datos actuales si hay error
      }
      const raw = data.length ? data : [];
      allTickets = raw.map((t) => {
        const start = t.inicio || t.start || t.fecha_inicio || t.fechaInicio;
        const end = t.fin || t.end || t.fecha_fin || t.fechaFin;
        return {
          id:
            t.id ??
            t.ticket_id ??
            t.folio ??
            Math.random().toString(36).slice(2),
          folio: t.folio ?? "",
          titulo: t.titulo ?? t.nombre ?? t.asunto ?? "",
          categoria: t.categoria ?? t.area ?? "General",
          estado: t.estado ?? t.status ?? "Programado",
          responsable: t.responsable ?? t.asignado_a ?? "Sin asignar",
          inicio: moment(start).isValid() ? moment(start) : today.clone(),
          fin: moment(end).isValid()
            ? moment(end)
            : today.clone().add(1, "days"),
          prioridad: t.prioridad ?? "",
          tipo: t.tipo,
          lugar: t.lugar ?? "",
          clasificacion: t.clasificacion ?? t.etiqueta ?? "",
          tipoActividad: t.tipoActividad ?? "Preventivo",
          costo: t.costo ?? null,
        };
      });

      setPriceSliderBounds(allTickets);
      refreshLocalFilter();
    } finally {
      isRefreshing = false;
    }
  }

  document
    .getElementById("btnRefresh")
    ?.addEventListener("click", async function () {
      const btn = this;
      const icon = btn.querySelector("i");
      if (icon) icon.classList.add("fa-spin");
      btn.disabled = true;

      try {
        await refresh();
      } finally {
        if (icon) icon.classList.remove("fa-spin");
        btn.disabled = false;
      }
    });

  function setMonthFilter(ym) {
    selectedYM = ym;
    if (inputMes) inputMes.value = ym;

    // Adjust timeline window to show full month + margin
    const start = parseYM(ym);
    const end = start.clone().endOf("month");
    timeline.setWindow(
      start.clone().subtract(3, "days"),
      end.clone().add(3, "days"),
    );

    refresh();
  }

  if (inputMes) {
    inputMes.addEventListener("change", (e) => {
      if (e.target.value) setMonthFilter(e.target.value);
    });
  }
  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      const prev = parseYM(selectedYM).subtract(1, "month");
      setMonthFilter(toYM(prev));
    });
  }
  if (btnNext) {
    btnNext.addEventListener("click", () => {
      const next = parseYM(selectedYM).add(1, "month");
      setMonthFilter(toYM(next));
    });
  }
  if (btnMesActual) {
    btnMesActual.addEventListener("click", () => {
      setMonthFilter(toYM(moment().startOf("day")));
    });
  }

  // Remove disabled attributes to activate controls
  inputMes?.removeAttribute("disabled");
  btnPrev?.removeAttribute("disabled");
  btnNext?.removeAttribute("disabled");
  btnMesActual?.removeAttribute("disabled");

  setTimeout(() => {
    refresh();
  }, 2000);

  function updateColumnCount() {
    const header = document.querySelector(".gantt-header");
    const count = header
      ? header.querySelectorAll(".gantt-header-cell:not(.col-timeline)").length
      : 0;
    const outer = document.querySelector(".gantt-container");
    if (outer && count > 0) {
      outer.style.setProperty("--gantt-col-count", String(count));
    }
  }
  updateColumnCount();
  const headerEl = document.querySelector(".gantt-header");
  if (headerEl) {
    const mo = new MutationObserver(() => updateColumnCount());
    mo.observe(headerEl, { childList: true, subtree: false });
  }

  // Reveal animation once timeline is ready
  let revealed = false;
  const outer = document.querySelector(".gantt-container");
  const reveal = () => {
    if (revealed) return;
    outer?.classList.add("is-ready");
    revealed = true;
  };
  timeline.on("changed", reveal);
  setTimeout(reveal, 300);

  // 5. Controls Logic
  document.getElementById("btnZoomIn")?.addEventListener("click", function () {
    timeline.zoomIn(0.2);
  });
  document.getElementById("btnZoomOut")?.addEventListener("click", function () {
    timeline.zoomOut(0.2);
  });

  timeline.on("select", function (properties) {
    console.log("Selected items: " + properties.items);
  });

  // Export (PNG/JPG/PDF)
  const exportToggle = document.getElementById("btnExportToggle");
  const exportMenu = document.getElementById("exportMenu");
  const ganttContainer = document.querySelector(".gantt-container");

  function closeExportMenu() {
    exportMenu?.classList.remove("active");
    exportMenu?.setAttribute("aria-hidden", "true");
  }
  function openExportMenu() {
    exportMenu?.classList.add("active");
    exportMenu?.setAttribute("aria-hidden", "false");
  }
  exportToggle?.addEventListener("click", () => {
    if (!exportMenu) return;
    const isActive = exportMenu.classList.contains("active");
    if (isActive) closeExportMenu();
    else openExportMenu();
  });
  document.addEventListener("click", (e) => {
    if (!exportMenu || !exportToggle) return;
    if (exportMenu.classList.contains("active")) {
      const target = e.target;
      if (
        target instanceof Element &&
        !exportMenu.contains(target) &&
        !exportToggle.contains(target)
      ) {
        closeExportMenu();
      }
    }
  });

  async function captureCanvas(type = "png") {
    const node = ganttContainer || container;
    const html2canvas = window.html2canvas;
    if (!html2canvas || !node) return null;
    const canvas = await html2canvas(node, {
      backgroundColor: "#ffffff",
      scale: 2,
      useCORS: true,
    });
    const mime = type === "jpg" ? "image/jpeg" : "image/png";
    return canvas.toDataURL(mime, 0.92);
  }
  async function exportPNG() {
    const dataUrl = await captureCanvas("png");
    if (!dataUrl) return;
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = "cronograma_mantenimiento.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  async function exportJPG() {
    const dataUrl = await captureCanvas("jpg");
    if (!dataUrl) return;
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = "cronograma_mantenimiento.jpg";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  async function exportPDF() {
    const dataUrl = await captureCanvas("png");
    if (!dataUrl) return;
    const { jsPDF } = window.jspdf || {};
    if (!jsPDF) return;
    const pdf = new jsPDF("l", "pt", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const img = new Image();
    img.src = dataUrl;
    await new Promise((res) => {
      img.onload = res;
    });
    const ratio = Math.min(pageWidth / img.width, pageHeight / img.height);
    const w = img.width * ratio;
    const h = img.height * ratio;
    const x = (pageWidth - w) / 2;
    const y = (pageHeight - h) / 2;
    pdf.addImage(img, "PNG", x, y, w, h);
    pdf.save("cronograma_mantenimiento.pdf");
  }

  async function exportExcel() {
    if (!window.ExcelJS) {
      console.error("ExcelJS not loaded");
      alert("Error: La librería ExcelJS no se ha cargado correctamente.");
      return;
    }
    const workbook = new window.ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Cronograma");

    // 1. Rango de fechas para la línea de tiempo (mes completo o min/max de tareas)
    let minDate = null;
    let maxDate = null;
    tickets.forEach((t) => {
      const start = moment(t.inicio).startOf("day");
      const end = moment(t.fin).startOf("day");
      if (!minDate || start.isBefore(minDate)) minDate = start.clone();
      if (!maxDate || end.isAfter(maxDate)) maxDate = end.clone();
    });

    if (!minDate || !maxDate) {
      minDate = moment().startOf("month");
      maxDate = moment().endOf("month");
    } else {
      minDate.subtract(2, "days");
      maxDate.add(2, "days");
    }

    const totalDays = maxDate.diff(minDate, "days") + 1;

    // 2. Columnas Base
    const baseColumns = [
      { header: "Tarea / Actividad", key: "titulo", width: 35 },
      { header: "Lugar", key: "lugar", width: 20 },
      { header: "Responsable", key: "responsable", width: 20 },
      { header: "Costo", key: "costo", width: 15 },
      { header: "Clasificación", key: "clasificacion", width: 20 },
      { header: "Tipo de Actividad", key: "tipoActividad", width: 20 },
    ];

    const timelineColumns = [];
    let currentDate = minDate.clone();
    for (let i = 0; i < totalDays; i++) {
      timelineColumns.push({
        header: currentDate.format("DD"), // Día
        key: `day_${i}`,
        width: 3.5, // Más angosto para parecerse a un diagrama de Gantt
      });
      currentDate.add(1, "days");
    }

    worksheet.columns = [...baseColumns, ...timelineColumns];

    // 3. Cabeceras y Meses
    worksheet.insertRow(1, []);
    const monthRow = worksheet.getRow(1);
    let startColIndex = baseColumns.length + 1;

    currentDate = minDate.clone();
    let monthStartCol = startColIndex;
    let currentMonthStr = currentDate.format("MMMM YYYY");

    for (let i = 0; i < totalDays; i++) {
      let nextDate = currentDate.clone().add(1, "days");
      let nextMonthStr = nextDate.format("MMMM YYYY");

      if (nextMonthStr !== currentMonthStr || i === totalDays - 1) {
        const endCol = startColIndex + i;
        const cell = monthRow.getCell(monthStartCol);
        cell.value =
          currentMonthStr.charAt(0).toUpperCase() + currentMonthStr.slice(1);
        cell.alignment = { horizontal: "center", vertical: "middle" };
        cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FF092034" },
        };

        if (endCol > monthStartCol) {
          worksheet.mergeCells(1, monthStartCol, 1, endCol);
        }

        monthStartCol = endCol + 1;
        currentMonthStr = nextMonthStr;
      }
      currentDate = nextDate;
    }

    const headerRow = worksheet.getRow(2);
    headerRow.font = { bold: true, color: { argb: "FFFFFFFF" } };
    headerRow.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF092034" },
    };
    headerRow.alignment = { horizontal: "center", vertical: "middle" };

    worksheet.mergeCells(1, 1, 2, 1);
    monthRow.getCell(1).value = "Tarea / Actividad";
    monthRow.getCell(1).fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF092034" },
    };
    monthRow.getCell(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
    monthRow.getCell(1).alignment = {
      horizontal: "center",
      vertical: "middle",
    };

    for (let i = 2; i <= baseColumns.length; i++) {
      worksheet.mergeCells(1, i, 2, i);
      monthRow.getCell(i).value = baseColumns[i - 1].header;
      monthRow.getCell(i).fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF092034" },
      };
      monthRow.getCell(i).font = { bold: true, color: { argb: "FFFFFFFF" } };
      monthRow.getCell(i).alignment = {
        horizontal: "center",
        vertical: "middle",
      };
    }

    // 4. Agrupar tareas
    const areas = {};
    tickets.forEach((t) => {
      const area = t.categoria || t.area || "General";
      if (!areas[area]) areas[area] = [];
      areas[area].push(t);
    });

    // Colores exactos del sistema CSS
    const COLORS = {
      pending: "FF36A8D5", // --azul
      inprogress: "FFECC705", // --amarillo
      completed: "FFB9D01A", // --verde
      delayed: "FF9D1D1E", // --rojo
      closed: "FF092034", // --azul-marino
      gridBorder: "FFE2E8F0", // gris muy claro para la cuadrícula
      groupBg: "FFF8FAFC", // fondo gris claro para grupos
    };

    // 5. Filas
    Object.keys(areas).forEach((areaName) => {
      const groupRow = worksheet.addRow({ titulo: areaName });
      const groupCell = groupRow.getCell(1);
      groupCell.font = { bold: true, size: 11, color: { argb: "FF1E293B" } };
      groupCell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: COLORS.groupBg },
      };
      groupCell.alignment = {
        horizontal: "left",
        indent: 1,
        vertical: "middle",
      };
      worksheet.mergeCells(
        groupRow.number,
        1,
        groupRow.number,
        baseColumns.length,
      );

      // Colorear el resto de la fila del grupo
      let currentDateGroup = minDate.clone();
      const todayMomentGroup = moment().startOf("day");
      for (
        let i = baseColumns.length + 1;
        i <= baseColumns.length + totalDays;
        i++
      ) {
        const cell = groupRow.getCell(i);
        const isTodayDay = currentDateGroup.isSame(todayMomentGroup, "day");
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: COLORS.groupBg },
        };
        cell.border = {
          left: isTodayDay
            ? { style: "thick", color: { argb: "FFBC8A55" } }
            : { style: "thin", color: { argb: COLORS.gridBorder } },
          right: { style: "thin", color: { argb: COLORS.gridBorder } },
          bottom: { style: "thin", color: { argb: COLORS.gridBorder } },
          top: { style: "thin", color: { argb: COLORS.gridBorder } },
        };
        currentDateGroup.add(1, "days");
      }

      areas[areaName].forEach((ticket) => {
        const tipoActOrig = ticket.tipoActividad || "Preventivo";
        const tipoAct =
          tipoActOrig.charAt(0).toUpperCase() +
          tipoActOrig.slice(1).toLowerCase();
        const costoFormatted =
          ticket.costo != null
            ? new Intl.NumberFormat("es-MX", {
                style: "currency",
                currency: "MXN",
              }).format(ticket.costo)
            : "";

        const rowData = {
          titulo: ticket.titulo,
          lugar: ticket.lugar || "Sin lugar",
          responsable: ticket.responsable,
          costo: costoFormatted,
          clasificacion: ticket.clasificacion || ticket.categoria,
          tipoActividad: tipoAct,
        };

        const row = worksheet.addRow(rowData);
        row.height = 20;

        for (let i = 1; i <= baseColumns.length; i++) {
          const cell = row.getCell(i);
          cell.font = { color: { argb: "FF334155" }, size: 10 };
          cell.border = {
            bottom: { style: "thin", color: { argb: COLORS.gridBorder } },
          };
          if (i === 1) {
            cell.alignment = {
              horizontal: "left",
              indent: 2,
              vertical: "middle",
            };
            cell.font = { bold: true, color: { argb: "FF1E293B" }, size: 10 };
          } else {
            cell.alignment = { horizontal: "center", vertical: "middle" };
          }
        }

        let argbBg = COLORS.pending;
        const e = (ticket.estado || "").toLowerCase();
        if (
          e.includes("complet") ||
          e.includes("finaliz") ||
          e.includes("resuelt")
        )
          argbBg = COLORS.completed;
        else if (
          e.includes("retras") ||
          e.includes("vencid") ||
          e.includes("atras")
        )
          argbBg = COLORS.delayed;
        else if (
          e.includes("progreso") ||
          e.includes("proces") ||
          e.includes("atendi")
        )
          argbBg = COLORS.inprogress;
        else if (e.includes("cerrad")) argbBg = COLORS.closed;
        else if (
          e.includes("pend") ||
          e.includes("program") ||
          e.includes("asign") ||
          e.includes("nuevo")
        )
          argbBg = COLORS.pending;

        const tStart = moment(ticket.inicio).startOf("day");
        const tEnd = moment(ticket.fin).startOf("day");
        const todayMoment = moment().startOf("day");

        currentDate = minDate.clone();
        for (let i = 0; i < totalDays; i++) {
          const cellCol = baseColumns.length + 1 + i;
          const cell = row.getCell(cellCol);

          const isTaskDay = currentDate.isBetween(tStart, tEnd, null, "[]");
          const isFirstDay = isTaskDay && currentDate.isSame(tStart, "day");
          const isLastDay = isTaskDay && currentDate.isSame(tEnd, "day");
          const isTodayDay = currentDate.isSame(todayMoment, "day");

          if (isTaskDay) {
            cell.fill = {
              type: "pattern",
              pattern: "solid",
              fgColor: { argb: argbBg },
            };
            // Bordes para crear el efecto de una barra continua (vis-item)
            cell.border = {
              top: { style: "thin", color: { argb: argbBg } },
              bottom: { style: "thin", color: { argb: argbBg } },
              left: isFirstDay
                ? { style: "thin", color: { argb: argbBg } }
                : isTodayDay
                  ? { style: "thick", color: { argb: "FFBC8A55" } }
                  : undefined,
              right: isLastDay
                ? { style: "thin", color: { argb: argbBg } }
                : undefined,
            };
          } else {
            cell.border = {
              left: isTodayDay
                ? { style: "thick", color: { argb: "FFBC8A55" } }
                : { style: "thin", color: { argb: COLORS.gridBorder } },
              right: { style: "thin", color: { argb: COLORS.gridBorder } },
              bottom: { style: "thin", color: { argb: COLORS.gridBorder } },
              top: { style: "thin", color: { argb: COLORS.gridBorder } },
            };
          }
          currentDate.add(1, "days");
        }
      });
    });

    // 6. Leyenda
    worksheet.addRow([]);
    const legendRow = worksheet.addRow(["Leyenda:"]);
    legendRow.getCell(1).font = { bold: true };
    worksheet.addRow([
      "",
      "Pendiente",
      "En Progreso",
      "Completado",
      "Retrasado",
      "Cerrado",
    ]);
    const colorRow = worksheet.addRow([""]);

    const statusColors = [
      COLORS.pending,
      COLORS.inprogress,
      COLORS.completed,
      COLORS.delayed,
      COLORS.closed,
    ];
    for (let i = 0; i < 5; i++) {
      const cell = colorRow.getCell(i + 2);
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: statusColors[i] },
      };
      cell.border = {
        top: { style: "thin", color: { argb: "FF000000" } },
        bottom: { style: "thin", color: { argb: "FF000000" } },
        left: { style: "thin", color: { argb: "FF000000" } },
        right: { style: "thin", color: { argb: "FF000000" } },
      };
    }

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cronograma_mantenimiento.xlsx";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }

  exportMenu?.addEventListener("click", async (e) => {
    const target = e.target;
    const el =
      target instanceof Element ? target.closest(".export-item") : null;
    if (!el) return;
    const type = el.getAttribute("data-type");
    closeExportMenu();
    if (type === "png") await exportPNG();
    else if (type === "jpg") await exportJPG();
    else if (type === "pdf") await exportPDF();
    else if (type === "excel") await exportExcel();
  });

  // Highlight by color (legend and item hover)
  const colorClasses = [
    "task-pending",
    "task-inprogress",
    "task-completed",
    "task-delayed",
    "task-closed",
  ];
  function highlightByColor(colorClass) {
    const itemsEls = container.querySelectorAll(".vis-item");
    itemsEls.forEach((el) => {
      if (el.classList.contains(colorClass)) {
        el.classList.add("highlight");
        el.classList.remove("dim");
      } else {
        el.classList.add("dim");
        el.classList.remove("highlight");
      }
    });
  }
  function clearHighlights() {
    const itemsEls = container.querySelectorAll(".vis-item");
    itemsEls.forEach((el) => {
      el.classList.remove("dim");
      el.classList.remove("highlight");
    });
  }
  const legend = document.getElementById("ganttLegend");
  legend?.addEventListener(
    "mouseenter",
    (e) => {
      const target = e.target;
      const item =
        target instanceof Element ? target.closest(".legend-item") : null;
      if (!item) return;
      const status = item.getAttribute("data-status");
      if (status) {
        const cls = `status-${status}`;
        const itemsEls = container.querySelectorAll(".vis-item");
        itemsEls.forEach((el) => {
          if (el.classList.contains(cls)) {
            el.classList.add("highlight");
            el.classList.remove("dim");
          } else {
            el.classList.add("dim");
            el.classList.remove("highlight");
          }
        });
      }
    },
    true,
  );
  legend?.addEventListener("mouseleave", () => clearHighlights(), true);

  const lsKey = "ganttLegendPos";
  function applyLegendPos(pos) {
    if (!legend || !ganttContainer || !pos) return;
    legend.style.right = "auto";
    legend.style.left = pos.x + "px";
    legend.style.top = pos.y + "px";
  }
  function loadLegendPos() {
    try {
      const v = localStorage.getItem(lsKey);
      if (!v) return null;
      const p = JSON.parse(v);
      if (typeof p.x === "number" && typeof p.y === "number") return p;
    } catch {}
    return null;
  }
  function saveLegendPos(pos) {
    try {
      localStorage.setItem(lsKey, JSON.stringify(pos));
    } catch {}
  }
  function clampLegend(x, y) {
    const r = ganttContainer.getBoundingClientRect();
    const lr = legend.getBoundingClientRect();
    const maxX = Math.max(0, r.width - lr.width);
    const maxY = Math.max(0, r.height - lr.height);
    return {
      x: Math.min(Math.max(0, x), maxX),
      y: Math.min(Math.max(0, y), maxY),
    };
  }
  const saved = loadLegendPos();
  if (saved) applyLegendPos(saved);
  let dragging = false;
  let startOffX = 0;
  let startOffY = 0;
  function onMove(e) {
    if (!dragging) return;
    const r = ganttContainer.getBoundingClientRect();
    const cx = e.touches ? e.touches[0].clientX : e.clientX;
    const cy = e.touches ? e.touches[0].clientY : e.clientY;
    const x = cx - r.left - startOffX;
    const y = cy - r.top - startOffY;
    const p = clampLegend(x, y);
    applyLegendPos(p);
  }
  function endDrag() {
    if (!dragging) return;
    dragging = false;
    const left = parseFloat(legend.style.left || "0");
    const top = parseFloat(legend.style.top || "0");
    saveLegendPos({ x: left, y: top });
    document.removeEventListener("mousemove", onMove);
    document.removeEventListener("mouseup", endDrag);
    document.removeEventListener("touchmove", onMove);
    document.removeEventListener("touchend", endDrag);
  }
  legend?.addEventListener("mousedown", (e) => {
    if (!ganttContainer) return;
    const lr = legend.getBoundingClientRect();
    startOffX = e.clientX - lr.left;
    startOffY = e.clientY - lr.top;
    dragging = true;
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", endDrag);
  });
  legend?.addEventListener("touchstart", (e) => {
    if (!ganttContainer) return;
    const t = e.touches[0];
    const lr = legend.getBoundingClientRect();
    startOffX = t.clientX - lr.left;
    startOffY = t.clientY - lr.top;
    dragging = true;
    document.addEventListener("touchmove", onMove, { passive: false });
    document.addEventListener("touchend", endDrag);
  });

  container.addEventListener("mouseover", (e) => {
    const target = e.target;
    const itemEl =
      target instanceof Element ? target.closest(".vis-item") : null;
    if (!itemEl) return;
    const colorClass = colorClasses.find((c) => itemEl.classList.contains(c));
    if (colorClass) highlightByColor(colorClass);
    const tooltip = document.querySelector(".vis-tooltip");
    if (tooltip) {
      tooltip.classList.remove(
        "tooltip-scheduled",
        "tooltip-progress",
        "tooltip-completed",
        "tooltip-delayed",
        "tooltip-pending",
        "tooltip-inprogress",
        "tooltip-closed",
      );
      tooltip.classList.add("tooltip-light");
      if (itemEl.classList.contains("status-pending"))
        tooltip.classList.add("tooltip-pending");
      else if (itemEl.classList.contains("status-inprogress"))
        tooltip.classList.add("tooltip-inprogress");
      else if (itemEl.classList.contains("status-completed"))
        tooltip.classList.add("tooltip-completed");
      else if (itemEl.classList.contains("status-delayed"))
        tooltip.classList.add("tooltip-delayed");
      else if (itemEl.classList.contains("status-closed"))
        tooltip.classList.add("tooltip-closed");
    }
  });
  container.addEventListener("mouseout", (e) => {
    const related = e.relatedTarget;
    if (related instanceof Element && container.contains(related)) return;
    clearHighlights();
  });
});
