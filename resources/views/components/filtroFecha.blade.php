@if(isset($context) && in_array($context, ['tickets', 'ticketMantenimiento', 'ticketTi', 'LyF', 'glitch']))
    @php
        $action = '';
        switch ($context) {
            case 'tickets':
                $action = route('tickets.index');
                break;
            case 'ticketMantenimiento':
                $action = route('mantenimiento.index');
                break;
            case 'ticketTi':
                $action = route('tecnologia.index');
                break;
            case 'LyF':
                $action = route('lost-found.index');
                break;
            case 'glitch':
                $action = route('glitch.index');
                break;
        }
    @endphp

    <head>
        @vite(['resources/css/filtroFecha.css'])
    </head>

    <div class="filtroFecha" id="filtroFecha" >
        <form id="filterForm" action="{{ $action }}" method="GET">
            @csrf
            <!-- Campo de búsqueda general -->
            <div>
                <label for="searchTerm">Buscar:</label>
            </div>
            <input type="text" id="searchTerm" name="searchTerm" placeholder="Buscar por registro" value="{{ old('searchTerm') }}">

            <!-- Fechas -->
            <div>
                <label>Fecha Inicio:</label>
            </div>
            <input type="date" id="fechaInicio" name="fechaInicio" value="{{ old('fechaInicio', date('Y-m-d')) }}">
            
            <div>
                <label>Fecha Fin:</label>
            </div>
            <input type="date" id="fechaFin" name="fechaFin" value="{{ old('fechaFin', date('Y-m-d')) }}">

            <button type="submit">Filtrar</button>
        </form>
    </div>
@endif
