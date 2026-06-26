// Se define el valor del producto.
const precio = 690000;
const valor = document.querySelector(".precio-inicial");
valor.innerHTML = precio;

// Creación de la sumatoria y multiplicación.
function sumar() {
    //Suma.
    const cantidad = document.querySelector(".cantidad");
    let cantidadMas = Number(cantidad.innerHTML) + 1;
    cantidad.innerHTML = cantidadMas;
    //Multiplicación.
    const pago = document.querySelector(".valor-total");
    let total =  precio * Number(cantidad.innerHTML);
    pago.innerHTML = total;  
}

// Creación de la resta y multiplicación.
function restar() {
    //Resta.
    const cantidad = document.querySelector(".cantidad");
    let cantidadMenos = Number(cantidad.innerHTML) - 1;
    cantidad.innerHTML = cantidadMenos;
    //Multiplicación.
    let pago = document.querySelector(".valor-total");
    let total =  precio * Number(cantidad.innerHTML);
    pago.innerHTML = total;  
}