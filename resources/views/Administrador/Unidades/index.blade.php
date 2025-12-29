<x-layout>
    <head>
        @vite(['resources/css/accionesAdmin.css', 'resources/css/global.css'])
        @include('components.modalCodigoConfirmacion')
    </head>

    <div class="container">
        <h1 class="title">
            {{ $accion === 'crear' ? 'Crear Unidad' : ($accion === 'editar' ? 'Editar Unidad' : 'Eliminar Unidad') }}
        </h1>

        <div class="form-container">
            
            <div class="form-left">
                <!-- Formulario para crear o editar unidad -->
                @if ($accion === 'crear' || $accion === 'editar')
                    <form id="crearUnidadForm" action="{{ $accion === 'crear' ? route('unidad.store') : route('unidad.update', ['idUnidad' => $unidad->idUnidad]) }}" method="POST" enctype="multipart/form-data">
                        @csrf
                        @if($accion === 'editar') @method('PUT') @endif
                        
                        <div class="form-group">
                            <label for="nombreUnidad">Nombre de la unidad</label>
                            <input type="text" name="nombreUnidad" id="nombreUnidad" value="{{ old('nombreUnidad', $unidad->nombreUnidad ?? '') }}" placeholder="Ingrese el nombre de la unidad" required>
                        </div>

                        <div class="form-group">
                            <label for="logo">Logo actual:</label>
                            @if($accion === 'editar' && $unidad->logo)
                                <div class="current-logo">
                                    <img src="{{ asset('storage/' . $unidad->logo) }}" alt="Logo de la unidad">
                                </div>
                            @endif
                            <input type="file" name="logo" id="logo" accept="image/*">
                        </div>

                        <div class="button-container">
                            <button type="submit" class="abrirModal btn btn-primary" data-formulario="crearUnidadForm">
                                {{ $accion === 'crear' ? 'Crear Unidad' : 'Actualizar Unidad' }}
                            </button>
                        </div>
                    </form>
                @endif

                <!-- Formulario para eliminar unidad -->
                @if ($accion === 'eliminar' && isset($unidad))
                    <form id="eliminarUnidadForm" action="{{ route('unidad.destroy', ['idUnidad' => $unidad->idUnidad]) }}" method="POST">
                        @csrf
                        @method('DELETE')
                        <div class="form-group">
                            <label><b>Nombre de la Unidad:</b></label>
                            <p>{{ $unidad->nombreUnidad }}</p>
                        </div>
                        <div class="form-group">
                            <label>¿Está seguro que desea eliminar esta unidad?</label>
                        </div>
                        <div class="button-container">
                            <button type="submit" class="abrirModal btn btn-danger" data-formulario="eliminarUnidadForm">Eliminar</button>
                        </div>
                    </form>
                @endif
            </div>

            <!-- Parte derecha: tabla de unidades -->
            <div class="form-right">
                <!-- Tabla de Unidades -->
                <div class="resultados" id="tablaUnidades">
                    <p class="table-title">Unidades Registradas</p>
                    <div class="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Nombre de la Unidad</th>
                                    <th>Logo</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                @if(isset($unidades) && $unidades->isNotEmpty())
                                    @foreach($unidades as $unidad)
                                        <tr>
                                            <td>{{ $loop->iteration }}</td>
                                            <td>{{ $unidad->nombreUnidad }}</td>
                                            <td>
                                                @if($unidad->logo)
                                                <i class="fa-solid fa-check"></i>
                                                @else
                                                    Sin logo
                                                @endif
                                            </td>
                                            <td>
                                                <div class="icono-acciones">
                                                    <a href="{{ route('unidad.edit', ['idUnidad' => $unidad->idUnidad]) }}" class="edit-btn">
                                                        <i class="fa-solid fa-pen-to-square"></i>
                                                    </a>
                                                    <a href="{{ route('unidad.confirmDelete', ['idUnidad' => $unidad->idUnidad]) }}" class="delete-btn">
                                                        <i class="fa-solid fa-delete-left"></i>
                                                    </a>
                                                </div>
                                            </td>
                                        </tr>
                                    @endforeach
                                @else
                                    <tr>
                                        <td colspan="4" align="center">No hay unidades registradas</td>
                                    </tr>
                                @endif

                            </tbody>
                        </table>
                    </div>                    
                </div>
            </div>
        </div>
    </div>

    @vite(['resources/js/abrirModal.js', 'resources/js/erroresFormulario.js','resources/js/permitirCaracter.js'])
</x-layout>
