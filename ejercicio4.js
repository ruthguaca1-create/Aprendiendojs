const ventas = [450000, 620000, 300000, 510000, 790000, 680000, 400000];

// Paso 1: sumar todas las ventas usando reduce
const sumaTotal = ventas.reduce((acumulador, ventaActual) => {
  return acumulador + ventaActual;
}, 0);

// Paso 2: calcular el promedio
const promedio = sumaTotal / ventas.length;

// Paso 3: redondear el resultado al entero más cercano
const promedioRedondeado = Math.round(promedio);

// Mostrar resultados en consola
console.log("Suma total de ventas:", sumaTotal);
console.log("Promedio sin redondear:", promedio);
console.log("Promedio redondeado:", promedioRedondeado);