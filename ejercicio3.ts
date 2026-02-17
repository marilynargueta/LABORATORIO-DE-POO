class Persona {
    fechaNacimiento: Date;

    constructor(fechaNacimiento: Date) {
        this.fechaNacimiento = fechaNacimiento;
    }

    verificarEstado(): void {
        let hoy = new Date();
        let edad = hoy.getFullYear() - this.fechaNacimiento.getFullYear();

        if (
            hoy.getMonth() < this.fechaNacimiento.getMonth() ||
            (hoy.getMonth() === this.fechaNacimiento.getMonth() &&
             hoy.getDate() < this.fechaNacimiento.getDate())
        ) {
            edad--;
        }

        let estado = "";

        if (edad <= 2) {
            estado = "Bebe";
        } else if (edad <= 10) {
            estado = "Niño/Niña";
        } else if (edad <= 14) {
            estado = "Pre adolescente";
        } else if (edad <= 17) {
            estado = "Adolescente";
        } else if (edad <= 30) {
            estado = "Joven";
        } else if (edad <= 50) {
            estado = "Adulto";
        } else {
            estado = "Adulto mayor";
        }

        console.log("Edad: " + edad);
        console.log("Estado: " + estado);
    }
}

let persona = new Persona(new Date(2006, 0, 4));
persona.verificarEstado();


