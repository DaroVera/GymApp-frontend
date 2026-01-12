import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-perfil',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil {

  usuario = {
    nombre: 'Dario',
    edad: 40,
    peso: 80,
    altura: 1.69
  };

  mensaje : string = ''; //para mostrar feedback al guardar

  //Lógica de negocio IMC
  get imc(): number {
    if (this.usuario.altura > 0) {
      return this.usuario.peso / (this.usuario.altura * this.usuario.altura);
    }
    return 0;
  }

  //Método para el botón guardar
  guardarPerfil() {
    //Aquí iría la llamada al backend (PUT  /api/usuario)
    console.log('datos a enviar al backend', this.usuario);

    this.mensaje = 'Datos actualizados correctamente';

    //Borramos el mensaje luego de 3 segundos para que quede limpio
    setTimeout(() => {
      this.mensaje = '';
    }, 3000);
  }
}
