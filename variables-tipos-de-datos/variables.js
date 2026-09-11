/*
## Objetivos de Aprendizaic

Al finalizar osta sasión, saró capaz de:

- Explicar qué son las variables en Javascript.
- Introducir tipos de datos primitivos comunes en Javascript.
- Introducir estructuras de datos clave en JavaScript.

- Variable
- Number
- String (Cadena)
- Concatenar
- Boolean (Bgoleano)
- Array (Arreglg)
- Cbject (cbieto)"

*/

//manera para pedirle datos a un usuario por consola
//de manera sincrona, es decir que el codigo espera a que el 
//usuario escriba una respuesta, antes de continuar
//es una libreria

const prompt = require('prompt-sync')();

/*

//Variable que guarda una cadena de texto o String

let nombre = "Maria";
console.log(typeof nombre);

nombre = "Julian";
console.log(nombre);

const PI = 3.1416;
console.log(PI);

let edad2 = 30;
console.log(edad2)

let estatura = 1.80;
console.log(estatura)

//Forma clasica para declarar una variable - EVITARLA!!!
var edad = 27;
console.log(edad);

//Operaciones con numeros

let suma = 5 + 7;
console.log(suma);

let esMayorDeEdad = true;
console.log(esMayorDeEdad)

let esMenorDeEdad = false;
console.log(esMenorDeEdad)

let multiplicacion = 4*2;
console.log(multiplicacion)

let resta = 8 - 3;
console.log(resta)

let dividir = 10/3;
console.log(dividir)

//concatenar cadenas

let nombreUsuario = "Julian";
let apellidoUsuario = "Torres";

let concatenacion = nombreUsuario + " " + apellidoUsuario + "y su edad es de: " + (12 + 8);
console.log(concatenacion);
console.log(typeof concatenacion);

let sumaBoolean = true + false;
console.log(sumaBoolean);
console.log(typeof sumaBoolean);

let boleanoYCadena = true + " hola a todos";
console.log(boleanoYCadena);

//NULL & UNDEFINED

let saldoCuentaBancaria; // => Undefined
console.log(saldoCuentaBancaria);

let valorNulo = null;
console.log(valorNulo);
console.log(typeof valorNulo);

//errores

let resultado = "abc" * 2;
console.log(resultado);

//NaN = Not a Nunmber

let resultado2 = "8" * 2;
console.log(resultado2);

nombreUsuario = prompt('Cual es tu nombre?: ');
console.log("El nombre que ingresaste es " + nombreUsuario);

edadUsuario = prompt('Cual es tu edad: ');
console.log("El nombre que ingresaste es " + nombreUsuario + " y tu edad es de " + edadUsuario);
console.log(`Hola ${nombreUsuario} que gusto hablar contigo, veo que tu edad es de ${edadUsuario} anios`);
console.log(`El tipo de la edad es ${typeof edadUsuario}`);
console.log(typeof edadUsuario);

*/

//Arrays = es una lista que va a guardar diferentes tipos de datos
//se pueden anidar listas dentro de listas y esto crea una matriz

//                      0        1       2       3
let listaCompras = ["Huevos", "Leche", "Pan", "Jugo"];
console.log(listaCompras);
console.log(typeof listaCompras);
console.log(listaCompras[0]);
console.log(listaCompras[2]);

//Agregar un elemento al final
listaCompras.push("Manzanas");
console.log(listaCompras);

//Eliminar el ultimo elemento
listaCompras.pop();
console.log(listaCompras);

let listaCompras2 = ["Gaseosa", "Papitas", 20, true, null];

let listaUnida = listaCompras.concat(listaCompras2);
console.log(listaUnida);

//Objetos = guarda collecciones de datos en pares Clave Valor

let datosUsuario1 = {
    nombre: "Ana",
    email: "123@gmail.com",
    edad: 25,
    esMayorDeEdad: true,
    hobbies: ["Montar Bicicleta", "Ver Series"]
};

console.log(datosUsuario1);
console.log(datosUsuario1.edad);
console.log(datosUsuario1.hobbies[0]);

console.log(Object.keys(datosUsuario1));


