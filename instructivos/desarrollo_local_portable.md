# 🛠️ Guía de Desarrollo Local Portable (Windows)

Este proyecto está configurado para ser **autocontenido**. Incluye su propia versión de **PHP 8.4** para evitar conflictos con otras versiones instaladas en tu sistema y asegurar que todos los desarrolladores usen exactamente el mismo entorno.

---

## 📋 Requisitos Previos

Únicamente necesitas tener instalado **Node.js** en tu sistema, ya que utilizamos Node como lanzador de los scripts de utilidad.

---

## 🚀 Comandos Principales

Hemos creado scripts ("wrappers") en la carpeta `scripts/` para facilitar el uso de las herramientas de PHP sin necesidad de configurar variables de entorno globales.

### 1. Gestión de Dependencias (Composer)

En lugar de usar `composer install` directamente, usa nuestro script, el cual descargará `composer.phar` automáticamente si no existe y lo ejecutará con el PHP local.

- **Instalar dependencias:**

  ```bash
  node scripts/run-composer.js install
  ```

- **Agregar un paquete:**

  ```bash
  node scripts/run-composer.js require nombre/paquete
  ```

- **Cualquier otro comando:**
  Simplemente reemplaza `composer` por `node scripts/run-composer.js`.

### 2. Ejecutar el Servidor (Laravel)

Para levantar el servidor de desarrollo (`php artisan serve`):

```bash
node scripts/run-laravel.js
```

Esto iniciará el servidor en `http://127.0.0.1:8000`.

---

## ⚙️ Configuración Avanzada

### ¿Dónde está PHP?

El ejecutable de PHP se encuentra en la carpeta:
`./php_8.4/php.exe`

### Extensiones de PHP

Si necesitas habilitar o deshabilitar extensiones (como `gd`, `intl`, `openssl`), debes editar el archivo:
`./php_8.4/php.ini`

**Extensiones ya habilitadas:**

- `openssl` (Seguridad/HTTPS)
- `fileinfo` (Manejo de archivos)
- `pdo_mysql` (Base de datos MySQL)
- `curl` (Peticiones HTTP)
- `gd` (Procesamiento de imágenes)
- `intl` (Internacionalización)
- `exif` (Metadatos de imágenes)

---

## ⚠️ Solución de Problemas

**Error: "Call to undefined function..."**

1. Verifica que la extensión necesaria esté habilitada en `./php_8.4/php.ini` (sin el `;` al inicio).
2. **Reinicia el servidor** (`Ctrl + C` y vuelve a correr `node scripts/run-laravel.js`) para aplicar los cambios.
