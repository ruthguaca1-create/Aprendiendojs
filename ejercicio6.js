const inventario = [
{ nombre: 'Pan', stock: 12 },
{ nombre: 'Café', stock: 0 },
{ nombre: 'Azúcar', stock: 5 }
];

const todosDisponibles = inventarios =>
    inventarios.every(item => item.stock > 0);
console.log(todosDisponibles(inventario)); // false
//every devuelve true solo si todos cumplen la condición
//si encuentra uno con stock <= 0, devuelve false inmediatamente

