import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs'; // <-- importamos el RXJS
import { delay } from 'rxjs/operators'; // <-- importamos el operador delay


// Definimos la interfaz aquí para que sea reutilizable en toda la app
export interface Ejercicio {
  id: number;
  nombre: string;
  volumen: string;
}

@Injectable({
  providedIn: 'root',
})
export class Ejercicios {

  //2. La lista de datos (simulando respuesta de DB)
  private dbEjercicios: Ejercicio[] = [
    { id: 1, nombre: "Peso muerto", volumen: "5 series de 10"},
    { id: 2, nombre: "Press banca", volumen: "5 series de 10"},
    { id: 3, nombre: "Sentadillas", volumen: "5 series de 10"},
    { id: 4, nombre: "Dominadas",   volumen: "5 series de 10"},
  ];

  /// 1. EL SUBJECT (Estado)
  // Lo inicializamos en NULL para que la vista sepa que estamos "Cargando..."
  // (Fíjate en el <Ejercicio[] | null>)
  private _rutinaSubject = new BehaviorSubject<Ejercicio[] | null>(null);

  // 3. EL OBSERVABLE PÚBLICO (Lo que ve el componente)
  // Exponemos el subject como Observable para que nadie pueda meter datos "a la fuerza" desde fuera, solo leer.
  rutina$ = this._rutinaSubject.asObservable();

  constructor() {
    // 3. SIMULACIÓN DE CARGA INICIAL (Solo ocurre una vez al arrancar)
    this.simularLlamadaHTTP();
  }

  //Métodos, lógica de negocio

  private simularLlamadaHTTP() {
    setTimeout(() => {
      // Pasado 1 segundo, emitimos los datos de la "DB"
      // Como usamos .next(), esto llega instantáneo al componente, pero el setTimeout retrasó el disparo.
      this._rutinaSubject.next(this.dbEjercicios);
    }, 1500); // 1.5 segundos de delay inicial
  }

  getRutina(): Observable<Ejercicio[] | null> {
    // Ya no usamos pipe(delay). Entregamos el flujo directo.
    // Si es la primera vez, el flujo no emitirá nada hasta que termine el setTimeout del constructor.
    return this.rutina$;
  }

  //Método para agregar un ejercicio
  agregarEjercicio(nombre: string, volumen: string) {
    
    //Método para agregar
    const nuevoEjercicio: Ejercicio = {
      id: Date.now(),
      nombre: nombre,
      volumen: volumen
    };
    
    // Actualizamos nuestra "DB" local
    // Nota: Como dbEjercicios podría ser null si fueramos muy rápido, aseguramos inicializar si hiciera falta, 
    // pero aquí asumimos flujo normal.
    // Si el array actual es null (no cargó), usamos un array vacío.
    const listaActual = this._rutinaSubject.value || [];
    
    // Creamos una nueva lista con el item nuevo
    const nuevaLista = [...listaActual, nuevoEjercicio];

    // ¡DISPARO INMEDIATO!
    // Al no haber delay en la tubería, esto se ve en 0ms.
    this._rutinaSubject.next(nuevaLista);
  
  }
  
}
