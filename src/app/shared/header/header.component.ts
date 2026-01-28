import { Component } from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  session: any = null;

  img_url: string = 'https://images.ctfassets.net/h';
  
   constructor(
      private router: Router,
      private authService: AuthService,
    ) {}

    ngOnInit(): void {
    console.log('Header iniciado');
    this.session = this.authService.getUser();
    console.log('Sesión actual:', this.session);
  }
    
    logout(): void {
    this.authService.logout();
  }

  isLogged(): boolean {
    return this.authService.isAuthenticated();
  }

}
