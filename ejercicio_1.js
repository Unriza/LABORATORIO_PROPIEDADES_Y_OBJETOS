/*Ejercicio 1:
•Crea una variable nombre con tu nombre.
•Crea una variable edad con tu edad.
•Crea una variable esEstudiante con true o false.*/

let nombre ="Henry";
let edad = 34 ;
let esEstudiante = true;

/*•Declara una variable sinValor sin asignarle nada (queda undefined).
•Declara una variable valorNulo y asígnale null.
•Muestra ambas en consola y observa la diferencia.*/

let sin_valor;
let valor_Nulo = null;

console.log(sin_valor);
console.log(valor_Nulo);

/*2. Ingreso de Datos por Teclado*/

/*Ejercicio 1:
•Pide al usuario su año de nacimiento con prompt().
•Calcula su edad.
•Muestra. la edad en consola.*/

let anio_nacimiento = prompt("Digite su año de nacimiento; ");
let calcular_edad = 2026 - anio_nacimiento;
console.log("su edad es: " + calcular_edad);

/*Ejercicio 2:
•Pide dos números con prompt().
•Convierte los datos a número.
•Muestra la suma en consola.*/

let primer_numero = prompt("Digite el primer número: ");
let segundo_numero = prompt("Digite el segundo número: ");
let la_suma = Number(primer_numero) + Number(segundo_numero);
console.log("La suma de los números es: " + la_suma);

/*3. Condicional if
Ejercicio 1:
•Pide al usuario su edad.
•Si es mayor o igual a 18, muestra "Puedes entrar".
•Si no, muestra "No puedes entrar".*/

let edad_usuario = prompt("Digite su edad: ");
if (edad_usuario >= 18) {
    console.log("puedes ingresar");
}
else {
    console.log("No puedes ingresar");
}

/*Ejercicio 2:
•Pide un número.
•Si es positivo, muestra "Es positivo".
•Si es negativo, muestra "Es negativo".
•Si es cero, muestra "Es cero".*/

let ingresar_numero = prompt("digite un número: ");
if (ingresar_numero > 0) {
    console.log("Es positivo");
}
else if (ingresar_numero < 0) {
    console.log("Es negativo"); 
}
else {
    console.log("es cero");
}

/*4. Bucle while:
Ejercicio 1:
•Pide un número con prompt().
•Usa un while para contar desde 1 hasta ese número.
•Muestra cada número en consola.*/

let numero_usuario = prompt("Digite un numero: ");
let contador = 1;
while (contador <= numero_usuario) {
    console.log(contador);
    contador++;
}

/*Ejercicio 2:
•Pide una contraseña con prompt().
•Usa un while para seguir preguntando hasta que ingrese "1234".
•Cuando acierte, muestra "Contraseña correcta".*/

let contraseña_usuario = prompt("Digite la contraseña: ");
while (contraseña_usuario !== "1234") {
    contraseña_usuario = prompt("Contraseña incorrecta, intente de nuevo: ");
}
console.log("contraseña correcta");

/*5. Bucle for: Ejercicio 1:
•Usa un for para imprimir los números del 1 al 10 en consola.*/

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

/*Ejercicio 2:
•Pide un número con prompt().
•Usa un for para mostrar la tabla de multiplicar de ese número (del 1 al 10).*/

let numero_multiplicar = prompt("Diite un número para mostrar su tabla de multiplicar:");
for (let J = 1; J <= 10; J++) {
    console.log(numero_multiplicar + " x " + J + " = " + (numero_multiplicar * J));
}

/*Fin del ejercicio */