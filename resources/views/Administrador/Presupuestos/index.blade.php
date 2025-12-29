<x-layout>
    <head>
        @vite(['resources/css/accionesAdmin.css', 'resources/css/global.css'])
        @include('components.modalCodigoConfirmacion') <!-- Incluye el modal de confirmación -->
    </head>

    <div class="container">
        <h1 class="title">
            {{ $accion === 'crear' ? 'Asignar Presupuesto' : ($accion === 'editar' ? 'Editar Presupuesto' : 'Eliminar Presupuesto') }}
        </h1>

        <div class="form-container">
            <!-- Parte Izquierda: Formulario -->
            <div class="form-left">
                <!-- Formulario para crear o editar -->
                @if($accion === 'crear' || $accion === 'editar')
                    @if($accion === 'crear' && count($mesesDisponibles) > 0)
                        <!-- Formulario para crear presupuesto -->
                        <form id="crearPresupuestoForm" action="{{ route('presupuesto.store') }}" method="POST">
                            @csrf
                            <div class="form-group">
                                <label for="mesPresupuestoGlitch">Mes</label>
                                <select name="mesPresupuestoGlitch" id="mesPresupuestoGlitch" class="form-control select2" required>
                                    <option value="" disabled selected>Seleccione un mes</option>
                                    @foreach($mesesDisponibles as $mes)
                                        <option value="{{ $mes }}">{{ $mes }}</option>
                                    @endforeach
                                </select>
                            </div>

                            <div class="form-group">
                                <label for="cantidadPresupuestoGlitch">Cantidad de Presupuesto</label>
                                <input type="number" id="cantidadPresupuestoGlitch" name="cantidadPresupuestoGlitch" class="form-control" value="{{ old('cantidadPresupuestoGlitch') }}" step="0.01" min="0.01" placeholder="Ingrese la cantidad del presupuesto" required>
                            </div>

                            <div class="button-container">
                                <button type="submit" class="abrirModal btn btn-primary" data-formulario="crearPresupuestoForm">Asignar</button>
                            </div>
                        </form>
                    @elseif($accion === 'editar')
                        <!-- Formulario para editar presupuesto -->
                        <form id="editarPresupuestoForm" action="{{ route('presupuesto.update', $presupuesto->idPresupuestoGlitch) }}" method="POST">
                            @csrf
                            @method('PUT')

                            <div class="form-group">
                                <label for="mesPresupuestoGlitch">Mes</label>
                                <input type="text" id="mesPresupuestoGlitch" name="mesPresupuestoGlitch" class="form-control" value="{{ $presupuesto->mesPresupuestoGlitch }}" disabled>
                            </div>

                            <div class="form-group">
                                <label for="cantidadPresupuestoGlitch">Cantidad de Presupuesto</label>
                                <input type="number" id="cantidadPresupuestoGlitch" name="cantidadPresupuestoGlitch" class="form-control" value="{{ old('cantidadPresupuestoGlitch', $presupuesto->cantidadPresupuestoGlitch) }}" step="0.01" min="0.01" required>
                            </div>

                            <div class="button-container">
                                <button type="submit" class="abrirModal btn btn-primary" data-formulario="editarPresupuestoForm">Actualizar</button>
                                
                            </div>
                        </form>
                    @else
                        <!-- Mostrar mensaje cuando no hay meses disponibles -->
                        <p>No hay meses disponibles para asignar el presupuesto, ya se han asignado todos los presupuestos para este año.</p>
                    @endif

                <!-- Formulario para eliminar presupuesto -->
                @elseif($accion === 'eliminar')
                    <form id="eliminarPresupuestoForm" action="{{ route('presupuesto.destroy', $presupuesto->idPresupuestoGlitch) }}" method="POST">
                        @csrf
                        @method('DELETE')
                        
                        <div class="form-group">
                            <label><b>Mes:</b></label>
                            <p>{{ $presupuesto->mesPresupuestoGlitch }}</p>
                        </div>

                        <div class="form-group">
                            <label><b>Cantidad de Presupuesto:</b></label>
                            <p>${{ $presupuesto->cantidadPresupuestoGlitch }} MXN</p>
                        </div>

                        <div class="form-group">
                            <label>¿Está seguro que desea eliminar este presupuesto?</label>
                        </div>

                        <div class="button-container">
                            <button type="submit" class="abrirModal btn btn-primary" data-formulario="eliminarPresupuestoForm">Eliminar</button>
                        </div>
                    </form>
                @endif
            </div>

            <!-- Parte Derecha: Lista de Presupuestos -->
            <div class="form-right">
                <div class="resultados {{ $presupuestos->isEmpty() ? '' : 'active' }}">
                    @if($presupuestos->isEmpty())
                        <p class="infor"><i class="fa-solid fa-circle-info"></i> Por el momento no hay presupuestos registrados.</p>
                    @else
                        <p class="table-title">Presupuestos Registrados</p>
                        <div class="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Mes</th>
                                        <th>Año</th>
                                        <th>Cantidad</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach($presupuestos as $presupuesto)
                                        <tr>
                                            <td>{{ $loop->iteration }}</td>
                                            <td>{{ $presupuesto->mesPresupuestoGlitch }}</td>
                                            <td>{{ $presupuesto->añoPresupuestoGlitch }}</td>
                                            <td>${{ number_format($presupuesto->cantidadPresupuestoGlitch, 2) }}</td>
                                            <td>
                                                <div class="icono-acciones">
                                                    <!-- Botón Editar -->
                                                    <a href="{{ route('presupuesto.edit', $presupuesto->idPresupuestoGlitch) }}" class="edit-btn">
                                                        <i class="fa-solid fa-pen-to-square"></i>
                                                    </a>
                                                    <!-- Botón Eliminar -->
                                                    <a href="{{ route('presupuesto.confirmDelete', $presupuesto->idPresupuestoGlitch) }}" class="delete-btn">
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
