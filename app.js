/**
 * ESP32 Store - Premium Edition
 * Lógica Principal con Manejo de Imágenes y Seguridad Avanzada
 */

// ==========================================
// 1. ESTRUCTURA DE DATOS (Fuente de verdad)
// ==========================================

// Se incluyen imágenes de alta calidad (Unsplash) para dar el look "PRO"
let productos = [
  { 
    id: 1, 
    nombre: "ESP32-S3 WROOM-1", 
    precio: 7990, 
    cantidad: 50, 
    categoria: "Microcontroladores",
    imagen: "https://images.unsplash.com/photo-1608564697071-ddf911d81370?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    id: 2, 
    nombre: "Sensor de Humedad y Temp DHT22", 
    precio: 3500, 
    cantidad: 30, 
    categoria: "Sensores",
    imagen: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    id: 3, 
    nombre: "Display OLED 0.96\" I2C", 
    precio: 4200, 
    cantidad: 20, 
    categoria: "Displays",
    imagen: "https://images.unsplash.com/photo-1526406915894-7bcd65f60845?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    id: 4, 
    nombre: "Módulo Relé Optoacoplado 5V", 
    precio: 1500, 
    cantidad: 100, 
    categoria: "Actuadores",
    imagen: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    id: 5, 
    nombre: "Raspberry Pi Pico W", 
    precio: 8500, 
    cantidad: 15, 
    categoria: "Microcontroladores",
    imagen: "https://images.unsplash.com/photo-1610813426868-b7654ba41c91?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    id: 6, 
    nombre: "Sensor de Distancia Ultrasónico HC-SR04", 
    precio: 1200, 
    cantidad: 80, 
    categoria: "Sensores",
    imagen: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800" 
  }
];

let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"; // Placa genérica

// ==========================================
// 2. SEGURIDAD Y SANITIZACIÓN (Prevención XSS)
// ==========================================

function sanitizeInput(str) {
  if (typeof str !== 'string') return str;
  return str.replace(/[&<>"']/g, function(match) {
    const escape = {
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    };
    return escape[match];
  });
}

function isValidURL(string) {
  if (!string) return true; // Es opcional, si está vacío es válido
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
}

// ==========================================
// 3. SELECCIÓN DE NODOS DOM
// ==========================================

const catalogoGrid = document.getElementById('catalogo-grid');
const carritoLista = document.getElementById('carrito-lista');
const carritoTotal = document.getElementById('carrito-total');
const cartBadge = document.getElementById('cart-badge');
const carritoCountLabel = document.getElementById('carrito-count-label');
const formProducto = document.getElementById('form-producto');
const btnVaciar = document.getElementById('btn-vaciar');
const toastContainer = document.getElementById('toast-container');

const modalConfirmar = document.getElementById('modal-confirmar');
const modalConfirmarBtn = document.getElementById('modal-confirmar-btn');
const modalCancelar = document.getElementById('modal-cancelar');

// ==========================================
// 4. RENDERIZADO DEL CATÁLOGO
// ==========================================

function renderizarCatalogo(lista = productos) {
  catalogoGrid.innerHTML = ''; 

  if (lista.length === 0) {
    catalogoGrid.innerHTML = '<p style="color:var(--text-muted); grid-column: 1/-1;">No hay componentes en esta categoría.</p>';
    return;
  }

  lista.forEach(prod => {
    // Card Container
    const card = document.createElement('article');
    card.className = 'product-card fade-in';

    // Image Wrapper
    const imgWrapper = document.createElement('div');
    imgWrapper.className = 'product-img-wrapper';
    const img = document.createElement('img');
    img.src = prod.imagen || DEFAULT_IMAGE;
    img.alt = prod.nombre;
    img.className = 'product-img';
    // Prevención por si la URL falla
    img.onerror = function() { this.src = DEFAULT_IMAGE; }; 
    imgWrapper.appendChild(img);

    // Info Container
    const infoDiv = document.createElement('div');
    infoDiv.className = 'product-info';

    const catSpan = document.createElement('span');
    catSpan.className = 'product-cat';
    catSpan.textContent = prod.categoria;

    const nombreH3 = document.createElement('h3');
    nombreH3.className = 'product-name';
    nombreH3.textContent = prod.nombre;

    const bottomDiv = document.createElement('div');
    bottomDiv.className = 'product-bottom';

    const priceBox = document.createElement('div');
    const precioP = document.createElement('p');
    precioP.className = 'product-price';
    precioP.textContent = `$${prod.precio.toLocaleString('es-CL')}`;
    const stockP = document.createElement('p');
    stockP.className = 'product-stock';
    stockP.textContent = `Stock: ${prod.cantidad} und.`;
    
    priceBox.appendChild(precioP);
    priceBox.appendChild(stockP);

    const btnAgregar = document.createElement('button');
    btnAgregar.className = 'btn btn-primary';
    
    if (prod.cantidad <= 0) {
      btnAgregar.disabled = true;
      btnAgregar.textContent = 'Agotado';
      btnAgregar.style.opacity = '0.5';
      btnAgregar.style.cursor = 'not-allowed';
    } else {
      btnAgregar.textContent = 'Agregar';
      btnAgregar.addEventListener('click', () => agregarAlCarrito(prod.id));
    }

    bottomDiv.appendChild(priceBox);
    bottomDiv.appendChild(btnAgregar);

    infoDiv.appendChild(catSpan);
    infoDiv.appendChild(nombreH3);
    infoDiv.appendChild(bottomDiv);

    card.appendChild(imgWrapper);
    card.appendChild(infoDiv);

    catalogoGrid.appendChild(card);
  });
}

