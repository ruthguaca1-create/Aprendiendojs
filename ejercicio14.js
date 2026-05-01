const pedidos = [
{ id: 1, estado: 'pendiente' },
{ id: 2, estado: 'entregado' },
{ id: 3, estado: 'pendiente' },
{ id: 4, estado: 'cancelado' },
{ id: 5, estado: 'en_proceso' },
{ id: 6, estado: 'entregado' }
];

const conteo = pedidos.reduce((acc, pedido) => ({
...acc,
[pedido.estado]: (acc[pedido.estado] || 0) + 1
}), {});

console.log(conteo);

//reduce construye el objeto desde cero
//[pedido.estado] crea claves dinámicas
//acc[pedido.estado] || 0) inicia en 0 si no existe
//Se suma +1 por cada pedido

