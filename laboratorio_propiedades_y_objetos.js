/*Ejercicio 1: Libro (Objeto básico + if)
Crear un sistema de préstamo de libros.
Tareas:
1.Usa el constructor Libro para crear un objeto con título y autor.
2.Agrega una propiedad prestado = false.
3.Implementa el método prestar() que:
•Cambie prestado a true si el libro está disponible.
•Muestre un mensaje de error si ya está prestado (usando if).
4.Prueba prestar el libro dos veces y observa los mensajes.*/

function libro(titulo, autor) {
    this.titulo = titulo;
    this.author = autor;
    this.prestado = false;

    this.prestar = function() {
        if (!this.prestado) {
            this.prestado = true;
            console.log("Libro prestado: " + this.titulo + " por " + this.author);
        } else {
            console.log("El libro ya está prestado: " + this.titulo);
        }
    }
}

let el_quijote = new libro("Don Quijote de la Mancha", "Miguel de Cervantes");
let cien_anos_de_soledad = new libro("Cien años de soledad", "Gabriel García Márquez");
el_quijote.prestar(); 
el_quijote.prestar();
cien_anos_de_soledad.prestar();
cien_anos_de_soledad.prestar();

console.log(el_quijote);
console.log(cien_anos_de_soledad);

/*Ejercicio 2: Lista de Compras (Array + for)
Gestionar una lista dinámica de productos.
Tareas:
1.Usa el constructor ListaCompras para crear una lista vacía (this.productos = []).
2.Añade 3 productos con el método agregar().
3.Implementa el método mostrar() que use un for para listar los productos numerados (ej:
"1. Manzanas").
4.Muestra la lista completa en consola.*/

function lista_compras() {
    this.productos = [];

    this.agregar = function(producto) {
        this.productos.push(producto);
    }

    this.mostrar = function() {
        for (let i = 0; i < this.productos.length; i++) {
            console.log((i + 1) + ". " + this.productos[i]);
        }
    }
}

let mi_lista = new lista_compras();
mi_lista.agregar("Manzanas");
mi_lista.agregar("Pan");
mi_lista.agregar("Leche");
mi_lista.mostrar();




/*Ejercicio 3: Reproductor de Música
Tareas:
1.Crea un objeto Reproductor usando una función constructora con:
•Una propiedad estado con valor inicial "detenido" (otros valores
posibles: "reproduciendo", "pausado").
2.Implementa estos métodos:
•play():
•Si el estado es "detenido" o "pausado", cambia a "reproduciendo" y muestra: "Reproduciendo
música...".
•Si ya está reproduciendo, muestra: "Ya se está reproduciendo música.".
•pausar():
•Si el estado es "reproduciendo", cambia a "pausado" y muestra: "Música pausada.".
•Si no, muestra: "No hay música reproduciéndose.".
•detener(): Cambia el estado a "detenido" y muestra: "Música detenida.".*/

function reproductor_musica() {
    this.estdo = "detenido";
    this.play = function() {
        if (this.estdo === "detenido" || this.estdo === "pausado") {
            this.estdo = "reproduciendo";
            console.log("Reproduciendo música...");
        } else {
            console.log("Ya se está reproduciendo música.");
        }
}
    this.pausar = function() {
        if (this.estdo === "reproduciendo") {
            this.estdo = "pausado";
            console.log("Música pausada.");
        } else {
            console.log("No hay música reproduciéndose.");
        }
    }
    this.detener = function() {
        this.estdo = "detenido";
        console.log("Música detenida.");
    }
}

let reproducir = new reproductor_musica();
reproducir.play();
console.log(reproducir.estdo);
reproducir.pausar();
console.log(reproducir.estdo);
reproducir.detener();


/*Ejercicio 4: Carrito de Compras con Descuentos (manejo de estados en un objeto
usando métodos y condicionales (if/else).
Tareas:
1. Crea un objeto Carrito usando una función constructora o clase que tenga:
•Una propiedad productos (array vacío).
•Una propiedad total (inicialmente 0).
2.Implementa estos métodos:
•agregarProducto(nombre, precio): Añade el producto al array y suma el precio al total.
•calcularDescuento():
•Si el total es mayor a $100, aplica un 10% de descuento y muestra.
•Si el total es mayor a $50 pero menor o igual a $100, aplica un 5% de descuento y muestra.
•Si no, mostrar total, sin descuento.*/

function carrito_compras() {
    this.productos = [];
    this.total = 0;

    this.agregar_producto = function(nombre, precio) {
        this.productos.push({nombre: nombre, precio: precio});
        this.total += precio;
    }

    this.calcular_descuento = function() {
        if (this.total > 100) {
            let descuento = this.total * 0.10;
            let total_con_descuento = this.total - descuento;
            console.log("Total: $" + this.total.toFixed(2) + " - Descuento: 10% ($" + descuento.toFixed(2) + ") - Total a pagar: $" + total_con_descuento.toFixed(2));
        } else if (this.total > 50 && this.total <= 100) {
            let descuento = this.total * 0.05;
            let total_con_descuento = this.total - descuento;
            console.log("Total: $" + this.total.toFixed(2) + " - Descuento: 5% ($" + descuento.toFixed(2) + ") - Total a pagar: $" + total_con_descuento.toFixed(2));
        } else {
            console.log("Total: $" + this.total.toFixed(2) + " - No hay descuento.");
        }
    }
}

let mi_carrito = new carrito_compras();
mi_carrito.agregar_producto("Camisa", 30);
mi_carrito.agregar_producto("Pantalón", 40);
mi_carrito.agregar_producto("Zapatos", 50);
mi_carrito.calcular_descuento();