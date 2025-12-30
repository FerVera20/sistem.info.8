let productos = [];
let historial = [];

function login() {
  document.getElementById("resultado").innerText =
    "Login correcto (simulado)";
}

function crearProducto() {
  let nombre = document.getElementById("producto").value;
  let stock = document.getElementById("stock").value;

  productos.push({ nombre, stock });

  historial.push(
    "Entrada: " + nombre + " - Cantidad: " + stock
  );

  document.getElementById("resultado").innerText =
    "Producto creado correctamente";
}

function verProductos() {
  let texto = "PRODUCTOS:\n";
  productos.forEach((p, i) => {
    texto += (i + 1) + ". " + p.nombre + " - Stock: " + p.stock + "\n";
  });
  document.getElementById("resultado").innerText = texto;
}

function verHistorial() {
  let texto = "HISTORIAL:\n";
  historial.forEach(h => {
    texto += h + "\n";
  });
  document.getElementById("resultado").innerText = texto;
}