// ==========================================
// 5. GESTIÓN DEL CARRITO
// ==========================================

function guardarCarrito() {
  localStorage.setItem('carrito', JSON.stringify(carrito));
  actualizarBadge();
  renderizarCarrito();
}

function actualizarBadge() {
  const totalItems = carrito.reduce((sum, item) => sum + item.cantComprada, 0);
  cartBadge.textContent = totalItems;
  carritoCountLabel.textContent = `${totalItems} items seleccionados`;
}

function agregarAlCarrito(idProducto) {
  const producto = productos.find(p => p.id === idProducto);
  if (!producto) return;

  const itemEnCarrito = carrito.find(item => item.id === idProducto);

  if (itemEnCarrito) {
    if (itemEnCarrito.cantComprada < producto.cantidad) {
      itemEnCarrito.cantComprada++;
      mostrarToast(`Unidad extra de ${producto.nombre} añadida.`, 'success');
    } else {
      mostrarToast(`Stock máximo alcanzado para ${producto.nombre}`, 'error');
      return;
    }
  } else {
    carrito.push({ ...producto, cantComprada: 1 });
    mostrarToast(`${producto.nombre} añadido al carrito.`, 'success');
  }

  guardarCarrito();
}

function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter(item => item.id !== idProducto);
  guardarCarrito();
}

function renderizarCarrito() {
  carritoLista.innerHTML = '';
  let total = 0;

  if (carrito.length === 0) {
    carritoLista.innerHTML = '<p style="color:var(--text-muted); text-align:center; padding: 2rem 0;">Tu carrito está vacío.</p>';
    carritoTotal.textContent = '$0';
    return;
  }

  carrito.forEach(item => {
    const subtotal = item.precio * item.cantComprada;
    total += subtotal;

    const divItem = document.createElement('div');
    divItem.className = 'cart-item fade-in';

    const img = document.createElement('img');
    img.className = 'cart-item-img';
    img.src = item.imagen || DEFAULT_IMAGE;
    img.alt = item.nombre;
    img.onerror = function() { this.src = DEFAULT_IMAGE; }; 

    const details = document.createElement('div');
    details.className = 'cart-item-details';
    
    const name = document.createElement('span');
    name.className = 'cart-item-name';
    name.textContent = item.nombre;
    
    const meta = document.createElement('span');
    meta.className = 'cart-item-meta';
    meta.textContent = `${item.cantComprada} und. x $${item.precio.toLocaleString('es-CL')}`;

    const price = document.createElement('span');
    price.className = 'cart-item-price';
    price.textContent = `$${subtotal.toLocaleString('es-CL')}`;

    details.appendChild(name);
    details.appendChild(meta);
    details.appendChild(price);

    const btnEliminar = document.createElement('button');
    btnEliminar.className = 'btn-icon';
    btnEliminar.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
    btnEliminar.onclick = () => eliminarDelCarrito(item.id);

    divItem.appendChild(img);
    divItem.appendChild(details);
    divItem.appendChild(btnEliminar);

    carritoLista.appendChild(divItem);
  });

  carritoTotal.textContent = `$${total.toLocaleString('es-CL')}`;
}

// Vaciar carrito
btnVaciar.addEventListener('click', () => {
  if (carrito.length === 0) return;
  modalConfirmar.classList.add('active');
});

modalCancelar.addEventListener('click', () => modalConfirmar.classList.remove('active'));

modalConfirmarBtn.addEventListener('click', () => {
  carrito = [];
  guardarCarrito();
  modalConfirmar.classList.remove('active');
  mostrarToast('Carrito vaciado exitosamente.', 'success');
});

// ==========================================
// 6. VALIDACIONES Y FORMULARIO
// ==========================================

