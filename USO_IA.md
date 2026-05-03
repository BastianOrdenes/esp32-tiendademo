# Documentación de Uso de Inteligencia Artificial

Este documento explica cómo utilicé herramientas de Inteligencia Artificial durante el desarrollo del proyecto **ESP32 Store**.

La IA fue usada como apoyo para entender mejor algunos conceptos, especialmente en validaciones, seguridad y organización del código, pero el desarrollo final fue realizado y adaptado por mí.

---

## Prompts utilizados

Durante el desarrollo utilicé prompts en momentos específicos:

### 1. Estructura inicial del proyecto

**Prompt:**
"Necesito una estructura HTML para una tienda con catálogo, formulario y carrito"

**Uso:**
Esto me ayudó a tener una base para empezar el proyecto. Después fui modificando la estructura según lo que necesitaba (por ejemplo, agregué filtros y el carrito más completo).

---

### 2. Seguridad (XSS)

**Prompt:**
"Cómo evitar ataques XSS en JavaScript al trabajar con inputs de usuario"

**Uso:**
No conocía bien este tema, así que la IA me ayudó a entender que no es seguro usar `innerHTML` con datos del usuario.
Por eso en el proyecto uso `textContent` y además agregué una función `sanitizeInput` para limpiar los datos.

---

### 3. Validaciones del formulario

**Prompt:**
"Cómo validar un formulario en JavaScript con nombre, precio y cantidad"

**Uso:**
Tomé la idea de validar cada campo por separado.
Después hice mi propia función `validarEntrada` donde controlo distintos tipos de datos (texto, número, categoría, etc.).

---

### 4. Diseño (CSS)

**Prompt:**
"CSS dark mode moderno para una tienda de tecnología"

**Uso:**
Me sirvió como inspiración para colores y estilo general.
El diseño final lo fui ajustando yo, usando variables CSS y probando hasta que quedara como quería.

---

## Cosas que hice por mi cuenta

* Implementé el carrito de compras con control de stock.
* Agregué mensajes tipo “toast” en vez de usar `alert()`.
* Organicé el código en secciones para que fuera más fácil de leer.
* Añadí filtros por categoría en el catálogo.
* Usé `localStorage` para guardar el carrito.

---

## Seguridad aplicada

* Se limpian los datos del usuario con una función (`sanitizeInput`).
* No se usa `innerHTML` con datos ingresados por el usuario.
* Se usa `textContent` y `createElement` para mostrar información en el DOM.

Nota: `innerHTML` solo se usa para íconos (SVG), que no tienen datos del usuario.

---

## Conclusión

La Inteligencia Artificial me ayudó principalmente a entender cómo hacer mejor las validaciones y evitar problemas de seguridad.

Sin embargo, el código final fue adaptado por mí, probando y ajustando hasta que funcionara correctamente según los requisitos del proyecto.
