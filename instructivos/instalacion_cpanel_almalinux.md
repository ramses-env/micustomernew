# Guía de Despliegue de Laravel en Producción (cPanel/WHM)

Este documento detalla la configuración de seguridad avanzada realizada para el proyecto **Mi Customer Service**, utilizando **PHP 8.4**, **Node.js 22** y **Composer** en un entorno **AlmaLinux 9**.

## 1. Arquitectura de Archivos Segura

Para proteger el código fuente y las variables de entorno (`.env`), se ha separado el núcleo de la aplicación de la carpeta pública.

- **Núcleo de la App (Privado):** `/home/pruebasonemimund/micustomer_app/`
- **Carpeta Web (Público):** `/home/pruebasonemimund/public_html/`

---

## 2. Configuración del Servidor (WHM/root)

### Instalación de Dependencias

Se instalaron los paquetes necesarios a través de EasyApache 4 y Terminal:

- **PHP 8.4:** Configurado como versión predeterminada para el dominio.
- **Node.js 22:** Instalado en `/opt/cpanel/ea-nodejs22/` y vinculado globalmente.
- **Composer:** Instalado globalmente en `/usr/local/bin/composer`.

### Binarios Globales (Symlinks)

Ejecutados para habilitar comandos en cualquier terminal:

```bash
ln -s /opt/cpanel/ea-nodejs22/bin/node /usr/bin/node
ln -s /opt/cpanel/ea-nodejs22/bin/npm /usr/bin/npm

```

---

## 3. Configuración de Puntos de Entrada

### `public_html/index.php`

Modificado para conectar con el núcleo externo:

```php
require __DIR__.'/../micustomer_app/vendor/autoload.php';
$app = require_once __DIR__.'/../micustomer_app/bootstrap/app.php';

```

### `micustomer_app/bootstrap/app.php`

Configurado para reconocer la ruta personalizada de `public_html`:

```php
->registered(function ($app) {
    $app->usePublicPath(realpath(base_path('../public_html')));
})

```

---

## 4. Seguridad y .htaccess

El archivo `.htaccess` en `public_html` combina el manejador de cPanel con reglas de endurecimiento:

```apache
# Manejador PHP 8.4 (cPanel)
<IfModule mime_module>
  AddHandler application/x-httpd-ea-php84 .php .php8 .phtml
</IfModule>

# Reglas de Laravel
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteRule ^ index.php [L]
</IfModule>

# Seguridad Headers
<IfModule mod_headers.c>
    Header always set Strict-Transport-Security "max-age=31536000"
    Header always set X-Frame-Options "DENY"
    Header set X-Content-Type-Options "nosniff"
</IfModule>

```

---

## 5. Mantenimiento y Optimización

Comandos ejecutados desde la terminal del usuario para asegurar el rendimiento:

1. **Limpieza de Caché:** `php artisan config:cache && php artisan route:cache`
2. **Permisos:** `chmod -R 775 storage bootstrap/cache`.
3. **Storage Link:** ```bash
   ln -s /home/pruebasonemimund/micustomer_app/storage/app/public /home/pruebasonemimund/public_html/storage

````


> **Nota sobre Advertencias de Consola:** Las alertas de _Tracking Prevention_ son causadas por el uso de Select2 mediante CDN externo. Para eliminarlas, se recomienda descargar las librerías localmente.

---

## 6. Configuración de Base de Datos y Variables

### Crear Base de Datos
1. En cPanel, ve a **MySQL® Database Wizard**.
2. Crea una nueva base de datos y un usuario.
3. Asigna **TODOS LOS PRIVILEGIOS** al usuario sobre la base de datos.
4. Anota el nombre **completo** (ej. `prefix_nombredb`) y el usuario.

### Configurar .env
Edita el archivo `/home/pruebasonemimund/micustomer_app/.env` con las credenciales:

```ini
APP_NAME="Mi Customer Service"
APP_ENV=production
APP_DEBUG=false
APP_URL=https://micustomerservice.ivanmjaramillo.cloud

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=pruebasonemimund_nombre_db
DB_USERNAME=pruebasonemimund_usuario
DB_PASSWORD=tu_password_segura
````

### Migrar Base de Datos

Ejecuta la migración inicial desde la terminal:

```bash
cd /home/pruebasonemimund/micustomer_app
/usr/local/bin/php artisan migrate --force
```

---

## 7. Automatización (Cron Jobs)

Para que funcionen las tareas programadas de Laravel, debes configurar el Cron en cPanel.

1. Ve a **Cron Jobs** en cPanel.
2. En "Common Settings", selecciona **"Once Per Minute"** (`* * * * *`).
3. Agrega el siguiente comando:

```bash
/usr/local/bin/php /home/pruebasonemimund/micustomer_app/artisan schedule:run >> /dev/null 2>&1
```

---

## 8. Respaldos Automáticos de Base de Datos

Hemos incluido un script personalizado `scripts/db_manager.js` que puede automatizar los respaldos.

### Opción A: Respaldo Manual via Script

Puedes ejecutar el gestor interactivo desde la terminal cuando lo necesites:

```bash
cd /home/pruebasonemimund/micustomer_app
node scripts/db_manager.js
```

### Opción B: Respaldo Automático (Cron)

Para programar un respaldo diario a medianoche, agrega un nuevo Cron Job:

**Comando:**

```bash
# Este comando ejecuta el backup sin interactividad
cd /home/pruebasonemimund/micustomer_app && node scripts/db_manager.js --backup >> /dev/null 2>&1
```

_(Nota: Asegúrate de que `db_manager.js` soporte un argumento `--backup` o similar para modo no interactivo si lo vas a poner en el Cron. Si no, usa la herramienta nativa de **cPanel > Backup Wizard**)._
