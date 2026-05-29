/*Temas:
Variables y tipos de datos.
Funciones.
Condicionales (if/else).
Bucles (for, while).
Arrays y métodos básicos.*/

/*Ejercicio 1: Calculadora de Propinas
- Una app para calcular propinas en restaurantes.
Crea una función calcularPropina(total, porcentaje) que reciba el total de la cuenta y el porcentaje de
propina, y retorne el monto final a pagar (total + propina).*/

function calcular_propina(total, porcentaje) {
    let propina = total * (porcentaje / 100);
    let monto_final = total + propina;
    return monto_final;
}


