<x-layout>
    <head>
        @vite(['resources/css/unidadNegocio.css'])
    </head>
    <section class="contenedor-general-unidades">
        <div class="contenedor-encabezado-unidadesNegocio">
            <div class="contenedor-titulo-unidadesNegocio">
                <h1>Unidades de negocio</h1>
            </div>
        </div>
        <div class="contenedor-unidades">
            @if($unidades->isEmpty())
                <h3 align="center">Sin registros que mostrar</h3>
            @else
                @foreach ($unidades as $unidad)
                    <div class="unidad">
                        <form class="contenido-unidad" method="POST" action="{{ route('selectUnidad') }}">
                            @csrf
                            <input type="hidden" name="idUnidad" value="{{ $unidad->idUnidad }}">
                            <button type="submit" class="unidad-button">
                                @if($unidad->logo)
                                    <img src="{{ asset('storage/' . $unidad->logo) }}" alt="Logo de {{ $unidad->nombreUnidad }}" class="unidad-logo">
                                @else
                                    <i class="fa-solid fa-landmark"></i>
                                @endif
                            </button>
                        </form>
                    </div>
                @endforeach
            @endif
        </div> 
    </section>
</x-layout>
