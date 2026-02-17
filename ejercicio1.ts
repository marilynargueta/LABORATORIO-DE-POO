class persona {
    nombre: string;
    apellido: string;
    telefono: string;
    correo: string;
    private codIdentificacion: string;

    constructor(nombre: string, apellido: string, telefono: string, correo: string, codIdentificacion: string) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.telefono = telefono;
        this.correo = correo;
        this.codIdentificacion = codIdentificacion;
    }    
}

const persona1 = new persona ("Maria", "Perez", "12345678", "maria@gmail.com" "ID3345");


console.log(persona1.nombre);
console.log(persona1.apellido);
console.log(persona1.telefono);
console.log(persona1.correo);





    