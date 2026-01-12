<!-- resources/views/auth/login.blade.php -->
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mi Customer Service</title>
    <link rel="icon" type="image/png" href="{{ asset('img/faviconMCS.png') }}">
    @vite(['resources/css/normalize.css', 'resources/css/global.css', 'resources/css/login.css'])
    
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
</head>
<body>
    <main>
        <div class="contenedor-general">
            <div class="contenedor-principal">
                <div class="contenedor-secundario">
                    <section class="contenedor1">
                        <div class="fondo-circular">
                            <img class="fondo-login" src="{{ asset('img/tres_propiedades-minimizado.jpg') }}" alt="">
                        </div>
                        <div class="logos">
                            <img src="{{ asset('img/pierre.png') }}" alt="">
                            <img src="{{ asset('img/princess.png') }}" alt="">
                            <img src="{{ asset('img/palacio.png') }}" alt="">
                        </div>
                    </section>
                    <section class="contenedor2">
                        <div class="contenido-encabezado-login">
                            <div>
                                <img src="{{ asset('img/Imagotipo.png') }}" alt="">
                            </div>
                        </div>
                        <form class="formulario" action="{{ url('/') }}" method="POST">
                            @csrf
                            <div class="contenedor-mensajeAdvertencia">
                                @if ($errors->any())
                                <div class="mensajeAdvertencia">
                                    {{ $errors->first() }}
                                </div>
                            @endif
                            </div>
                            <div class="caja-input">
                                <i class="fa-solid fa-user-tie icono"></i>
                                <input type="text" id="userUsuario" name="userUsuario" placeholder="Ingrese su usuario" value="{{ old('userUsuario') }}">
                                <label for="userUsuario">Nombre de usuario</label>
                            </div>
                            <div class="caja-input">
                                <i class="fa-solid fa-lock icono"></i>
                                <input type="password" id="contraseñaUsuario" name="contraseñaUsuario" placeholder="Ingrese su contraseña">
                                <label for="contraseñaUsuario">Contraseña</label>
                            </div>
                            <div class="recordar-olvideContra">
                                <a id="abrir_soporte">Olvidé mi contraseña</a>
                            </div>
                            <div class="contenedor-boton-login">
                                <button class="btn-login" type="submit">Ingresar</button>
                            </div>
                            <div class="contenedor-soporte" id="contenedor_soporte">
                                <div class="soporte">
                                    <div class="contenedor-encabezado-soporte">
                                        <i class="fa-solid fa-circle-info icono-emergente"></i>
                                        <h1>Estimado Usuario</h1>
                                        <p>
                                            Le informamos que para restablecer su contraseña, debe comunicarse con el Departamento de Calidad 
                                            mediante correo electrónico. Al enviar su mensaje, por favor indique su nombre de usuario, su unidad de negocio y la razón de su solicitud.
                                            <br><span class="saltoLinea">Le agradecemos su atención.</span>
                                        </p>
                                    </div>
                                    <button class="btn-contacto" id="cerrar_soporte">Cerrar</button>
                                </div>
                            </div>                            
                        </form>
                        <div class="version-text">Version: 2.0</div>
                    </section>
                </div>
            </div>
        </div>
    </main>
    @push('scripts')
    @vite(['resources/js/abrirSoporte.js'])
@endpush
@stack('scripts')
</body>
</html>
