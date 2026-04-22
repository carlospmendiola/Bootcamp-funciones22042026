/* Ejercicio 1: Saludo personalizado
Crea una función llamada saludar que acepte un nombre como argumento y devuelva un mensaje de saludo como: "¡Hola, [nombre]!". */


function saludar(nombre) {
    return `¡Hola, ${nombre}!`
}

const saludo = saludar("Carlos")
// console.log(saludo)

/* Ejercicio 2: Suma de dos números
Crea una función llamada suma que acepte dos números y devuelva la suma de estos. */
function suma(numero1, numero2) {
  return (numero1 + numero2)
}
const resultado = suma(8,9)
// console.log(resultado)

// Ejercicio 3: Números pares 
// Escribe una función llamada esPar que reciba un número y devuelva true si el número es par o false si es impar.
function esPar(numero) {
    return numero % 2 === 0
}

const solucion = esPar(10)
console.log(solucion)