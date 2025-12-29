# Gestión de Base de Datos

Este documento describe los scripts y procedimientos para administrar la base de datos del proyecto **Customer Service**.

## Requisitos Previos

Antes de ejecutar cualquier script, asegúrate de tener el archivo `.env` configurado correctamente con las credenciales de la base de datos y el **Token Maestro** de seguridad.

### Configuración del Token Maestro

Para evitar eliminaciones o sobrescrituras accidentales, los scripts solicitan un token de seguridad. Añade la siguiente línea a tu archivo `.env`:

```env
TOKEN_MAESTRO=140735ABCD@
```

> **NOTA:** Sin este token, los scripts de limpieza y migración **no se ejecutarán**.

---

## Scripts Disponibles

Los scripts se encuentran en la carpeta `scripts/` y se ejecutan con Node.js.

### 1. Limpiar Base de Datos (`wipe_db.js`)

Este script **elimina todas las tablas** de la base de datos configurada. Úsalo cuando necesites reiniciar el entorno completamente.

**Comando:**

```bash
node scripts/wipe_db.js
```

**Flujo:**

1. Pregunta de confirmación: "¿Estás seguro...? (y/n)".
2. Si respondes 'y', solicita el `TOKEN_MAESTRO`.
3. Si el token es correcto, deshabilita la verificación de claves foráneas.
4. Elimina todas las tablas presentes.
5. Rehabilita las claves foráneas.

### 2. Migrar Base de Datos (`migrate_db.js`)

Este script importa el esquema y los datos desde un archivo SQL y luego marca las migraciones como completadas.

**Archivos fuente:**

- `base_datos/base_datos.sql`: El volcado principal de la base de datos (estructura y datos).
- `base_datos/migrations_seed.sql`: Inserciones para la tabla `migrations` (para sincronizar con Laravel).

**Comando:**

```bash
node scripts/migrate_db.js
```

**Flujo:**

1. Pregunta de confirmación: "¿Estás seguro...? (y/n)".
2. Si respondes 'y', solicita el `TOKEN_MAESTRO`.
3. Si el token es correcto, conecta a la base de datos.
4. Ejecuta el contenido de `base_datos.sql`.
5. Ejecuta el contenido de `migrations_seed.sql`.
6. Reporta el número de sentencias ejecutadas.

---

## Flujo de Trabajo Recomendado (Reset Total)

Para reiniciar la base de datos desde cero y dejarla lista para el desarrollo, ejecuta los comandos en este orden:

1. **Limpiar:** `node scripts/wipe_db.js`
2. **Migrar:** `node scripts/migrate_db.js`

---

## 3. Respaldo de Base de Datos

Para generar una copia de seguridad completa (estructura + datos) de la base de datos actual.

### Script de Respaldo

### Script de Gestión (Respaldo y Restauración)

El script `scripts/db_manager.js` ofrece un **menú interactivo** para administrar tu base de datos.

1. **Ejecución**:
   ```bash
   node scripts/db_manager.js
   ```
2. **Opciones**:
   - **Opción 1:** Crea un respaldo `.sql` con fecha/hora actual.
   - **Opción 2:** Muestra una lista de los respaldos disponibles y te permite elegir uno para restaurar. (Requiere `TOKEN_MAESTRO`).
