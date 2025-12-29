<!-- resources/views/components/status.blade.php -->
<head>
    @vite(['resources/css/estatus.css'])
</head>

<div class="status-container">

    <!-- Total: Depende del contexto, muestra el total de Glitches, Objetos (LyF) o Tickets -->
    <div class="status-item" id="total" data-state="{{ $context == 'glitch' ? 'Pendiente,Completado' : ($context == 'LyF' ? 'Pendiente,Completado,Vencido' : 'Pendiente,En progreso,Retrasado,Completado,Cerrado')}}">
        <span class="status-name nombre-ticket" >
            Total {{ $context == 'glitch' ? 'Glitches' : ($context == 'LyF' ? 'Objetos' : 'Tickets') }}
        </span>
        <span class="status-circle circulo-tickets">0</span>
    </div>

    <!-- Estado Pendiente: Se muestra en todos los contextos (Glitch, LyF, Tickets) -->
    <div class="status-item" id="pendiente" data-state="Pendiente">
        <span class="status-name nombre-pendiente">Pendiente</span>
        <span class="status-circle circulo-pendiente">0</span>
    </div>

    <!-- Estados específicos para Mantenimiento, TI y Tickets generales -->
    @if($context == 'ticketMantenimiento' || $context == 'ticketTi' || $context == 'tickets')
        <!-- Estado Retrasado: Solo para tickets de Mantenimiento, TI y Tickets generales -->
        <div class="status-item" id="retrasado" data-state="Retrasado">
            <span class="status-name nombre-retrasado">Retrasado</span>
            <span class="status-circle circulo-retrasado">0</span>
        </div>

        <!-- Estado En progreso: Solo se muestra para tickets de Mantenimiento, TI y Tickets generales -->
        <div class="status-item" id="enprogreso" data-state="En progreso">   
            <span class="status-name nombre-enprogreso">En progreso</span>
            <span class="status-circle circulo-enprogreso">0</span>
        </div>

        <!-- Estado Completado: Se muestra en todos los contextos (Glitch, LyF, Tickets) -->
        <div class="status-item" id="completado" data-state="Completado">   
            <span class="status-name nombre-completado">Completado</span>
            <span class="status-circle circulo-completado">0</span>
        </div>

        <!-- Estado Cerrado: Siempre al final para tickets de Mantenimiento, TI y Tickets generales -->
        <div class="status-item" id="cerrado" data-state="Cerrado">  
            <span class="status-name nombre-cerrado">Cerrado</span>
            <span class="status-circle circulo-cerrado">0</span>
        </div>

    @elseif($context == 'LyF')
        <!-- Estado Vencido: Solo se muestra en el contexto de Lost & Found (LyF) -->
        <div class="status-item" id="vencido" data-state="Vencido">
            <span class="status-name nombre-vencido">Vencido</span>
            <span class="status-circle circulo-vencido">0</span>
        </div>

        <!-- Estado Completado: También se muestra en LyF -->
        <div class="status-item" id="completado" data-state="Completado">
            <span class="status-name nombre-completado">Completado</span>
            <span class="status-circle circulo-completado">0</span>
        </div>

    @elseif($context == 'glitch')
        <!-- Estado Completado: También se muestra en Glitch -->
        <div class="status-item" id="completado" data-state="Completado">
            <span class="status-name nombre-completado">Completado</span>
            <span class="status-circle circulo-completado">0</span>
        </div>
    @endif
</div>
