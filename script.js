let productos = [];
let botonAgregar = document.getElementById("botonAgregar");
let buscador = document.getElementById("buscarProducto");
botonAgregar.addEventListener("click", agregarProducto);
buscador.addEventListener("input", buscarProducto);
function agregarProducto() {

    let nombre = document.getElementById("nombre").value;
    let precio = parseFloat(document.getElementById("precio").value);
    let cantidad = parseInt(document.getElementById("cantidad").value);
    if (nombre === "" || isNaN(precio) || isNaN(cantidad)) {
        alert("Por favor complete todos los campos");
        return;
    }

    let producto = {
        nombre: nombre,
        precio: precio,
        cantidad: cantidad
    };

    productos.push(producto);
    limpiarInputs();
    mostrarProductos(productos);
}

function limpiarInputs() {
    document.getElementById("nombre").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("cantidad").value = "";
}

function mostrarProductos(lista) {
    let tabla = document.getElementById("tabla-body");
    tabla.innerHTML = "";
    let total = 0;
    for (let i = 0; i < lista.length; i++) {
        let subtotal = lista[i].precio * lista[i].cantidad;
        total = total + subtotal;
        let fila = `
        <tr>
            <td>${i + 1}</td>
            <td>${lista[i].nombre}</td>
            <td>Q ${lista[i].precio}</td>
            <td>${lista[i].cantidad}</td>
            <td>Q ${subtotal}</td>
        </tr>
        `;
        tabla.innerHTML += fila;
    }
    document.getElementById("totalInventario").textContent = "Q " + total;
}
function buscarProducto() {
    let texto = buscador.value.toLowerCase();
    let productosFiltrados = [];
    for (let i = 0; i < productos.length; i++) {
        if (productos[i].nombre.toLowerCase().includes(texto)) {
            productosFiltrados.push(productos[i]);
        }
    }
    mostrarProductos(productosFiltrados);
}