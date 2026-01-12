import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

// 1. Definimos el "Molde" de nuestros datos (Interface)
// Esto es como una clase POJO en Java, pero solo para estructura
interface Ejercicio {
  nombre: string;
  zona: 'Tren Superior' | 'Tren Inferior' | 'Cardio' | 'Core';
}


@Component({
  selector: 'app-generador-rutina',
  imports: [FormsModule],
  templateUrl: './generador-rutina.html',
  styleUrl: './generador-rutina.css',
})
export class GeneradorRutina {

  // 2. Nuestra "Base de Datos" (Array constante de objetos)
  // En Java: List<Ejercicio> todosLosEjercicios = Arrays.asList(...)
  todosLosEjercicios: Ejercicio[] = [
    { nombre: 'Sentadillas con Salto', zona: 'Tren Inferior' },
    { nombre: 'Burpees', zona: 'Cardio' },
    { nombre: 'Flexiones Diamante', zona: 'Tren Superior' },
    { nombre: 'Zancadas (Lunges)', zona: 'Tren Inferior' },
    { nombre: 'Plancha estática', zona: 'Core' },
    { nombre: 'Mountain Climbers', zona: 'Cardio' },
    { nombre: 'Dominadas', zona: 'Tren Superior' },
    { nombre: 'Peso Muerto', zona: 'Tren Inferior' },
    { nombre: 'Russian Twists', zona: 'Core' },
    { nombre: 'Saltar la soga', zona: 'Cardio' }
  ];

  // 3. Array vacío donde se guardará el resultado
  rutinaGenerada: Ejercicio[] = [];

  // NUEVA VARIABLE DE ESTADO
  // Guardará qué opción eligió el usuario en el select
  filtroSeleccionado: string = 'Todas';

  //Método principal
  generarWod() {

    // 1. Empezamos con el pool completo
    let pool = this.todosLosEjercicios;

    // 2. APLICAMOS EL FILTRO (Si no eligió 'Todas')
    if (this.filtroSeleccionado !== 'Todas') {
      
      // Aquí está la magia del .filter()
      // "Quédate solo con los ejercicios donde la zona sea ESTRICTAMENTE IGUAL (===) a la seleccionada"
      pool = pool.filter(ejercicio => ejercicio.zona === this.filtroSeleccionado);
      
    }

    // 3. Validación de seguridad
    // ¿Qué pasa si filtramos y no queda ninguno? O quedan menos de 4.
    if (pool.length === 0) {
        alert('No hay ejercicios para esa zona todavía.');
        return;
    }

    // ALGORITMO DE SELECCIÓN ALEATORIA
    // Queremos tomar 4 ejercicios al azar.
    
    // Paso A: Crear una copia para no romper el array original
    // [...this.array] es el "Spread Operator", clona el array.

    const copia = [... pool];


    // Paso B: Desordenar (Barajar)
    // El método .sort() espera un número: positivo, negativo o cero.
    // Math.random() - 0.5 da un resultado aleatorio entre -0.5 y 0.5
    // Esto hace que el orden sea caótico.

    copia.sort(() => Math.random() - 0.5);
    
    // Paso C: Cortar los primeros 4 (como LIMIT 4 en SQL)
    this.rutinaGenerada = copia.slice(0, 4);

    console.log("Nueva rutina generada ", this.rutinaGenerada);


  }

}
