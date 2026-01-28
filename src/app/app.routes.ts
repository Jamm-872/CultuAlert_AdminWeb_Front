import { NgModule } from '@angular/core';
import { Routes, RouterModule} from '@angular/router';
import { FilesComponent } from './files/files.component';
import { LoginComponent } from './auth/login/login.component';
import { ForgotPasswordComponent } from './auth/forgot-password/forgot-password.component';
import { CodeVerifyComponent } from './auth/code-verify/code-verify.component';
import { NewPasswordComponent } from './auth/new-password/new-password.component';
import { DetailsComponent } from './details/details.component';
import { AuthGuard } from './guards/auth.guard';
import { AuthenticatedGuard } from './guards/authenticated.guard';




export const routes: Routes = [
  {path: '', component: FilesComponent ,canActivate:[AuthGuard]},
  {path: 'login', component: LoginComponent ,canActivate:[AuthenticatedGuard]},
  {path: 'details/:id', component: DetailsComponent ,canActivate:[AuthGuard]},

  /*{path: 'forgotpassword', component: ForgotPasswordComponent,canActivate:[AuthenticatedGuard]},
  {path: 'verifycode', component: CodeVerifyComponent,canActivate:[AuthenticatedGuard]},
  {path: 'newpassword', component: NewPasswordComponent,canActivate:[AuthenticatedGuard]},*/

  
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
  })
  export class AppRoutingModule { }