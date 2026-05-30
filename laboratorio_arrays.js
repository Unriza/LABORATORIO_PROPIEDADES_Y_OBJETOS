prompt = require("prompt-sync")(); 

/*calculadora de propinas*/

function calcularPropina(total, porcentaje) {
    let propina = total * (porcentaje / 100);
    let totalPagar = total + propina;
    
    return totalPagar;
}

let totalCuenta = Number(prompt("Ingrese el total de la cuenta: "));
let porcentajePropina = Number(prompt("Ingrese el porcentaje de propina: "));

let totalConPropina = calcularPropina(totalCuenta, porcentajePropina);
console.log("El total a pagar con propina es: " + totalConPropina);


/*Ejercicio 2: Validar Contraseña*/
function validarContraseña(contraseña) {
    let longitud = contraseña.length >= 8;
    let numero = false;
    let mayuscula = false;

    for (let letra of contraseña) {
        if (!isNaN(letra) && letra !== " ") {
            numero = true;
        } 
        if (letra === letra.toUpperCase() && letra !== letra.toLowerCase()) {
            mayuscula = true;
        }
    }
    return longitud && numero && mayuscula;
}


let contraseñaUsuario = prompt("Ingrese una contraseña: ");

if (validarContraseña(contraseñaUsuario)) {
    console.log("Contraseña válida");
} else {
    console.log("Contraseña inválida. Debe tener al menos 8 caracteres, incluir un número y una letra mayúscula.");
}


/*Ejercicio 3: Buscar Producto en Inventario*/

let inventario = [
    { nombre: "Laptop", precio: 1000 },
    { nombre: "Teléfono", precio: 500 },
    { nombre: "Tablet", precio: 300 },
    { nombre: "Monitor", precio: 200 },
    { nombre: "Teclado", precio: 50 }
];

function buscarProducto(nombre, inventario) {
    for (let producto of inventario) {
        if (producto.nombre === nombre) {
            return producto;
        }
    }
    return null;
}

let productoBuscado = prompt("Ingrese el nombre del producto a buscar: ");
let resultadoBusqueda = buscarProducto(productoBuscado, inventario);

if (resultadoBusqueda !== null) {
    console.log("Producto encontrado: " + resultadoBusqueda.nombre + " - Precio: $" + resultadoBusqueda.precio);
} else {
    console.log("Producto no encontrado en el inventario.");
}


/*Ejercicio 4: Calcular Promedio de Notas*/

function calcularPromedio(notas) {
    let suma = 0; 
    for (let nota of notas) {
        suma = suma + nota;
    }

    let promedio = suma / notas.length;
    return promedio.toFixed(2);
}

let cantidadNotas = prompt("Ingrese la cantidad de notas: ");
let notas = cantidadNotas.split(",").map(Number);
let promedioNotas = calcularPromedio(notas);

console.log("El promedio de las notas es: " + promedioNotas);


/*Ejercicio 5: Filtrar Usuarios por Edad*/

let usuarios = [
    {nombre: "Juan", edad: 25},
    {nombre: "María", edad: 17},
    {nombre: "Pedro", edad: 30},
    {nombre: "Ana", edad: 15},
    {nombre: "Luis", edad: 22}
]

function filtrarUsuario(usuarios, edadMinima) {
    let usuariosFiltrados = [];

    for (let usuario of usuarios) {
        if (usuario.edad >= edadMinima) {
            usuariosFiltrados.push(usuario);
        }
    }
    return usuariosFiltrados;
}

let edadMinima = Number(
  prompt("Ingrese la edad mínima para filtrar usuarios: "),
);
let usuariosFiltrados = filtrarUsuario(usuarios, edadMinima);


console.log("Usuarios con edad mayor o igual a " + edadMinima + ":");
console.log(usuariosFiltrados);


/*Ejercicio 6: Contador de Palabras
-Editor de texto.
Crea una función contarPalabras(texto) que retorne el número de palabras en un string (separadas por
espacios).*/

function contar_palabras(texto) {
    let palabras = texto.split(" ");
    return palabras.length;
}

let texto_usuario = prompt("Ingrese un texto: ");
let cantidad_palabras = contar_palabras(texto_usuario);
console.log("El numero de palabras en el texto es: " + cantidad_palabras);


/*Ejercicio 7: Simulador de Cajero Automático
-App bancaria.
Crea una función retirarDinero(saldo, monto) que:
Pide al usuario su saldo actual y el monto a retirar.
Muestra el nuevo saldo o "Fondos insuficientes".*/

function retirar_dinero(saldo, monto) {
    if (monto > saldo) {
        console.log("Fondos insuficientes");
    } else {
        let nuevo_saldo = saldo - monto;
        console.log("Nuevo saldo: $" + nuevo_saldo.toFixed(2));
    }
}

let saldo_usuario = Number(prompt("Ingrese su saldo actual: "));
let monto_retirar = Number(prompt("Ingrese el monto a retirar: "));
retirar_dinero(saldo_usuario, monto_retirar);


/*Ejercicio 8: Cambio de Moneda
-App de viajes.
Crea una función convertirMoneda(monto, monedaDestino) que convierta de pesos a USD o EUR,
pedir al usuario monto en COP y la moneda con la que desea hacer la converción.*/

function convertir_moneda(monto, moneda_destino) {
    let tasa_de_cambio;

    if (moneda_destino === "USD") {
        tasa_de_cambio = 0.00027;
    } else if (moneda_destino === "EUR") {
        tasa_de_cambio = 0.00024;
    }

    return monto * tasa_de_cambio;
}

let monto_usuario = Number(prompt("Ingrese el monto en COP: "));
let moneda_destino = prompt("Ingrese la moneda de destino (USD o EUR): ");
let monto_convertido = convertir_moneda(monto_usuario, moneda_destino);
console.log("Monto convertido: " + monto_convertido.toFixed(2) + " " + moneda_destino);

