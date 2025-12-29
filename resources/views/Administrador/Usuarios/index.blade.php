<x-layout>

    <head>
        @vite(['resources/css/accionesAdmin.css', 'resources/css/global.css'])
        @include('components.modalCodigoConfirmacion') <!-- Incluye el modal de confirmación -->
    </head>

    <div class="container">
        <h1 class="title">
            {{ $accion === 'crear' ? 'Crear Usuario' : ($accion === 'editar' ? 'Editar Usuario' : 'Eliminar Usuario') }}
        </h1>

        <div class="form-container">
            <!-- Parte Izquierda: Formulario -->
            <div class="form-left">

                <!-- Formulario para crear o editar -->
                @if ($accion === 'crear' || $accion === 'editar')
                    <form id="crearUsuarioForm"
                        action="{{ $accion === 'crear' ? route('usuario.store') : route('usuario.update', $idUsuario) }}"
                        method="POST">
                        @csrf
                        @if ($accion === 'editar')
                            @method('PUT')
                        @endif

                        <div class="form-group">
                            <label for="nombre">Nombre</label>
                            <input type="text" id="nombre" name="nombre"
                                value="{{ old('nombre', $usuario->nombreUsuario ?? '') }}"
                                placeholder="Ingrese el nombre del Anfitrión" required>
                        </div>

                        <div class="form-group">
                            <label for="apPaternoUsuario">Apellido Paterno</label>
                            <input type="text" id="apPaternoUsuario" name="apPaternoUsuario"
                                value="{{ old('apPaternoUsuario', $usuario->apPaternoUsuario ?? '') }}"
                                placeholder="Ingrese el apellido paterno del Anfitrión" required>
                        </div>

                        <div class="form-group">
                            <label for="apMaternoUsuario">Apellido Materno</label>
                            <input type="text" id="apMaternoUsuario" name="apMaternoUsuario"
                                value="{{ old('apMaternoUsuario', $usuario->apMaternoUsuario ?? '') }}"
                                placeholder="Ingrese el apellido materno del Anfitrión">
                        </div>

                        <div class="form-group">
                            <label for="userUsuario">Nombre de Usuario</label>
                            <input type="text" id="userUsuario" name="userUsuario"
                                value="{{ old('userUsuario', $usuario->userUsuario ?? '') }}"
                                placeholder="Ingrese el nombre del usuario" required>
                        </div>

                        <div class="form-group">
                            <label for="contraseñaUsuario">Contraseña</label>
                            <input type="password" id="contraseñaUsuario" name="contraseñaUsuario"
                                @if ($accion === 'crear') placeholder="Ingrese una contraseña segura" required @endif>
                        </div>

                        <div class="form-group">
                            <label for="codigoUsuario">Código de Usuario</label>
                            <input type="text" id="codigoUsuario" name="codigoUsuario"
                                value="{{ old('codigoUsuario', $usuario->codigoUsuario ?? '') }}"
                                placeholder="Ingrese el codigo de usuario (8 digitos)" required>
                        </div>

                        <div class="form-group">
                            <label for="departamentoGeneral">Departamento</label>
                            <select id="departamentoGeneral" name="departamentoGeneral" class="form-control select2"
                                required
                                @if ($accion === 'editar' && $departamentoSeleccionado) data-departamento-seleccionado='@json($departamentoSeleccionado)' @endif>
                                <option value="" disabled>Seleccione un Departamento</option>
                            </select>
                        </div>



                        <div class="form-group">
                            <label for="rol">Rol</label>
                            <select id="rol" name="rol" class="form-control select2" required>
                                <option value="" disabled selected>Seleccione un Rol</option>
                                <!-- Usamos value vacío -->
                                @foreach ($roles as $rol)
                                    <option value="{{ $rol->idRol }}"
                                        {{ old('rol', $usuario->roles_idRol ?? '') == $rol->idRol ? 'selected' : '' }}>
                                        {{ $rol->nombreRol }}
                                    </option>
                                @endforeach
                            </select>
                        </div>

                        <div id="accesos">
                            <div class="form-group">
                                <label class="switch">
                                    <input type="checkbox" id="toggleSwitch">
                                    <span class="slider"></span>
                                </label>
                                Accesos
                            </div>
                            <div class="form-row hidden-event-programated" id="eventoProgramado">
                                <div class="form-group" id="unidadesCheckboxes">
                                    @foreach ($unidades as $unidad)
                                    @if($unidadId !== $unidad->idUnidad)
                                        <div class="form-check">
                                            <input class="form-check-input" type="checkbox" name="unidades[]"
                                            value="{{ $unidad->idUnidad }}" id="unidad_{{ $unidad->idUnidad }}" 
                                            @if ($accion === 'editar' && in_array($unidad->idUnidad, $unidadesUsuario))
                                            checked
                                            @endif
                                            >
                                            <label class="form-check-label" for="unidad_{{ $unidad->idUnidad }}">
                                                {{ $unidad->nombreUnidad }}
                                            </label>
                                        </div>
                                        @endif
                                    @endforeach
                                </div>
                            </div>
                            <input class="form-check-input" type="hidden" name="activeAccess" id="activeAccess"
                            value="{{ $accion === 'editar' && !empty($unidadesUsuario) ? '1' : '0' }}">
                        </div>


                        <div class="button-container">
                            <button type="button" class="abrirModal btn btn-primary"
                                data-formulario="crearUsuarioForm">
                                {{ $accion === 'crear' ? 'Crear' : 'Actualizar' }}
                            </button>
                        </div>
                    </form>

                    <!-- Formulario para eliminar usuario -->
                @elseif($accion === 'eliminar')
                    <form id="eliminarUsuarioForm" action="{{ route('usuario.destroy', $idUsuario) }}" method="POST">
                        @csrf
                        @method('DELETE')
                        <div class="form-group">
                            <label><b>Nombre:</b></label>
                            <p>{{ $usuario->nombreUsuario }}</p>
                        </div>
                        <div class="form-group">
                            <label><b>Apellido Paterno:</b></label>
                            <p>{{ $usuario->apPaternoUsuario }}</p>
                        </div>
                        <div class="form-group">
                            <label><b>Apellido Materno:</b></label>
                            <p>{{ $usuario->apMaternoUsuario }}</p>
                        </div>
                        <div class="form-group">
                            <label><b>Nombre de Usuario:</b></label>
                            <p>{{ $usuario->userUsuario }}</p>
                        </div>
                        <div class="form-group">
                            <label><b>Departamento:</b></label>
                            <p>{{ $usuario->departamento->nombre_departamento ?? 'Sin Departamento' }}</p>
                        </div>
                        <div class="form-group">
                            <label><b>Rol:</b></label>
                            <p>{{ $usuario->rol->nombreRol ?? 'Sin Rol' }}</p>
                        </div>
                        <div class="form-group">
                            <label>¿Está seguro que desea eliminar este usuario?</label>
                        </div>
                        <div class="button-container">
                            <button type="button" class="abrirModal btn btn-primary"
                                data-formulario="eliminarUsuarioForm">Eliminar</button>
                        </div>
                    </form>
                @endif
            </div>

            <!-- Parte Derecha: Lista de Usuarios -->
            <div class="form-right">
                <div class="resultados {{ $usuarios->isEmpty() ? '' : 'active' }}">
                    @if ($usuarios->isEmpty())
                        <p class="infor"><i class="fa-solid fa-circle-info"></i> Por el momento no hay datos
                            registrados.</p>
                    @else
                        <p class="table-title">Usuarios Registrados</p>

                        <!-- Formulario de búsqueda -->
                        <form method="GET" action="{{ route('usuario.gestionar') }}" class="search-form">
                            <div class="search-container">
                                <input type="text" id="searchTermUsuario" name="searchTermUsuario"
                                    placeholder="Buscar por nombre, apellido, usuario, departamento o rol..."
                                    value="{{ request('searchTermUsuario') }}">
                                <button type="submit" class="crearticket">Buscar</button>
                            </div>
                        </form>

                        <div class="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Usuario</th>
                                        <th>Departamento</th>
                                        <th>Rol</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach ($usuarios as $usuario)
                                        <tr>
                                            <td>{{ $loop->iteration }}</td>
                                            <td>{{ $usuario->userUsuario }}</td>
                                            <td>{{ $usuario->departamento->nombre_departamento ?? 'Sin Departamento' }}
                                            </td>
                                            <td>{{ $usuario->rol->nombreRol ?? 'Sin Rol' }}</td>
                                            <td>
                                                <div class="icono-acciones">
                                                    <!-- Botón Editar -->
                                                    <a href="{{ route('usuario.edit', $usuario->idUsuario) }}"
                                                        class="edit-btn">
                                                        <i class="fa-solid fa-pen-to-square"></i>
                                                    </a>
                                                    <!-- Botón Eliminar -->
                                                    <a href="{{ route('usuario.confirmDelete', $usuario->idUsuario) }}"
                                                        class="delete-btn">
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
    @vite(['resources/js/busqueda.js', 'resources/js/abrirModal.js', 'resources/js/erroresFormulario.js', 'resources/js/permitirCaracter.js', 'resources/js/ticketsForm.js'])
</x-layout>
