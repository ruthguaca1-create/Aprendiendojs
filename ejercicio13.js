const productos = [
{ nombre: 'Manzana', categoria: 'Frutas' },
{ nombre: 'Zanahoria', categoria: 'Verduras' },
{ nombre: 'Pera', categoria: 'Frutas' },
{ nombre: 'Lechuga', categoria: 'Verduras' }
];

const agruparPorCategoria = (productos) => {
    return productos.reduce((acc, producto) => {
        const categoria = producto.categoria;
        const existentes = acc[categoria] ?? [];
        return {
            ...acc,
            [categoria]: [...existentes, producto.nombre]
        };
    }, {});
};

console.log(agruparPorCategoria(productos));