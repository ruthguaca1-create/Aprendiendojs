const carrito = [
    { nombre: 'arroz', precio: 4500, cantidad: 2 },
    { nombre: 'aceite', precio: 12000, cantidad: 1 },
    { nombre: 'leche', precio: 3800, cantidad: 3 }
];
// el método reduce recibe una función callback y un valor inicial, en este caso el valor inicial es 0, y la función callback recibe dos parámetros, el acomulador y el producto, el acomulador es el valor que se va a ir acomulando, y el precio es el valor que se va a ir sumando al acoular, el precio se obtiene multiplicando el precio del producto para la cantidad del producto, y el resultado se va a ir sumando al acomulador, al final se retorna el acomulador con el valor del carrito completo
const total = carrito.reduce(
    (acomulador, producto) => acomulador + producto.precio * producto.cantidad, 0);
console.log(total)
