const catalogo = [
{ nombre: 'Mouse', precio: 45000 },
{ nombre: 'Teclado', precio: 120000 },
{ nombre: 'Audífonos', precio: 85000 }
];

// obtener el producto más caro
const productoMasCaro = catalogo.reduce((max, p) => Math.max(max, p.precio), 0);
const productoMasCaroObj = catalogo.find(p => p.precio === productoMasCaro);
console.log('El producto más caro es: ' + productoMasCaroObj.nombre + ' con un precio de ' + productoMasCaroObj.precio);