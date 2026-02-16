<!-- resources/views/auth/login.blade.php -->
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mi Customer Service</title>
    <link rel="icon" type="image/png" href="{{ asset('img/faviconMCS.png') }}">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/select2/4.0.13/css/select2.min.css" rel="stylesheet" />
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.5.1/jquery.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/select2/4.0.13/js/select2.min.js"></script>
    
    <meta name="csrf-token" content="{{ csrf_token() }}">
    @vite(['resources/css/normalize.css', 'resources/css/global.css', 'resources/css/login.css','resources/css/modalCodigoConfirmacion.css','resources/js/abrirOpcionesAdmin.js','resources/js/menuHamburguesa.js'])
</head>
<body>
    <header>
        <div class="contenedor-header">
            <div class="logo-left">
                <a href="{{ request()->is('unidadNegocio') || request()->is('crearUnidad') ? '#' : route('bienvenida') }}">
                <img src="{{ asset('img/Logotipo.svg') }}" alt="Logotipo">
            </a>
            </div>
            <div class="logo-header">
                <div class="contenido-header"> 
                        <img src="{{ asset('img/MundoImperial.png') }}" alt="Left Logo" class="left-logo-image">
                </div>
            </div>
    
            @php
    Log::info('Valor de nombreUnidad desde la sesión:', ['nombreUnidad' => Session::get('nombreUnidad')]);
@endphp
            <div class="usuario-header">
                <p id="nombreUnidad">
                    @php
                        $rol = Auth::user()->rol->nombreRol;
                        $sessionUnidad = Session::get('nombreUnidad');
                        $hasUnities = Session::get('hasUnities');
                    @endphp
                  {{ $sessionUnidad ?? '--' }}  
                </p>                                
                <p id="nombreDepartamento">{{ Auth::user()->departamentoGeneral->departamento->nombre_departamento ?? '--' }}</p>
                <p id="nombreUsuario">{{ Auth::user()->nombreUsuario }} {{ Auth::user()->apPaternoUsuario }}</p>
    
                <div class="menudesplegable">
                    <i class="fa-solid fa-gear" id="gear-icon"></i>
                    <div class="menudesplegable-contenido" id="menudesplegable-menu">
                        @if(in_array(Auth::user()->rol->nombreRol, ['Master', 'Administrador']) )
                            @unless(request()->is('unidadNegocio') || request()->is('crearUnidad'))
                                <a href="{{ route('bienvenida') }}" class="separadormd"><i class="fa-solid fa-house"></i>Inicio</a>
                                
                                @if(Auth::user()->rol->nombreRol === 'Master' || (Auth::user()->rol->nombreRol === 'Administrador' && $hasUnities))
                                    <a href="{{ route('unidadNegocio') }}"><i class="fa-solid fa-building fa-fw"></i>Cambiar unidad</a>
                                @endif

                                @php
                                    Log::info('Rol del usuario:', ['rol' => Auth::user()->rol->nombreRol]);
                                    Log::info('Departamento del usuario:', ['departamento' => Auth::user()->departamentoGeneral->departamento->nombre_departamento ?? '--']);
                                    Log::info('Unidad desde la sesión:', ['nombreUnidad' => Session::get('nombreUnidad')]);
                                    Log::info('Unidad del usuario:', ['nombreUnidad' => Auth::user()->unidad->nombreUnidad ?? '--']);
                                @endphp

                                <a href="{{ route('usuario.gestionar') }}"><i class="fa-solid fa-users fa-fw"></i>Usuarios</a>
                                <a href="{{ route('etiqueta.gestionar') }}"><i class="fa-solid fa-tags fa-fw"></i>Etiquetas</a>
                                <a href="{{ route('departamento.gestionar') }}"><i class="fa-solid fa-sitemap fa-fw"></i>Departamentos</a>
                                <a href="{{ route('AreaLugar.gestionar') }}"><i class="fa-solid fa-map-location-dot fa-fw"></i>Habitación / Lugar</a>
                                <a href="{{ route('presupuesto.gestionar') }}"><i class="fa-solid fa-money-bill-wave fa-fw"></i>Presupuesto</a>
                            @else
                                @if(Auth::user()->rol->nombreRol === 'Master')
                                    <a href="{{ route('unidad.gestionar') }}"><i class="fa-solid fa-city fa-fw"></i>Gestionar unidades</a>
                                @endif
                            @endunless
                        @elseif($hasUnities)    
                        <a href="{{ route('unidadNegocio') }}"><i class="fa-solid fa-building fa-fw"></i>Cambiar unidad</a>
                        @endif
                        <a href="{{ route('logout') }}" class="separadormd"><i class="fa-solid fa-right-from-bracket"></i> Cerrar sesión</a>
                    </div>
                </div>
            </div>
        </div>
        <div id="loader" class="loader">
            <div class="circle-container">
                <div class="circle"></div>
                <div class="circle"></div>
                <div class="circle"></div>
            </div>
            <p>Cargando...</p>
        </div>
    </header>   
    <main>
        {{$slot}}
        @stack('scripts')
    </main>
</body>
</html>
