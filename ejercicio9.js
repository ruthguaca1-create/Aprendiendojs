const productos = [
  { nombre: 'A', vendidos: 120 },
  { nombre: 'B', vendidos: 45 },
  { nombre: 'C', vendidos: 200 },
  { nombre: 'D', vendidos: 80 },
  { nombre: 'E', vendidos: 150 }
];

const top3 = [...productos]
  .sort((a, b) => b.vendidos - a.vendidos)
  .slice(0, 3)
  .map(producto => producto.nombre);

console.log(top3);