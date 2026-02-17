class Producto {
    nombre: string;
    precio: number;
    cantidad: number;

    constructor(nombre: string, precio: number, cantidad: number) {
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
    }

    calcularTotal(descuentoPorcentaje: number): void {
        let subtotal = this.precio * this.cantidad;
        let descuento = subtotal * (descuentoPorcentaje / 100);
        let iva = (subtotal - descuento) * 0.13;
        let total = subtotal - descuento + iva;

        console.log("****Cantidad de producto: " + this.cantidad + "*****");
        console.log("****Precio: $" + this.precio + "*****");
        console.log("****Descuento: $" + descuento.toFixed(2) + "*****");
        console.log("****Iva: $" + iva.toFixed(2) + "*****");
        console.log("****Total a pagar: $" + total.toFixed(2) + "*****");
    }
}

let producto1 = new Producto("Zapatos", 25, 1);
producto1.calcularTotal(10);
  


 


