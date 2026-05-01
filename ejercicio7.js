const carrito = [
{ nombre: 'Vaso', precio: 2000, cantidad: 10 },
{ nombre: 'Plato', precio: 5000, cantidad: 3 }
];
const totalCarrito = carrito.reduce((total, item) => {
    return total + (item.precio * item.cantidad);
}, 0);
console.log("Total del carrito:", totalCarrito); 
