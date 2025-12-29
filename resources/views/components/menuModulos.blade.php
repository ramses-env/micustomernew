<!-- resources/views/components/menuModulos.blade.php -->

<head>
    @vite(['resources/css/menuModulos.css'])
</head>


<div class="contenedor-modulos" id="contenedor-modulos">
    <button class="menu-hamburguesa"><i class='fas fa-bars'></i> Menu</button>
    <div class="modulos">
        @foreach ($modulos as $modulo)
            @if ($modulo['name'] === 'Lost & Found')
                @if (
                    Auth::user()->departamento->nombre_departamento === 'Recepción' ||
                    session('rol') === 'Administrador' ||
                    session('rol') === 'Master' ||
                    Auth::user()->departamento->nombre_departamento === 'Talento Humano' ||
                    Auth::user()->departamento->nombre_departamento === 'Ama de Llaves'
                )
                    <div class="modulo-individual" data-href="{{ route($modulo['route']) }}">
                        <i class="fa-solid {{ $modulo['icon'] }}"></i>
                        <a href="{{ route($modulo['route']) }}">
                            <p>{{ $modulo['name'] }}</p>
                        </a>
                    </div>
                @endif
            @else
                <div class="modulo-individual" data-href="{{ route($modulo['route']) }}">
                    <i class="fa-solid {{ $modulo['icon'] }}"></i>
                    <p>{{ $modulo['name'] }}</p>
                </div>
            @endif
        @endforeach
    </div>
    @push('scripts')
        @vite(['resources/js/layout/menu.js'])
    @endpush
</div>
