const catalogo = [
    { nombre: "Producto A", precio: 150 },
    { nombre: "Producto B", precio: 300 },
    { nombre: "Producto C", precio: 500 }
];

const precioMinimo = 200;
const precioMaximo = 400;

const filtrarPorRango = (catalogo, precioMinimo, precioMaximo) => {
    const resultado = catalogo.filter(p => p.precio >= precioMinimo && p.precio <= precioMaximo);
    return resultado;
};

console.log(filtrarPorRango(catalogo, precioMinimo, precioMaximo));
