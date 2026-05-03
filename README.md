# ESP32 Store - Proyecto Académico INACAP

Proyecto de Desarrollo Front End que simula una Landing Page y un Carrito de Compras para una tienda de electrónica orientada a makers (Microcontroladores, Sensores, etc.).

## Funcionalidades Principales

1. **Catálogo de Productos**: Visualización dinámica de productos generada mediante JavaScript a partir de un arreglo de objetos.
2. **Filtro de Categorías**: Permite filtrar los productos mostrados en el catálogo.
3. **Carrito de Compras Completo**:
   - Agregar productos validando el stock disponible.
   - Cálculo automático de subtotales y total.
   - Eliminar productos individualmente.
   - Vaciar el carrito completo con modal de confirmación.
   - Persistencia de datos utilizando `localStorage`.
4. **Formulario de Gestión**: Agregar nuevos productos al catálogo con validaciones estrictas.
5. **Feedback Visual**: Notificaciones tipo "Toast" para acciones del usuario (agregar/eliminar/errores).

## Seguridad y Validaciones (Nivel 7.0)

El proyecto incluye medidas avanzadas para prevenir ataques y asegurar la integridad de la data:

- **Prevención de XSS (Cross-Site Scripting)**: 
  - Implementación de la función `sanitizeInput()` que escapa caracteres peligrosos (`<, >, &, ', "`).
  - **Uso estricto de `createElement` y `textContent`** para la generación dinámica del DOM en lugar de inyectar variables directamente en `innerHTML`.
- **Validaciones Regex**: Se evalúan las entradas de texto permitiendo solo caracteres seguros (letras, números, espacios y guiones).
- **Validación de Tipos de Datos**: Control estricto para asegurar números positivos enteros en el stock y mayores a 0 en el precio.

## 🏗 Arquitectura del Código

El código JavaScript (`app.js`) está estructurado de manera modular y funcional, separando claramente responsabilidades:

1. **Estructura de Datos**: Definición de `productos` y `carrito`.
2. **Seguridad**: Lógica de `sanitizeInput`.
3. **DOM Manipulation**: Selección de nodos.
4. **Renderizado (Views)**: `renderizarCatalogo()`, `renderizarCarrito()`.
5. **Gestión de Estado**: `agregarAlCarrito()`, `eliminarDelCarrito()`, `guardarCarrito()`.
6. **Validaciones (Controllers)**: `validarEntrada()`.
7. **Utilidades**: Funciones para Toasts y Filtros.

## Instrucciones de Uso

1. **Clonar/Descargar** los archivos del proyecto.
2. **No requiere servidor**: Al estar desarrollado en JavaScript puro (Vanilla JS), puedes simplemente abrir el archivo `index.html` en cualquier navegador moderno.
3. **Flujo de prueba sugerido**:
   - Navega por el catálogo y utiliza el filtro de categorías.
   - Agrega productos al carrito (observa cómo se actualiza el badge en el header y los Toasts).
   - Intenta agregar más productos del stock disponible.
   - Ve al carrito y comprueba el cálculo matemático.
   - En la sección "Agregar Producto", intenta ingresar datos inválidos para ver las alertas rojas.
   - Agrega un producto válido y verifica que aparezca al final del catálogo.
   - Recarga la página para comprobar que el carrito persiste (LocalStorage).

## Tecnologías Utilizadas

- HTML5 Semántico
- CSS3 (Variables, Grid, Flexbox)
- JavaScript ES6+ (Vanilla JS)
- LocalStorage API
