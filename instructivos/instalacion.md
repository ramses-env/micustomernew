Esta es la **Guía Definitiva de Instalación y Despliegue** para tu proyecto Laravel en **FASTPANEL**, consolidando todas las soluciones técnicas que aplicamos para PHP 8.4, Git SSH, y la gestión de la base de datos.

---

# 🚀 Guía Definitiva: Laravel en FASTPANEL (PHP 8.4)

## 1. Configuración de Acceso (Git SSH)

Para evitar errores de autenticación y no usar contraseñas en el servidor.

1. **Generar llave SSH en el VPS:**

```bash
ssh-keygen -t ed25519 -C "tu-email@ejemplo.com"

```

_(Presiona Enter a todo para dejarla sin contraseña)_. 2. **Vincular con GitHub:**

- Ver clave pública: `cat ~/.ssh/id_ed25519.pub`.
- Copia el código y pégalo en: **GitHub > Settings > SSH and GPG keys > New SSH Key**.

---

## 2. Despliegue Inicial (Clonación Forzada)

Utiliza estos comandos si la carpeta del sitio ya contiene archivos por defecto de FASTPANEL:

```bash
cd /var/www/micustomerservice.ivanmjaramillo.cloud
git init
git remote add origin git@github.com:ivanmelo47/customer_service.git
git fetch
git checkout -t origin/main -f

```

---

## 3. Instalación con PHP 8.4 (Binarios FASTPANEL)

Es obligatorio usar la ruta del binario de FASTPANEL para asegurar la compatibilidad con PHP 8.4.

1. **Instalar dependencias de PHP:**

```bash
/opt/php84/bin/php /usr/local/bin/composer install --no-dev --optimize-autoloader

```

2. **Configurar Variables de Entorno:**

```bash
cp .env.example .env

```

- **Importante:** Edita el `.env` con los datos de la tarjeta azul **Database** de FASTPANEL.

3. **Inicializar Laravel:**

```bash
/opt/php84/bin/php artisan key:generate
/opt/php84/bin/php artisan storage:link

```

---

## 4. Base de Datos y Frontend

1. **Instalar dependencias de Node:**

```bash
npm install

```

2. **Poblar Base de Datos (Script Personalizado):**

```bash
node scripts/migrate_db.js

```

3. **Compilar Assets:**

```bash
npm run build

```

---

## 5. Configuración del Servidor Web (Nginx)

Para que el sitio cargue correctamente, el directorio raíz debe ser la carpeta `/public`.

1. En FASTPANEL, ve a **Site Settings > Manual Settings**.
2. Ajusta la línea del **Root Path** para que termine en `/public`:

```nginx
set $root_path /var/www/micustomerse_usr/data/www/micustomerservice.ivanmjaramillo.cloud/public;

```

---

## 6. Mantenimiento y Actualizaciones

Aplica estos comandos cada vez que realices un `git pull`:

```bash
# 1. Bajar cambios (Si hay error de archivos locales, usar: git stash && git pull)
git pull origin main

# 2. Actualizar PHP y Base de Datos
/opt/php84/bin/php /usr/local/bin/composer install --no-dev
/opt/php84/bin/php artisan migrate --force

# 3. Refrescar Frontend y Caché
npm run build
/opt/php84/bin/php artisan optimize

```

---

## 7. Resolución de Conflictos Comunes

- **Error "beyond a symbolic link":** Si `git stash` falla, elimina el enlace temporalmente: `rm public/storage`, ejecuta el stash/pull y restáuralo con `php artisan storage:link`.
- **Permisos de Carpeta:** Si recibes un error 500, ajusta los permisos:
  `sudo chown -R $USER:www-data storage bootstrap/cache`
  `sudo chmod -R 775 storage bootstrap/cache`

---

**¿Deseas que configuremos ahora el Cron Job para automatizar las tareas de Laravel?**
