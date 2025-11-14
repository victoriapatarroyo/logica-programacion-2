const prompt = require("prompt-sync")();

// Función que recibe un dato en grados Celsius y lo retorna en grados Fahrenheit
function celsiusAFarenheit(grados) {
    gradosFarenheit = (grados * 1.8) +32;
    return gradosFarenheit
}

// Función que recibe un dato en grados Celsius y lo retorna en grados Kelvin
function celsiusAKelvin(grados) {
    gradosKelvin = grados + 273.15;
    return gradosKelvin;    
}

// Función que verifica que el contenido de la variable sea un número
function compararTipo(numero) {
    return typeof numero == "number" && !isNaN(numero);
}

let gradosCelsius = Number(prompt("Ingrese la temperatura en grados Celsius: "));

// Verifica que los datos ingresados correspondan a números
while(!compararTipo(gradosCelsius)) {
    console.log("El dato ingresado no es un número.");
    gradosCelsius = Number(prompt("Ingrese la temperatura en grados Celsius: "));
}

console.log("Grados Fahrenheit: " + celsiusAFarenheit(gradosCelsius));
console.log("Grados Kelvin: " + celsiusAKelvin(gradosCelsius));