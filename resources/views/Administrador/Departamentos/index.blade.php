<x-layout>

    <head>
        @vite(['resources/css/accionesAdmin.css', 'resources/css/global.css'])
        @include('components.modalCodigoConfirmacion')
    </head>

    <div class="container">
        <h1 class="title">
            {{ $accion === 'crear' ? 'Crear Departamento' : ($accion === 'editar' ? 'Editar Departamento' : 'Eliminar Departamento') }}
        </h1>

        <div class="form-container">
            <div class="form-left">
                @if (Session::has('error'))
                    <div class="alert-error alert-danger">
                        <input type="hidden" id="errorMssg" value="{{ Session::get('error') }}">
                    </div>
                @endif

                @if ($accion === 'crear' || $accion === 'editar')
                    <form id="crearDepartamentoForm"
                        action="{{ $accion === 'crear' ? route('departamento.store') : route('departamento.update', $idDepartamento) }}"
                        method="POST">
                        @csrf
                        @if ($accion === 'editar')
                            @method('PUT')
                        @endif

                        <div class="form-group">
                            <label for="nombre_departamento">Nombre del Departamento</label>
                            <input type="text" id="nombre_departamento" name="nombre_departamento"
                                class="form-control"
                                value="{{ old('nombre_departamento', $departamento->nombre_departamento ?? '') }}"
                                placeholder="Ingrese el nombre del departamento" required>
                        </div>

                        @if ($accion === 'crear')
                            <div class="form-group">
                                <label>¿El departamento manejará el módulo de tickets?</label>
                                <div class="tipo">
                                    <input type="radio" name="tipoDepartamento" id="utilizaTicket"
                                        value="utilizaTicket"
                                        {{ old('tipoDepartamento') == 'utilizaTicket' ? 'checked' : '' }}>
                                    <label for="utilizaTicket">
                                        <span class="radio-button"><i
                                                class="fa-solid fa-check icono-check"></i></span>Sí
                                    </label>

                                    <input type="radio" name="tipoDepartamento" id="noUtilizaTicket"
                                        value="noUtilizaTicket"
                                        {{ old('tipoDepartamento') == 'noUtilizaTicket' ? 'checked' : '' }}>
                                    <label for="noUtilizaTicket">
                                        <span class="radio-button"><i
                                                class="fa-solid fa-check icono-check"></i></span>No
                                    </label>
                                </div>
                            </div>
                        @endif

                        <div class="button-container">
                            <button type="submit" class="abrirModal btn btn-primary"
                                data-formulario="crearDepartamentoForm">
                                {{ $accion === 'crear' ? 'Crear' : 'Actualizar' }}
                            </button>
                        </div>
                    </form>
                @elseif($accion === 'eliminar')
                    <form id="eliminarDepartamentoForm" action="{{ route('departamento.destroy', $idDepartamento) }}"
                        method="POST">
                        @csrf
                        @method('DELETE')

                        <div class="form-group">
                            <label><b>Nombre del Departamento:</b></label>
                            <p>{{ $departamento->nombre_departamento }}</p>
                        </div>

                        <div class="alert alert-warning">¿Está seguro que desea eliminar este departamento?</div>

                        <div class="button-container">
                            <button type="submit" class="abrirModal btn btn-danger"
                                data-formulario="eliminarDepartamentoForm" data-id={{$idDepartamento}}>
                                Eliminar Departamento
                            </button>
                        </div>
                    </form>
                @endif
            </div>

            <div class="form-right">
                <div class="resultados {{ $departamentos->isEmpty() ? '' : 'active' }}">
                    @if ($departamentos->isEmpty())
                        <p class="infor"><i class="fa-solid fa-circle-info"></i> Por el momento no hay departamentos
                            registrados.</p>
                    @else
                        <p class="table-title">Departamentos Registrados</p>
                        <div class="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Nombre Departamento</th>
                                        <th>General</th>
                                        <th>Tickets</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach ($departamentos as $index => $departamento)
                                        <tr>
                                            <td>{{ $index + 1 }}</td>
                                            <td>{{ $departamento->nombre_departamento }}</td>
                                            <td>
                                                <i class="fa-solid fa-check"></i>
                                            </td>
                                            <td>
                                                @if ($departamento->tieneTicket)
                                                    <i class="fa-solid fa-check"></i>
                                                @endif
                                            </td>
                                            <td>
                                                <div class="icono-acciones">
                                                    <a href="{{ route('departamento.edit', ['id_departamento' => $departamento->id_departamento]) }}"
                                                        class="edit-btn">
                                                        <i class="fa-solid fa-pen-to-square"></i>
                                                    </a>
                                                    <a href="{{ route('departamento.confirmDelete', ['id_departamento' => $departamento->id_departamento]) }}"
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

    @vite(['resources/js/busqueda.js', 'resources/js/abrirModal.js', 'resources/js/erroresFormulario.js', 'resources/js/permitirCaracter.js'])

</x-layout>
