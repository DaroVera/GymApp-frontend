import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Entrenamientos } from './entrenamientos/entrenamientos';
import { Nutricion } from './nutricion/nutricion';
import { Perfil } from './perfil/perfil';
import { PaginaError } from './pagina-error/pagina-error';
import { CalculadoraRm } from './calculadora-rm/calculadora-rm';
import { GeneradorRutina } from './generador-rutina/generador-rutina';


export const routes: Routes = [

    //1: la raíz (localhost:4200/) INICIO
    {path: '', component: Home},

    //2: Funcionalidades
    {path: 'entrenamientos', component: Entrenamientos},
    {path: 'nutricion', component: Nutricion},
    {path: 'perfil', component: Perfil},
    {path: 'calculadora', component: CalculadoraRm},
    {path: 'generador', component: GeneradorRutina},

    //RUTAS DE ERROR (siempre al final)
    //Si la ruta no existe mostrar el componente de error
    {path: '**', component: PaginaError}
];
