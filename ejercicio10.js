const pagos = [
  { metodo: 'tarjeta', monto: 50000 },
  { metodo: 'efectivo', monto: 20000 },
  { metodo: 'tarjeta', monto: 75000 },
  { metodo: 'pse', monto: 100000 },
  { metodo: 'efectivo', monto: 15000 }
];

const totalPorMetodo = pagos.reduce(
  (acumulador, { metodo, monto }) => ({
    ...acumulador,
    [metodo]: (acumulador[metodo] || 0) + monto
  }),
  {}
);

console.log(totalPorMetodo);