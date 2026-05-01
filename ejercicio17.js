const clientes = [
{ nombre: 'Ana', correo: 'ana@mail.com' },
{ nombre: 'Luis', correo: 'luis@mail.com' }
];

function buscarCliente(lista, correo) {
    return lista.find(c => c.correo === correo) || "Cliente no encontrado";
}

console.log(buscarCliente(clientes, 'ana@mail.com'));
console.log(buscarCliente(clientes, 'pedro@mail.com'));