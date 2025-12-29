<x-layout>
    <head>
        @vite(['resources/css/accionesAdmin.css', 'resources/css/global.css'])
        @include('components.modalCodigoConfirmacion')
    </head>

    <div class="container">
        <h1 class="title">
            {{ $accion === 'crear' ? 'Crear Área o Habitación/Lugar' : ($accion === 'editarArea' || $accion === 'editarHL' ? 'Editar Área o Habitación/Lugar' : 'Eliminar Área o Habitación/Lugar') }}
        </h1>

        <div class="form-container">
            
            <div class="form-left">
                <!-- Formulario para crear o editar área -->
                @if ($accion === 'crear' || $accion === 'editarArea')
                    <form id="crearAreaForm" action="{{ $accion === 'crear' ? route('Area.store') : route('Area.update', ['idArea' => $idArea]) }}" method="POST">
                        @csrf
                        @if($accion === 'editarArea') @method('PUT') @endif
                        <div class="form-group">
                            <label for="nombreArea">Nombre del área</label>
                            <input type="text" name="nombreArea" id="nombreArea" value="{{ old('nombreArea', $nombreArea ?? '') }}" placeholder="Ingrese el nombre del área" required>
                        </div>
                        <div class="button-container">
                            <button type="submit" class="abrirModal btn btn-primary" data-formulario="crearAreaForm">
                                {{ $accion === 'crear' ? 'Crear Área' : 'Actualizar Área' }}
                            </button>
                        </div>
                    </form>
                @endif

                <!-- Formulario para crear o editar lugar/habitación -->
                @if ($accion === 'crear' || $accion === 'editarHL')
                    <form id="crearLugarForm" action="{{ $accion === 'crear' ? route('HL.store') : route('HL.update', ['idHL' => $idHL]) }}" method="POST">
                        @csrf
                        @if($accion === 'editarHL') @method('PUT') @endif
                        <div class="form-group">
                            <label for="area">Área</label>
                            @if($accion === 'editarHL' && isset($areas_idAreas))
                                <input type="text" id="area" value="{{ $areas->firstWhere('idAreas', $areas_idAreas)->nombreArea }}" disabled class="form-control">
                                <input type="hidden" name="area" value="{{ $areas_idAreas }}">
                            @else
                                <select name="area" id="area" required>
                                    <option value="" disabled selected>Seleccione un área</option>
                                    @foreach ($areas as $area)
                                        <option value="{{ $area->idAreas }}">{{ $area->nombreArea }}</option>
                                    @endforeach
                                </select>
                            @endif
                        </div>
                        <div class="form-group">
                            <label for="nombreHL">Nombre del lugar/habitación</label>
                            <input type="text" name="nombreHL" id="nombreHL" value="{{ old('nombreHL', $nombreHL ?? '') }}" placeholder="Ingrese el nombre del lugar/habitación" required>
                        </div>
                        <div class="button-container">
                            <button type="submit" class="abrirModal btn btn-primary" data-formulario="crearLugarForm">
                                {{ $accion === 'crear' ? 'Crear Lugar' : 'Actualizar Lugar' }}
                            </button>
                        </div>
                    </form>
                @endif

                <!-- Formulario para eliminar área -->
                @if ($accion === 'eliminarArea' && isset($area))
                    <form id="eliminarAreaForm" action="{{ route('area.eliminar', ['idArea' => $area->idAreas]) }}" method="POST">
                        @csrf
                        @method('DELETE')
                        <div class="form-group">
                            <label><b>Nombre del Área:</b></label>
                            <p>{{ $area->nombreArea }}</p>
                        </div>
                        <div class="form-group">
                            <label>¿Está seguro que desea eliminar este área?</label>
                        </div>
                        <div class="button-container">

                            <button type="button" class="abrirModal btn btn-danger" data-formulario="eliminarAreaForm" data-id="{{ $area->idAreas }}">Eliminar</button>

                        </div>
                    </form>
                @endif

                <!-- Formulario para eliminar lugar/habitación -->
                @if ($accion === 'eliminarHL' && isset($lugar))
                    <form id="eliminarHLForm" action="{{ route('HL.destroy', ['idHL' => $lugar->idHL]) }}" method="POST">
                        @csrf
                        @method('DELETE')
                        <div class="form-group">
                            <label><b>Nombre del Lugar:</b></label>
                            <p>{{ $lugar->nombreHL }}</p>
                        </div>
                        <div class="form-group">
                            <label>¿Está seguro que desea eliminar este lugar/habitación?</label>
                        </div>
                        <div class="button-container">
                            <button type="submit" class="abrirModal btn btn-danger" data-formulario="eliminarHLForm" data-id={{$lugar->idHL}}>Eliminar</button>
                        </div>
                    </form>
                @endif
            </div>

            <!-- Parte derecha: tabla de áreas y lugares -->
            <div class="form-right">
                <!-- Tabla de Áreas -->
                <div class="resultados" id="tablaAreas">
                    <p class="table-title">Áreas Registradas</p>
                    <div class="button-container">
                        <button class="switch-button" id="switchButton">Cambiar a Habitaciones/Lugares Registrados</button>
                    </div>
                                <!-- Formulario de búsqueda -->
            <form method="GET" action="{{ route('AreaLugar.gestionar') }}" class="search-form">
                <div class="search-container">
                    <input type="text" id="searchTermAreaLugar" name="searchTermAreaLugar" placeholder="Buscar por nombre del área o lugar..."
                        value="{{ request('searchTermAreaLugar') }}">
                    <button type="submit" class="crearticket">Buscar</button>
                </div>
            </form>

                    <div class="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Nombre Área</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                @foreach($areas as $area)
                                    <tr>
                                        <td>{{ $loop->iteration }}</td>
                                        <td>{{ $area->nombreArea }}</td>
                                        <td>
                                            <div class="icono-acciones">
                                                <a href="{{ route('Area.edit', ['idArea' => $area->idAreas]) }}" class="edit-btn">
                                                    <i class="fa-solid fa-pen-to-square"></i>
                                                </a>
                                                <a href="{{ route('Area.confirmDelete', ['idArea' => $area->idAreas]) }}" class="delete-btn">
                                                    <i class="fa-solid fa-delete-left"></i>
                                                </a>
                                            </div>
                                        </td>
                                    </tr>
                                @endforeach
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Tabla de Habitaciones/Lugares -->
                <div class="resultados" id="tablaLugares">
                    <p class="table-title">Habitaciones/Lugares Registrados</p>
                    <div class="button-container">
                        <button class="switch-button" id="switchButton" >Cambiar a Áreas Registradas</button>
                    </div>
                                                    <!-- Formulario de búsqueda -->
            <form method="GET" action="{{ route('AreaLugar.gestionar') }}" class="search-form">
                <div class="search-container">
                    <input type="text" id="searchTermAreaLugar" name="searchTermAreaLugar" placeholder="Buscar por nombre del área o lugar..."
                        value="{{ request('searchTermAreaLugar') }}">
                    <button type="submit" class="crearticket">Buscar</button>
                </div>
            </form>
                    <div class="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Nombre Lugar</th>
                                    <th>Área Asociada</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                @foreach($lugares as $lugar)
                                    <tr>
                                        <td>{{ $loop->iteration }}</td>
                                        <td>{{ $lugar->nombreHL }}</td>
                                        <td>{{ $lugar->area->nombreArea }}</td>
                                        <td>
                                            <div class="icono-acciones">
                                                <a href="{{ route('HL.edit', ['idHL' => $lugar->idHL]) }}" class="edit-btn">
                                                    <i class="fa-solid fa-pen-to-square"></i>
                                                </a>
                                                <a href="{{ route('HL.confirmDelete', ['idHL' => $lugar->idHL]) }}" class="delete-btn">
                                                    <i class="fa-solid fa-delete-left"></i>
                                                </a>
                                            </div>
                                        </td>
                                    </tr>
                                @endforeach
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </div>

@vite(['resources/js/abrirModal.js', 'resources/js/erroresFormulario.js', 'resources/js/permitirCaracter.js', 'resources/js/app.js'])

</x-layout>
