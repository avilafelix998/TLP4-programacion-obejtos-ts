import type { IUsuario } from "../interfaces/IUsuario.js";
import { Material } from "./Material.js";

export class Usuario implements IUsuario {
  id: number;
  nombre: string;
  private materialesPrestados: Material[] = [];
  private ultimaPrestacion!: Material; 

  constructor(id: number, nombre: string) {
    this.id = id;
    this.nombre = nombre;
  }

  prestar(material: Material): void {
    if (material.estaDisponible) {
      material.estaDisponible = false; 
      this.materialesPrestados.push(material);
      this.ultimaPrestacion = material;
      console.log(`${this.nombre} prestó: ${material.titulo}`);
    } else {
      console.log(`${material.titulo} no está disponible.`);
    }
  }

  mostrarPrestados(): void {
    console.log(` Materiales prestados por ${this.nombre}:`);
    this.materialesPrestados.forEach(m => m.mostrarInfo());
  }

  mostrarUltimaPrestacion(): void {
    console.log(`Última prestación de ${this.nombre}:`);
    this.ultimaPrestacion.mostrarInfo();
  }
}
