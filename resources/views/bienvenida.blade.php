<x-layout>
    <x-menuModulos :modulos="$modulos" />

<head>
    @vite(['resources/css/bienvenida.css'])
</head>

    <div class="usuario-bienvenida">
        <img src="{{ asset('img/MundoImperial.png') }}" alt="">
        <p>¡Bienvenido(a) {{ $usuario->nombreUsuario }} {{ $usuario->apPaternoUsuario }}!</p>


   {{--      @if(Auth::user()->rol->nombreRol == 'Master')
            <p>Unidad Seleccionada: {{ $unidadSeleccionada }}</p>
        @endif --}}
    </div>
</x-layout>
