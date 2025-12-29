<head>
    @vite(['resources/css/modalCodigoConfirmacion.css'])
</head>

<!-- MODAL CODIGO CONFIRMACION -->
<div class="contenedor-codigoConfirmacion" id="contenedor_codigoConfirmacion">
    <div class="confirmacion">
        <div class="contenedor-encabezado-codigoConfirmacion">
            <i class="fa-solid fa-circle-exclamation icono-emergente"></i>
            <p id="title">Ingresa tu código de acceso privado</p>
        </div>
        <div class="contenedor-codigo">
            <div class="codigo">
                <input class="input-codigo" type="text" name="codigoConfirmacion" id="codigoConfirmacion" placeholder="Ingrese su código privado">
            </div>
        </div>
        <div class="contenedor-recordatorio-codigoConfirmacion">
            <div class="mensajeAdvertencia" id="mensajeAdvertenciaCodigo">
            </div>
        </div>
        <div class="contenedor-btn-ingresarCodigo">
            <button id="cerrar_modalCodigoConfirmacion">Cancelar</button>
            <button id="aceptar" name="aceptar">Aceptar</button>
        </div>
    </div>
</div>

<!-- MODAL OK con mensaje dinámico -->
<div id="modalCodigoConfirmacion" class="modalCodigoConfirmacion" style="display: none;">
    <div class="confirmacion">
        <div class="contenedor-encabezado-codigoConfirmacion">
            <i class="fa-solid fa-circle-check icono-emergente"></i>
            <p>¡Genial!</p>
        </div>
        <!-- Aquí inyectamos el mensaje desde Laravel, pero el JavaScript lo maneja dinámicamente -->
        <p id="modalOkMensaje">{{ session('message')}}</p>
    </div>
</div>

<!-- MODAL ADVERTENCIA con mensajes dinámicos -->
<div class="contenedor-mensajeAdvertencia" id="modalAdvertencia">
    <div class="confirmacion"> <!-- Asegúrate de que este contenedor está presente -->
        <div class="contenedor-encabezado-codigoConfirmacion">
            <i class="fa-solid fa-circle-exclamation icono-emergente"></i>
            <p>Advertencia</p>
        </div>
        <div class="mensajeAdvertencia" id="mensajeAdvertencia">
            <!-- Aquí se mostrarán los errores del formulario -->
        </div>
        <div class="contenedor-btn-ingresarCodigo">
            <button id="cerrar_modalmensajeAdvertencia">Cerrar</button>
        </div>
    </div>
</div>




