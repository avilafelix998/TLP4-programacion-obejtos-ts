import { Material } from "./Material.js";

export class Libro extends Material {
  paginas: number;
  genero?: string | undefined; 

  constructor(id: number, titulo: string, autor: string, paginas: number, genero?: string) {
    super(id, titulo, autor); // llamamos al constructor de Material
    this.paginas = paginas;
    this.genero = genero;
  }

  mostrarInfo(): void {
    console.log(` Libro: ${this.titulo} (${this.autor}), ${this.paginas} páginas${this.genero ? ", Género: " + this.genero : ""}`);
  }
}
