const catalogo = [
{ id: 1, nombre: 'Silla', precio: 150000 },
{ id: 2, nombre: 'Mesa', precio: 350000 }
];
// el método reduce recibe una función callback y un valor inicial, en este caso el valor inicial es 0, y la función callback recibe dos parámetros, el acomulador y el producto, el acomulador es el valor que se va a ir acomulando, y el precio es el valor que se va a ir sumando al acomular, el precio se obtiene multiplicando el precio del producto para la cantidad del producto, y el resultado se va a ir sumando al acumular, al final se retorna el acomulador con el valor del catalogo completo


const nuevoCatalogo = catalogo.map(p =>({...p,//COPIA EL PRODUCTO
    precioConIav: p.precio * 1.19//AGRRGA IVA
}))

console.log(nuevoCatalogo);

