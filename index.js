/*Crear un programa en Javascript que realice lo siguiente:
Debe solicitar al usuario la temperatura en grados Celsius por prompt o por un input.
Debe convertir la temperatura ingresada de grados Celsius a grados Fahrenheit y Kelvin
Debe imprimir ambos resultados por consola o por el DOM.
Debe ser capaz de identificar si los datos de entrada sean de tipo number, en caso contrario debe mandar un mensaje de error y volver a solicitar los datos.
Prueba tu programa con las siguientes entradas para asegurarte que funcione correctamente:
Entrada: 
45.
Salida
Grados Kelvin: 318.15
Grados Fahrenheit: 113. 
Entrada:
 14.
Salida
Grados Kelvin: 287.15
Grados Fahrenheit: 57.2. 
Pruébalo con los valores numéricos que se te ocurran.
Al final de tu práctica, tienes que subir el ejercicio a tu repositorio de GitHub.
Colócalo en un repositorio llamado “logica-programacion-2”
De Celsius a Fahrenheit:F = (C * 1.8) + 32
De Celsius a Kelvin:K = C + 273.15
*/

const input = document.getElementById("nombre");
const boton = document.getElementById("btnCalcular")
const resultadoFahrenheit = document.getElementById("resultado-fa")
const resultadoKelvin = document.getElementById("resultado-ke")
boton.addEventListener('click',()=>{
calcularTemperatura(parseInt(input.value))

});

function calcularTemperatura(temperatura){
let temperaturaFahrenheit = (temperatura * 1.8) + 32;
let temperaturaKevin = temperatura + 273.15;
resultadoFahrenheit.textContent = "Temperatura en Fahrenheit: " + temperaturaFahrenheit 
resultadoKelvin.textContent = "Temperatura en Fahrenheit: " + temperaturaKevin 
}