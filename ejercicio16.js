const vendedores = [
{ nombre: 'Camila', totalVendido: 4500000 },
{ nombre: 'Andrés', totalVendido: 2800000 },
{ nombre: 'Sofía', totalVendido: 6200000 }
];

// Nuevo arreglo con propiedad comision
const vendedoresConComision = vendedores.map(vendedor => ({
    ...vendedor,
    comision: vendedor.totalVendido * 0.08
}));

// Suma total de todas las comisiones
const totalComisiones = vendedoresConComision
    .map(v => v.comision)
    .reduce((acc, comision) => acc + comision, 0);

console.log('Vendedores con comisión:');
console.log(vendedoresConComision);
console.log('\nTotal comisiones:', totalComisiones);