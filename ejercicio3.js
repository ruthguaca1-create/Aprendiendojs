const clientes = [
{ nombre: 'Ana', totalCompras: 1500000 },
{ nombre: 'Luis', totalCompras: 800000 },
{ nombre: 'Marta', totalCompras: 2300000 }
];
// el método reduce recibe una función callback y un valor inicial, en este caso el valor inicial es 0, y la función callback recibe dos parámatros, el acomulador y el cliente el acomulador es el valor que va a ir acomulando, y el totalCompras es el valor que se va a ir sumando al ocomulador, el totalCompras se obtiene del cliente, y el resultado se va a ir sumando al acomulador, al final se retorna el acomulador con el valor de las compras totales de los clientes

const saludosVIP = clientes
.filter(cliente => cliente.totalCompras > 1000000)
.map(cliente => `Hola ${cliente.nombre}, gracias por ser cliente VIP`);

console.log(saludosVIP);
