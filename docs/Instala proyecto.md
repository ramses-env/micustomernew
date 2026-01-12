# 📦 Instalación y uso de Composer con PHP 8.4 (FastPanel)

Esta documentación explica **cómo instalar y ejecutar Composer usando específicamente PHP 8.4** en un **VPS Ubuntu con FastPanel**, evitando conflictos con la versión PHP por defecto del sistema.

---

## 🧠 Consideraciones importantes

- FastPanel **NO instala PHP 8.4 como binario global** (`/usr/bin/php8.4` no existe)
- Composer siempre se ejecuta con el **PHP que lo invoca**
- Debes indicar explícitamente la ruta de PHP 8.4

---

## 🔍 Identificar la ruta correcta de PHP 8.4

Ejecuta:

```bash
whereis php
```

Salida típica en FastPanel:

```text
php: /usr/bin/php ... /opt/php84/bin/php
```

### ✅ PHP 8.4 (CLI)

```bash
/opt/php84/bin/php
```

Verificación:

```bash
/opt/php84/bin/php -v
```

Debe mostrar:

```text
PHP 8.4.x (cli)
```

---

## 📥 Instalación de Composer

### Opción 1: Instalar Composer de forma global (recomendado)

```bash
cd ~
/opt/php84/bin/php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
/opt/php84/bin/php composer-setup.php
sudo mv composer.phar /usr/local/bin/composer
rm composer-setup.php
```

Verificar:

```bash
/opt/php84/bin/php /usr/local/bin/composer --version
```

---

### Opción 2: Composer local por proyecto

Dentro del proyecto:

```bash
/opt/php84/bin/php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
/opt/php84/bin/php composer-setup.php
rm composer-setup.php
```

Esto crea:

```text
composer.phar
```

---

## ▶️ Uso correcto de Composer con PHP 8.4

### Composer global

```bash
/opt/php84/bin/php $(which composer) install
```

### Composer local

```bash
/opt/php84/bin/php composer.phar install
```

### Producción (recomendado)

```bash
/opt/php84/bin/php $(which composer) install \
  --no-dev \
  --optimize-autoloader
```

---

## ⚙️ Alias recomendado (opcional)

Para simplificar comandos:

```bash
nano ~/.bashrc
```

Agregar:

```bash
alias php84="/opt/php84/bin/php"
alias composer84="/opt/php84/bin/php $(which composer)"
```

Aplicar:

```bash
source ~/.bashrc
```

Uso:

```bash
php84 -v
composer84 install
```

---

## ❌ Errores comunes

### `php8.4: command not found`

FastPanel no instala PHP como binario global.

✔ Usa siempre:

```bash
/opt/php84/bin/php
```

---

### `Your PHP version does not satisfy`

Causa:

- Composer se ejecutó con `/usr/bin/php`

Solución:

- Ejecutar Composer explícitamente con PHP 8.4

---

## ✅ Buenas prácticas

- No cambiar el PHP global del sistema
- No usar `php.exe` (solo Windows)
- Usar siempre el PHP CLI correcto
- No ejecutar Composer como `root`

---

## 🏁 Conclusión

En FastPanel, **Composer funciona correctamente con PHP 8.4** siempre que se invoque usando:

```bash
/opt/php84/bin/php
```

Esto garantiza compatibilidad, estabilidad y un entorno de producción seguro.

---

📅 Última actualización: 2026
