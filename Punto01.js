console.log("=== EXPLORANDO EL DOM ===");

// A. Mostrar el Titulo
const titulo = document.querySelector("#titulo");
console.log("Título:", titulo.textContent);

// B. Mostrar numero de productos
const productos = document.querySelectorAll(".producto");
console.log("Número de productos:", productos.length);

// C. Recorrer los productos 
productos.forEach((producto, index) => {
    const nombre = producto.querySelector("h3").textContent;
    console.log(`Producto ${index + 1}: ${nombre} `);
});

const descripcion = document.querySelector("#descripcion");

const catalogo = document.getElementById("catalogo");



//Actividad 2 - Navegar por el DOM

// Tomamos solamente el primer producto
const primerProducto = document.querySelector(".producto");

// 1. Encontrar el nombre del producto
const nombreProducto = primerProducto.firstElementChild;
console.log("Nombre:", nombreProducto.textContent);

// 2. Encontrar el precio
const precioProducto = nombreProducto.nextElementSibling;
console.log("Precio:", precioProducto.textContent);

// 3. Encontrar el botón
const botonProducto = precioProducto.nextElementSibling;
console.log("Botón:", botonProducto.textContent);

// 4. Encontrar el elemento padre
const padreProducto = nombreProducto.parentElement;
console.log("Elemento padre:", padreProducto);

// 5. Encontrar los hijos del producto
const hijosProducto = primerProducto.children;
console.log("Hijos del producto:", hijosProducto);



// ACTIVIDAD 3 - Modificar contenido

// Cambiar el título principal
titulo.textContent = "TechStore — Tecnología para todos";

// Cambiar el subtítulo
const subtitulo = document.querySelector("h2");
subtitulo.textContent = "3 productos disponibles";

// Cambiar el nombre del segundo producto
productos[1].querySelector("h3").textContent = "Monitor LG UltraWide";

console.log("Actividad 3 completada");



// ACTIVIDAD 4 - Atributos y dataset

productos.forEach((producto, index) => {

  // Leer el data-id
  console.log("ID:", producto.dataset.id);

  // Agregar un nuevo atributo data-stock
  producto.dataset.stock = (index + 1) * 10;

  // Mostrar el stock
  console.log("Stock:", producto.dataset.stock);
});

console.log("Actividad 4 completada");



// ACTIVIDAD 5 - Estilos

// Destacar el primer producto
productos[0].classList.add("destacado");

// Cambiar estilos directamente
productos[0].style.backgroundColor = "#d1e7dd";
productos[0].style.border = "2px solid green";

// Función para destacar productos
function destacarProducto(producto, colorFondo, colorBorde) {
  producto.style.backgroundColor = colorFondo;
  producto.style.border = `2px solid ${colorBorde}`;
  producto.classList.add("destacado");
}

// Aplicar estilos a los otros productos
destacarProducto(productos[1], "#cff4fc", "blue");
destacarProducto(productos[2], "#f8d7da", "red");

console.log("Actividad 5 completada");