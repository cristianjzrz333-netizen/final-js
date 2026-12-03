
/* Alias para la entrada de datos del usuario */
const producto = document.getElementById("producto");
const cantidad = document.getElementById("cantidad");


/* Alias para insertar información */
const precio = document.getElementById("precio");
const subtotal = document.getElementById("subtotal");
const aviso = document.getElementById("aviso");
const tabla = document.getElementById("tablaPedido");
const resumen = document.getElementById("resumen");
const total = document.getElementById("total")

/* Alias para funcionalidades */
const btnAgregar = document.getElementById("agregar");
const btnEliminar = document.getElementById("eliminar");


const productos = [
    {nombre: "hamburguesa", precio: 15000},
    {nombre: "perro caliente", precio: 12000},
    {nombre: "sandwich", precio: 10000},
    {nombre: "papas fritas",precio: 7000},
    {nombre: "bebida", precio: 5000}
];


/* ARRAY DE LOS PEDIDOS */
let pedidos = [];


function encontrarProducto (valorProducto) {
    let productoEncontrado = productos.find(producto => {
        if (producto.nombre === valorProducto) {
            return producto;
        }
    });
    return productoEncontrado;
}

function validarCantidad (cantidad) {
    if (cantidad <= 0 || cantidad === NaN) {
        aviso.textContent = "Error: la cantidad debe ser mayor a 0";
        return;
    }else if (!Number.isInteger(cantidad)) {
        aviso.textContent = "Error: Ingrese un número entero válido"
        return;
    }
    return cantidad;
}

function calcularSubtotal (cantidad, precio) {
    return cantidad * precio;
}

function actualizarPedido () {
    let contenido = "";
    for (let pedido of pedidos) {
        contenido += `
        <tr>
            <td>${pedido.nombre}</td>
            <td>$${pedido.precio}</td>
            <td>${pedido.cantidad}</td>
            <td>$${pedido.subtotal}</td>
        </tr>`
    }
    
    tabla.innerHTML = contenido;

}

function  calcularDescuento (totalSub) {
    let porcentajeDescuento;
    let valorDescuento;

    if (totalSub < 50000) {
        porcentajeDescuento = 0;
        valorDescuento = 0;

    }else if (totalSub >= 50000 && totalSub < 100000) {
        porcentajeDescuento = 5;
        valorDescuento = totalSub * porcentajeDescuento / 100;

    }else {Ñ
        porcentajeDescuento = 10;
        valorDescuento =  totalSub * porcentajeDescuento/ 100;
    }

    return [porcentajeDescuento, valorDescuento];

}

function resumirPedidos () {
    let totalUnidades = 0;
    let totalSub = 0;
    
    for(let pedido of pedidos) {
        totalUnidades += pedido.cantidad;
        totalSub += pedido.subtotal;
    }

    [porcentajeDescuento, valorDescuento] = calcularDescuento(totalSub);
    console.log(porcentajeDescuento, valorDescuento)
    let totalCompras = totalSub - valorDescuento;
    

    resumen.innerHTML = `
    <li>Total Unidades: ${totalUnidades}</li> 
    <li>Subtotal Acumulado: $${totalSub}</li> 
    <li>Descuento(${porcentajeDescuento}%): $${valorDescuento}</li>
    <li>Total: $${totalCompras}</li> 

    `
}



producto.addEventListener("change", () => {
    let valorProducto = producto.value;
    let productoEncontrado = encontrarProducto(valorProducto);

    aviso.textContent = "";
    subtotal.textContent = "";

    if (productoEncontrado === undefined) {
        precio.value = "";
        return
    }
    precio.value = `$${productoEncontrado.precio}`;

    let valorCantidad = Number(cantidad.value);
    let valorPrecio = Number(precio.value.replace("$", ""));

    let cantidadValida = validarCantidad(valorCantidad);
    if (cantidadValida === undefined) {
        return;
    }

    let valorSubtotal = calcularSubtotal(cantidadValida, valorPrecio);
    subtotal.textContent = `Subtotal: $${valorSubtotal}`;
});


cantidad.addEventListener("input", () => {
    let valorCantidad = Number(cantidad.value);

    aviso.textContent = "";
    subtotal.textContent = "";

    let cantidadValida = validarCantidad(valorCantidad);
    let valorPrecio = Number(precio.value.replace("$", ""));

    if (cantidadValida === undefined) {
        return;
    }

    let valorSubtotal = calcularSubtotal(cantidadValida, valorPrecio);
    subtotal.textContent = `Subtotal: $${valorSubtotal}`;

});


btnAgregar.addEventListener("click", () => {
    let valorProducto = producto.value;
    let valorCantidad = Number(cantidad.value);
    let valorPrecio = Number(precio.value.replace("$", ""));


    aviso.textContent = "";

    /* Validaciones */

    if (valorProducto === "") {
        aviso.textContent = "Seleccione un producto";
        return
    }

    let cantidadValida = validarCantidad(valorCantidad);

    if (cantidadValida === undefined) {
        return;
    }

    let valorSubtotal = calcularSubtotal(cantidadValida, valorPrecio)

    let nuevoPedido = {};

    nuevoPedido.nombre = valorProducto;
    nuevoPedido.precio = valorPrecio;
    nuevoPedido.cantidad = cantidadValida;
    nuevoPedido.subtotal = valorSubtotal;

    pedidos.push(nuevoPedido);

    actualizarPedido();
    resumirPedidos ();

});

btnEliminar.addEventListener("click", () => {
    pedidos = [];
    resumen.innerHTML = "";
    producto.value = "";
    precio.value = "";
    cantidad.value = ""; 
    subtotal.textContent = "";
    actualizarPedido ();

   
})