const pedidos = [
{ idPedido: 10, productos: [{ nombre: 'A' }, { nombre: 'B' }] },
{ idPedido: 11, productos: [{ nombre: 'C' }] }
];

// Aplanar: extraer productos de cada pedido y unir en un solo arreglo
const todosLosProductos = pedidos.flatMap(pedido => pedido.productos);

console.log(todosLosProductos);