import type { IBibliotecaItem } from '../interfaces/IBibliotecaItem.ts';

export abstract class Material implements IBibliotecaItem {
  readonly id: number;
  titulo: string;
  autor: string;

  // propiedad encapsulada
  private disponible: boolean;

  constructor(id: number, titulo: string, autor: string) {
    this.id = id;
    this.titulo = titulo;
    this.autor = autor;
    this.disponible = true; 
  }

  // Getter y Setter para controlar la disponibilidad
  get estaDisponible(): boolean {
    return this.disponible;
  }

  set estaDisponible(valor: boolean) {
    this.disponible = valor;
  }

  // Método abstracto: obliga a las clases hijas a implementarlo
  abstract mostrarInfo(): void;
}