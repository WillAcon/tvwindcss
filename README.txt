
# 🧩 Theme Drupal 11 + Tailwind CSS v4

## DESCRIPCIÓN

---

Este es un kit de inicio para temas en **Drupal 11** utilizando **Tailwind CSS v4**.

Incluye una configuración moderna basada en:

* Tailwind CSS v4
* Uso de `@source` para clases dinámicas
* Compatibilidad con contenido generado desde el administrador (CKEditor, Body, bloques, etc.)
* Flujo de compilación con Node.js

---

## ⚠️ IMPORTANTE

Tailwind CSS v4 **no detecta automáticamente clases dinámicas** generadas desde el panel de administración de Drupal.

Por ello, este tema utiliza un archivo:

```
src/safelist.txt
```

donde se definen manualmente las clases que deben incluirse en el CSS final.

---

## 📁 ESTRUCTURA

```
theme/
├── src/
│   ├── tailwind.pcss
│   └── safelist.txt
├── dist/
│   └── tailwind.css
├── templates/
├── tailwind.config.js
├── package.json
```

---

## 🚀 INSTALACIÓN

```
mkdir -p themes/custom
cd themes/custom
git clone https://github.com/WillAcon/tvwindcss tvwindcss
cd tvwindcss
```

Instalar dependencias:

```
npm install
```

---

## 🛠 USO

### Desarrollo

```
npm run dev
```

Genera CSS sin minificar y en modo observador (`watch`).

---

### Producción

```
npm run build
```

Genera CSS optimizado y minificado en:

```
dist/tailwind.css
```

---

## 🧪 COMPILACIÓN

### Comandos disponibles

* `npm run dev` → desarrollo con watch
* `npm run build` → compilación optimizada

---

## 🎯 MANEJO DE CLASES DINÁMICAS

Debido a limitaciones de Tailwind v4, las clases usadas en contenido dinámico de Drupal deben declararse explícitamente.

### 📌 Safelist

Archivo:

```
src/safelist.txt
```

Ejemplo:

```
container
mx-auto
px-3
py-14
md:px-0
bg-blue-500
text-center
```

---

### 🔗 Integración en CSS

En `src/tailwind.pcss`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@reference "tailwindcss";
@source "./src/safelist.txt";
```

---

### ➕ Agregar nuevas clases

1. Editar `src/safelist.txt`
2. Añadir la clase:

   ```
   lg:grid-cols-4
   hover:bg-red-500
   ```
3. Ejecutar:

   ```
   npm run build
   ```

---

## 🧱 RECOMENDACIONES

* Evitar permitir clases arbitrarias en el editor de Drupal
* Preferir clases propias (`.btn`, `.card`, `.alert`)
* Usar safelist solo como soporte
* Mantener organizado `safelist.txt`

---

## 🧼 CACHÉ DE DRUPAL

Después de cambios en CSS:

```
drush cr
```

o limpiar caché desde el administrador.

---

## 🏁 PARA PRODUCCIÓN

---

Antes de desplegar:

* Ejecutar:

  ```
  npm run build
  ```
* Verificar que `dist/tailwind.css` esté actualizado
* Limpiar caché de Drupal
* Evitar incluir archivos innecesarios (`node_modules`)


En el archivo `.libraries.yml`:

```yaml
global-styling:
  css:
    base:
      # dist/tailwind.css: {} # ACTIVAR PARA PRODUCCIÓN LUEGO DE EJECUTAR: npm run build
  js:
    https://cdn.tailwindcss.com: { type: external, minified: true } # COMENTAR PARA PRODUCCIÓN
```


---

## 🧠 NOTAS

* Tailwind v4 elimina el uso de `safelist` en `tailwind.config.js`
* Se reemplaza por `@source`
* `@apply` requiere `@reference "tailwindcss"`

---

## 👨‍💻 AUTOR

Desarrollado por [@WillAcon](https://github.com/WillAcon)
