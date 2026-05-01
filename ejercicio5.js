const pedidoA = [{ id: 1, cantidad: 2 }, { id: 2, cantidad: 1 }];
const pedidoB = [{ id: 1, cantidad: 2 }, { id: 2, cantidad: 0 }];

const todosValidos = pedido =>
pedido.every(producto => producto.cantidad > 0);

console.log(todosValidos(pedidoA)); // true
console.log(todosValidos(pedidoB)); // false

//every devuelve true solo si todos cumplen la condición
//Si encuentra uno con cantidad <= 0, devuelve false inmediatamente