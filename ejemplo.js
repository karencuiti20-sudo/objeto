/*let persona = {
    nombre: 'Juan',
    apellido: 'Perez',
    email: 'jperez@gmail.com',
    edad: 20
}

console.log("Nombre: " + persona.nombre);
console.log("Apellido: " + persona.apellido);
console.log("Email: " + persona.email);
console.log("Edad: " + persona.edad);*/

let persona = {
    nombre: 'Juan',
    apellido: 'Perez',
    nombreCompleto: function(){
        return this.nombre + " " + this.apellido;
    }
};


