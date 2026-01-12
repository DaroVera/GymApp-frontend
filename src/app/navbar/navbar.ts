import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router'; 
// Tip: RouterLinkActive sirve para resaltar el menú donde estás parado (clase .active)

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

}
