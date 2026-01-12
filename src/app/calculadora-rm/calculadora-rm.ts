import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';


@Component({
  selector: 'app-calculadora-rm',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './calculadora-rm.html',
  styleUrl: './calculadora-rm.css',
})


export class CalculadoraRm {

  // VARIABLES DE ESTADO (Usamos tipos explícitos : number)
  // Inicializamos en null para que el input aparezca vacío, 
  // pero TypeScript se queja si puede ser null, así que usamos el truco:
  // peso: number | null = null;

  peso: number = 0;  //Input del usuario
  reps: number = 0;   //Input del usuario
  resultadoRm: number = 0;  //resultado calculado

  //Métodos 

  calcular() {
    // 1. Validación (Guard Clause)
    // En JS/TS, el 0 se considera "falso" en un if.
    // Aquí verificamos que sean mayores a cero explícitamente.

    if (this.peso <= 0 || this.reps <= 0) {
      alert("Por favor, ingresa valores mayores a cero");
      return;
    }

    if (this.reps > 12) {
      alert("Cuidado: las fórmulas de 1RM pierden precisión con repeticiones mayores a 12");
    }

    // 2. La Fórmula de Epley
    // Fíjate que usamos 'this.' para acceder a las variables de la clase.
    // No hace falta castear nada porque definimos las variables como 'number'
    // y Angular con ngModel se encarga de convertir el input automáticamente (casi siempre).

    const rm = this.peso * (1 + (this.reps / 30));


    // 3. Asignación del resultado
    this.resultadoRm = rm;

    console.log('calculado realizado: ${this.peso}kg x ${this.reps} reps = ${rm}')

  }
}
