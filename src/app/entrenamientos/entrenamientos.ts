import { Component, OnInit } from '@angular/core'; //importamos OnInit
import { CommonModule } from '@angular/common'; // Importante para el pipe 'async'
import { FormsModule }   from '@angular/forms';
import {Ejercicios, Ejercicio} from '../services/ejercicios';
import { Observable } from 'rxjs'; //Importamos el observable



@Component({
  selector: 'app-entrenamientos',
  imports: [FormsModule, CommonModule],
  templateUrl: './entrenamientos.html',
  styleUrl: './entrenamientos.css',
})
export class Entrenamientos implements OnInit {

 // CAMBIO 1: En vez de un array estático, declaramos un Flujo (Observable)
  // Por convención, las variables Observables llevan un '$' al final
  rutina$: Observable<Ejercicio[] | null> | undefined;

  // Variables del formulario
  nuevoNombre: string = '';
  nuevoVolumen: string = '';

  // Variable de estado de carga (feedback visual)
  cargando: boolean = true;

  // INYECCIÓN DE DEPENDENCIAS
  // Angular nos da la instancia del servicio automáticamente (como @Autowired)
  constructor(private ejercicios: Ejercicios) {}

  // ngOnInit: Equivale a @PostConstruct en Java. 
  // Se ejecuta apenas el componente está listo.
  ngOnInit(): void {
    
    // CAMBIO 2: No hacemos .subscribe(). 
    // Simplemente asignamos el flujo del servicio a nuestra variable.
    this.rutina$ = this.ejercicios.getRutina();
  }

  // El método de la vista ahora es muy simple: solo delega al servicio
  agregarEjercicio() {
    // ... tu lógica de agregar se mantiene igual, 
    // PERO ojo: al usar Observables puros, la lista local no existe para hacer .push().
    // Por ahora, arreglemos primero que se VEA la lista.
    this.ejercicios.agregarEjercicio(this.nuevoNombre, this.nuevoVolumen);
    // Para ver el cambio, deberíamos recargar la lista
    this.rutina$ = this.ejercicios.getRutina(); 
    this.nuevoNombre = '';
    this.nuevoVolumen = '';
  }
}


