console.log("ejercicio 1");
let videojuego = {
    nombre: "Minecraft",
    genero: "Aventura",
    precio: 1200,
    disponible: true,

    mostrarInformacion: function () {
        return "Juego: " + this.nombre +
               "Género: " + this.genero +
               "Precio: $" + this.precio +
               " Disponible: " + this.disponible;
    },

    cambiarPrecio: function (nuevoPrecio) {
        this.precio = nuevoPrecio;
    }
};

// 2
console.log(videojuego.nombre);
console.log(videojuego.genero);

// 3
console.log(videojuego.mostrarInformacion());

// 4
videojuego.cambiarPrecio(1500);

// 5
console.log(videojuego.mostrarInformacion());

// 6
videojuego.empresa = "Mojang";

// 7
for (let propiedad in videojuego) {
    console.log(propiedad + ": " + videojuego[propiedad]);
}


console.log("ejercicio 2");
let estudiante = {
    nombre: "Karen",
    apellido: "Cuitiño",
    grupo: "3BT",
    promedio: 10,

    saludar: function () {
        console.log("Hola, soy " + this.nombre + " " + this.apellido);
    },

    get nombreCompleto() {
        return this.nombre + " " + this.apellido;
    },

    set cambiarGrupo(nuevoGrupo) {
        this.grupo = nuevoGrupo;
    }
};

// 1
console.log(estudiante);

// 2
console.log(estudiante.nombreCompleto);

// 3
estudiante.cambiarGrupo = "4BT";

// 4
console.log(estudiante.grupo);

// 5
console.log(JSON.stringify(estudiante));

// 6
console.log(Object.values(estudiante));

// método saludar
estudiante.saludar();

console.log("ejercicio 3");
function Auto(marca, modelo, año, color) {
    this.marca = marca;
    this.modelo = modelo;
    this.año = año;
    this.color = color;

    this.descripcion = function () {
        return this.marca + " " + this.modelo +
               " " + this.año +
               " color " + this.color;
    };
}

// 2
let auto1 = new Auto("Toyota", "Corolla", 2020, "Rojo");
let auto2 = new Auto("Chevrolet", "Onix", 2022, "Negro");

// 3
console.log(auto1.descripcion());
console.log(auto2.descripcion());

// 4
auto1.color = "Azul";

// 5
console.log(auto1.descripcion());

// 6
Auto.prototype.pais = "Japón";

// 7
console.log(auto1.pais);
console.log(auto2.pais);

console.log("ejercicio 4");
function Producto(nombre, precio, stock) {
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;

    this.vender = function (cantidad) {
        this.stock -= cantidad;
    };

    Object.defineProperty(this, "informacionProducto", {
        get: function () {
            return "Producto: " + this.nombre +
                   "Precio: $" + this.precio +
                   "Stock: " + this.stock;
        }
    });
}

// prototype
Producto.prototype.categoria = "Tecnología";

// 1
let producto1 = new Producto("Notebook", 35000, 10);
let producto2 = new Producto("Mouse", 1500, 30);

// 2
console.log(producto1.informacionProducto);
console.log(producto2.informacionProducto);

// 3
producto1.vender(2);

// 4
console.log(producto1.informacionProducto);

// 5
console.log(producto1.categoria);
console.log(producto2.categoria);

// 6
producto2.categoria = "Accesorios";

// 7
console.log(producto1.categoria); // Tecnología
console.log(producto2.categoria); // Accesorios