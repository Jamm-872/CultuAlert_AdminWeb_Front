import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./shared/header/header.component";
import { LoginComponent } from "./auth/login/login.component";
import { ForgotPasswordComponent } from './auth/forgot-password/forgot-password.component';
import { CodeVerifyComponent } from './auth/code-verify/code-verify.component';
import { FormsModule } from '@angular/forms';
import { MatPaginatorModule } from '@angular/material/paginator';
import {NgxPaginationModule} from 'ngx-pagination';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';


@Component({
  selector: 'app-root',
  standalone: true,
  
  imports: [
    RouterOutlet,
    HeaderComponent,
    LoginComponent,
    ForgotPasswordComponent,
    CodeVerifyComponent,
    FormsModule,
    MatPaginatorModule,
    NgxPaginationModule,
    MatButtonModule,
    MatDialogModule
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'CultuAlert_Adminweb';
}
