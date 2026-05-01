class Producto {
    constructor(nombre, precio, stock) {
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    hayStock() {
        return this.stock > 0;
    }

    vender(cantidad) {
        this.stock = Math.max(this.stock - cantidad, 0);
    }

    precioFinal(porcentaje) {
        const descuento = Math.min(Math.max(porcentaje, 0), 50);
        return this.precio * (1 - descuento / 100);
    }
}

// Prueba
const producto = new Producto("Laptop", 1000000, 5);

console.log("¿Hay stock?", producto.hayStock());
producto.vender(3);
console.log("Stock después de vender 3:", producto.stock);
console.log("Precio final con 20%:", producto.precioFinal(20));
console.log("Precio final con 80%:", producto.precioFinal(80));
console.log("Precio final con -10%:", producto.precioFinal(-10));