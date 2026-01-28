import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatIconModule} from '@angular/material/icon';
import { Router } from '@angular/router';
import { Login } from '../../models/login';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, MatIconModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  /*
  Usuarios:
    { nombreUsuario: 'user1', contrasenia: '1234',}
    { nombreUsuario: 'user2', contrasenia: '1234',}  
  */

  // Modelo de login
  usuario: Login = new Login('', '');

  changetype: boolean = true;
  darktheme: boolean = false;
  modal: boolean = false;

  constructor(
    private router: Router,
    private authService: AuthService,
  ) {}

  pass = document.getElementById("password")
  icon1 = document.getElementById("view_icon1")
  icon2 = document.getElementById("view_icon2")

  viewpass(){
    this.changetype = !this.changetype
  }

   onLogin(): void {
    console.log('usuario:', this.usuario);
    
    const success = this.authService.login(this.usuario);
    console.log('login success:', success);

    if (!success) {
      this.darktheme = true;
      this.modal = true;
    } else {
      this.router.navigate(['/']);
    }
  }

  close(){
    this.darktheme = false;
    this.modal = false;
  }
  
}
