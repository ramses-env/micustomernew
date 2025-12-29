<x-layout>
    <head>
        @vite(['resources/css/accionesAdmin.css', 'resources/css/global.css'])
        @include('components.modalCodigoConfirmacion') <!-- Incluye el modal de confirmación -->
    </head>

    <div class="container">
        <h1 class="title">
            {{ $accion === 'crear' ? 'Crear Etiqueta' : ($accion === 'editar' ? 'Editar Etiqueta' : 'Eliminar Etiqueta') }}
        </h1>

        <div class="form-container">
            <!-- Parte Izquierda: Formulario -->
            <div class="form-left">
                @if($accion === 'crear' || $accion === 'editar')
                    <form id="{{ $accion === 'crear' ? 'crearEtiquetaForm' : 'editarEtiquetaForm' }}" 
                          action="{{ $accion === 'crear' ? route('etiqueta.store') : route('etiqueta.update', $etiqueta->idEtiqueta) }}" method="POST">
                        @csrf
                        @if($accion === 'editar') @method('PUT') @endif

                        <div class="form-group">
                            <label for="departamentoTicket">Departamento Ticket</label>
                            <select id="departamentoTicket" name="departamentoTicket_idDepartamento" class="form-control select2" required>
                                @if($accion === 'editar' && $departamentoSeleccionado)
                                    <option value="{{ $departamentoSeleccionado['id'] }}" selected>{{ $departamentoSeleccionado['text'] }}</option>
                                @else
                                    <option value="" disabled selected>Seleccione un Departamento Ticket</option>
                                @endif
                                <!-- Las demás opciones se cargarán mediante AJAX en el archivo JavaScript -->
                            </select>
                        </div>
                        
                        

                        <div class="form-group">
                            <label for="nombreEtiqueta">Nombre Etiqueta</label>
                            <input type="text" id="nombreEtiqueta" name="nombreEtiqueta" class="form-control" value="{{ old('nombreEtiqueta', $etiqueta->nombreEtiqueta ?? '') }}" placeholder="Ingrese la tarea que corresponde la etiqueta" required>
                        </div>

                        <div class="form-group">
                            <label for="categoriaEtiqueta">Categoria de Etiqueta</label>
                            <select id="categoriaEtiqueta" name="categoriaEtiqueta" class="form-control" required>
                                <option value="" disabled selected>Seleccione una categoría</option>
                                <option value="Huésped" {{ (isset($etiqueta) && $etiqueta->categoriaEtiqueta == 'Huésped') ? 'selected' : '' }}>Huésped</option>
                                <option value="Anfitrión" {{ (isset($etiqueta) && $etiqueta->categoriaEtiqueta == 'Anfitrión') ? 'selected' : '' }}>Anfitrión</option>
                            </select>
                        </div>

                        <div class="form-group">
                            <label for="tiempoEtiqueta">Tiempo en minutos</label>
                            <input type="number" id="tiempoEtiqueta" name="tiempoEtiqueta" class="form-control" min="1" max="60" value="{{ old('tiempoEtiqueta', $etiqueta->tiempoEtiqueta ?? '') }}" placeholder="Ingrese el tiempo en el que se realizará la etiqueta" required>
                        </div>

                        <div class="button-container">
                            <button type="submit" class="abrirModal btn btn-primary" data-formulario="{{ $accion === 'crear' ? 'crearEtiquetaForm' : 'editarEtiquetaForm' }}">
                                {{ $accion === 'crear' ? 'Crear' : 'Actualizar' }}
                            </button>
                        </div>
                    </form>
                @elseif($accion === 'eliminar')
                    <form id="eliminarEtiquetaForm" action="{{ route('etiqueta.destroy', $etiqueta->idEtiqueta) }}" method="POST">
                        @csrf
                        @method('DELETE')
                        
                        <div class="form-group">
                            <label><b>Nombre Etiqueta:</b></label>
                            <p>{{ $etiqueta->nombreEtiqueta }}</p>
                        </div>

                        <div class="form-group">
                            <label><b>Tipo de Etiqueta:</b></label>
                            <p>{{ $etiqueta->categoriaEtiqueta }}</p>
                        </div>

                        <div class="form-group">
                            <label><b>Tiempo de Etiqueta:</b></label>
                            <p>{{ $etiqueta->tiempoEtiqueta }} minutos</p>
                        </div>

                        <div class="form-group">
                            <label><b>Departamento:</b></label>
                            <p>{{ $etiqueta->departamentoTicket->departamento->nombre_departamento }}</p>
                        </div>

                        <div class="form-group">
                            <label>¿Está seguro que desea eliminar esta etiqueta?</label>
                        </div>

                        <div class="button-container">
                            <button type="submit" class="abrirModal btn btn-danger" data-formulario="eliminarEtiquetaForm">Eliminar</button>
                        </div>
                    </form>
                @endif
            </div>

            <!-- Parte Derecha: Lista de Etiquetas -->
            <div class="form-right">
                <div class="resultados {{ $etiquetas->isEmpty() ? '' : 'active' }}">
                    @if($etiquetas->isEmpty())
                        <p class="infor"><i class="fa-solid fa-circle-info"></i> Por el momento no hay etiquetas registradas.</p>
                    @else
                        <p class="table-title">Etiquetas Registradas</p>

                            <!-- Formulario de búsqueda -->
                            <form method="GET" action="{{ route('etiqueta.gestionar') }}" class="search-form">
    <div class="search-container">
        <!-- Input de búsqueda para todos los parámetros -->
        <input type="text" id="searchTerm" name="searchTerm" placeholder="Buscar por nombre, categoría, tiempo o departamento..."
               value="{{ request('searchTerm') }}">

        <button type="submit" class="crearticket">Buscar</button>
    </div>
</form>


                        <div class="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Departamento</th>
                                        <th>Nombre Etiqueta</th>
                                        <th>Tiempo</th>
                                        <th>Categoría</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach($etiquetas as $index => $etiqueta)
                                        <tr>
                                            <td>{{ $index + 1 }}</td>
                                            <td>{{ $etiqueta->departamentoTicket->departamento->nombre_departamento }}</td>
                                            <td>{{ $etiqueta->nombreEtiqueta }}</td>
                                            <td>{{ $etiqueta->tiempoEtiqueta }} minutos</td>
                                            <td>{{ $etiqueta->categoriaEtiqueta }}</td>
                                            <td>
                                                <div class="icono-acciones">
                                                    <a href="{{ route('etiqueta.edit', $etiqueta->idEtiqueta) }}" class="edit-btn">
                                                        <i class="fa-solid fa-pen-to-square"></i>
                                                    </a>
                                                    <a href="{{ route('etiqueta.confirmDelete', $etiqueta->idEtiqueta) }}" class="delete-btn">
                                                        <i class="fa-solid fa-delete-left"></i>
                                                    </a>                                                                                           
                                                </div>
                                            </td>
                                        </tr>
                                    @endforeach
                                </tbody>                    
                            </table>
                        </div>
                    @endif
                </div>
            </div>
        </div>
    </div>
    @vite(['resources/js/Administrador/etiquetas.js', 'resources/js/abrirModal.js', 'resources/js/erroresFormulario.js', 'resources/js/permitirCaracter.js'])

</x-layout>
