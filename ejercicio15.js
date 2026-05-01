const compras = [50000, 125000, 250000, 450000, 180000];

const resultado = compras.map(compra => Math.floor(compra / 1000) * (1 + (compra > 200000)))
       .map((puntos, i) => `Compra: $${compras[i]} -> Puntos: ${puntos}`);

console.log(resultado.join('\n'));

    // el primer map calcula los puntos, aplicando un bono del 100% para compras mayores a $200,000
    // el segundo map formatea el mensaje para cada compra
    // Math.floor(compra / 1000) convierte la compra a miles y luego se multiplica po 1 o 2 dependiendo del monto de la compra
    


