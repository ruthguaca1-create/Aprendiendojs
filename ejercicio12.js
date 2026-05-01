const carrito = [
{ nombre: 'Pan', precio: 3000, cantidad: 2 },
{ nombre: 'Queso', precio: 8500, cantidad: 1 }
];



const factura = carrito.map(p => `${p.nombre} x ${p.cantidad} = 
    ${p.precio * p.cantidad}`); 

    console.log(factura); 

