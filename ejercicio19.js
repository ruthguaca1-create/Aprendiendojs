aplicarDescuento(100000, 20) // 80000
aplicarDescuento(100000, 80) // 50000 (se topa en 50)
aplicarDescuento(100000, -5) // 100000 (se topa en 0)



function aplicarDescuento(precio, porcentaje) {
    const porcentajeLimitado = Math.min(Math.max(porcentaje, 0), 50);
    return precio * (1 - porcentajeLimitado / 100);
}

console.log(aplicarDescuento(100000, 20)); // 80000
console.log(aplicarDescuento(100000, 80)); // 50000
console.log(aplicarDescuento(100000, -5)); // 100000