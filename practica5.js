// Objetos
const persona = {
    nombre: "Marilyn",
    edad: "19",
    profesion: "Estudiante",
    saludar: function () {
        console.log(" Hola, soy " + this.nombre);
    }

}
persona.saludar();

// Objetos anidados

const universidad = {
    nombre: "UNIVO",
    ubicacion: {
        ciudad: "San Miguel",
        pais: "El Salvador"
    },
    facultades: {
        inigenieriaYarquitectura: {
            carreras: ["Ingenieria en desarrollo de sotfaware", "Ingenieia industrial", "Arquitectura"],
        }
    }
} 


//EJERCICIOS DE CLASE

const estudiante = {
    nombre: "Gariela",
    edad: "19",
    contacto: {
        email: "correoorg@gmail.com",
        telefono: "7635-8726"
    },
    materias: ["Programacion I", "Matematica II", "Realizad nacional", "Fisica", "Estadistica"],
    saludar: function () {
        console.log("Hola, me llamo " + this.nombre+ " y llevo la materia de " + this.materias[0])
    }
}
estudiante.saludar()

//Ejercicio 2
const tienda = {
    nombre: "Tienda Campos",
    productos: {
        campo:{
            nombre: "Carton de huevos",
            stocks: 5,
            precio: 7.5
        },
        celulares :{
            nombre: "Samsung s22",
            stocks: 10,
            precio: 450,
        }
    }

}

console.log("\n\n\nNombre del telefono: ", tienda.productos.celulares.nombre)
console.log(" Precio del producto: ", tienda.productos.celulares.precio)
console.log(" Cantidad de stocks restantes: ", tienda.productos.celulares.stocks -1)