function validarEntrada(valor, tipo) {
  const regexTexto = /^[a-zA-Z0-9\s\-\.\/]+$/;
  
  if (tipo !== 'imagen' && valor.trim() === '') return { valido: false, msj: 'Campo obligatorio' };

  switch (tipo) {
    case 'texto':
      if (valor.length < 3 || valor.length > 100) return { valido: false, msj: 'Entre 3 y 100 caracteres' };
      if (!regexTexto.test(valor)) return { valido: false, msj: 'Caracteres no permitidos detectados' };
      return { valido: true };
    case 'precio':
      const precioNum = Number(valor);
      if (isNaN(precioNum) || precioNum <= 0) return { valido: false, msj: 'Debe ser mayor a 0' };
      return { valido: true };
    case 'cantidad':
      const cantNum = Number(valor);
      if (isNaN(cantNum) || cantNum < 0 || !Number.isInteger(cantNum)) return { valido: false, msj: 'Debe ser entero positivo' };
      return { valido: true };
    case 'categoria':
      const categoriasValidas = ['Microcontroladores', 'Sensores', 'Displays', 'Actuadores'];
      if (!categoriasValidas.includes(valor)) return { valido: false, msj: 'Categoría inválida' };
      return { valido: true };
    case 'imagen':
      if (valor && !isValidURL(valor)) return { valido: false, msj: 'URL inválida' };
      return { valido: true };
    default:
      return { valido: false, msj: 'Error de validación' };
  }
}

function mostrarError(inputId, errorId, mensaje) {
  const input = document.getElementById(inputId);
  const errorElement = document.getElementById(errorId);
  input.classList.add('invalid');
  errorElement.textContent = mensaje;
  errorElement.style.display = 'block';
}

function limpiarErrores() {
  const inputs = formProducto.querySelectorAll('.form-input');
  const errors = formProducto.querySelectorAll('.form-error');
  inputs.forEach(input => input.classList.remove('invalid'));
  errors.forEach(err => { err.textContent = ''; err.style.display = 'none'; });
}

formProducto.addEventListener('submit', (e) => {
  e.preventDefault();
  limpiarErrores();

  const nombreRaw = document.getElementById('input-nombre').value;
  const precioRaw = document.getElementById('input-precio').value;
  const cantRaw = document.getElementById('input-cantidad').value;
  const catRaw = document.getElementById('input-categoria').value;
  const imgRaw = document.getElementById('input-imagen').value;

  const nombre = sanitizeInput(nombreRaw);
  const precio = sanitizeInput(precioRaw);
  const cantidad = sanitizeInput(cantRaw);
  const categoria = sanitizeInput(catRaw);
  const imagen = sanitizeInput(imgRaw); // La url también se sanitiza por si acaso

  const valNombre = validarEntrada(nombre, 'texto');
  const valPrecio = validarEntrada(precio, 'precio');
  const valCant = validarEntrada(cantidad, 'cantidad');
  const valCat = validarEntrada(categoria, 'categoria');
  const valImg = validarEntrada(imagen, 'imagen');

  let formValido = true;

  if (!valNombre.valido) { mostrarError('input-nombre', 'error-nombre', valNombre.msj); formValido = false; }
  if (!valPrecio.valido) { mostrarError('input-precio', 'error-precio', valPrecio.msj); formValido = false; }
  if (!valCant.valido) { mostrarError('input-cantidad', 'error-cantidad', valCant.msj); formValido = false; }
  if (!valCat.valido) { mostrarError('input-categoria', 'error-categoria', valCat.msj); formValido = false; }
  if (!valImg.valido) { mostrarError('input-imagen', 'error-imagen', valImg.msj); formValido = false; }

  if (formValido) {
    const nuevoProducto = {
      id: Date.now(),
      nombre: nombre,
      precio: Number(precio),
      cantidad: Number(cantidad),
      categoria: categoria,
      imagen: imagen || DEFAULT_IMAGE
    };

    productos.push(nuevoProducto);
    renderizarCatalogo();
    formProducto.reset();
    mostrarToast(`Componente registrado exitosamente.`, 'success');
  }
});

// ==========================================
// 7. UTILIDADES
// ==========================================

function mostrarToast(mensaje, tipo = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${tipo}`;
  
  const icon = tipo === 'success' 
    ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>'
    : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>';
  
  toast.innerHTML = `${icon} <span>${mensaje}</span>`;
  toastContainer.appendChild(toast);
  
  setTimeout(() => toast.remove(), 3000);
}

// Filtros
const btnCategorias = document.querySelectorAll('.cat-btn');
btnCategorias.forEach(btn => {
  btn.addEventListener('click', (e) => {
    btnCategorias.forEach(b => b.classList.remove('active'));
    e.currentTarget.classList.add('active');

    const catSeleccionada = e.currentTarget.getAttribute('data-cat');
    if (catSeleccionada === 'Todos') {
      renderizarCatalogo(productos);
    } else {
      const filtrados = productos.filter(p => p.categoria === catSeleccionada);
      renderizarCatalogo(filtrados);
    }
  });
});

// ==========================================
// 8. INICIALIZACIÓN
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  renderizarCatalogo();
  actualizarBadge();
  renderizarCarrito();
});
