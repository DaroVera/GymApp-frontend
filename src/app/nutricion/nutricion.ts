import { Component } from '@angular/core';

@Component({
  selector: 'app-nutricion',
  imports: [],
  templateUrl: './nutricion.html',
  styleUrl: './nutricion.css',
})
export class Nutricion {

  // Nuestra base de datos de consejos

  consejos = [
    {
      titulo: 'Hidratación',
      descripcion: 'Bebe al menos 2 litros de agua al día.',
      icono: '💧'

    },
    {
      titulo: 'Proteína', 
      descripcion: 'Consume 1.5g a 2g de proteína por cada kg de peso para ganar masa muscular.',
      icono: '🥩'
    },
    {
      titulo: 'Descanso', 
      descripcion: 'Dormir 7-8 horas es tan importante como el entrenamiento. El músculo crece al dormir.',
      icono: '🛌'
    },
    {
      titulo: 'Carbohidratos', 
      descripcion: 'Son tu gasolina. Consúmelos antes de entrenar para tener energía explosiva.',
      icono: '🍝' // Si pongo texto, sale texto. Emojis son más fáciles para practicar.
    },
    {
      titulo: 'Magnesio',
      descripcion: 'Suplemento ideal para reponer energías. Dos comprimidos al día antes de dormir.',
      icono: '💊'
    },
    {
      titulo: 'Creatina',
      descripcion: 'Ideal para evitar la sarcopenia y obtener mayor rendimiento intenso, además de mayor masa muscular.',
      icono: '🧱'
    }
  ]
}
