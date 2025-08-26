import { Libro } from "./models/Libro.js";
import { Revista } from "./models/Revista.js";
import { Usuario } from "./models/Usuario.js";

// Crear materiales
const libro1 = new Libro(1, "El Principito", "Saint-Exupéry", 96, "Fábula");
const libro2 = new Libro(2, "1984", "George Orwell", 328, "Distopía");
const revista1 = new Revista(3, "National Geographic", "Varios", 320);

// Crear usuario
const usuario1 = new Usuario(1, "Ana");

// Prestar materiales
usuario1.prestar(libro1);
usuario1.prestar(revista1);
usuario1.prestar(libro1); // prueba: no debería dejar prestar de nuevo

// Mostrar materiales prestados
usuario1.mostrarPrestados();

// Mostrar última prestación
usuario1.mostrarUltimaPrestacion();

// Mostrar polimorfismo: llamar mostrarInfo() directamente
console.log("\nDemostración de polimorfismo:");
libro2.mostrarInfo();
revista1.mostrarInfo();
