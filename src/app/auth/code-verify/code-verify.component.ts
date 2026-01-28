import { Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-code-verify',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './code-verify.component.html',
  styleUrl: './code-verify.component.css'
})
export class CodeVerifyComponent {

  constructor(
    private router: Router,
  
  ){}

  inputs = document.querySelectorAll('.input_otp input')

  input1:string ="";
  input2:string ="";
  input3:string ="";
  input4:string ="";

  move(fromtxt:any,totxt:any){
    var length = this.input1.length
    var max = fromtxt.getAttribute('maxlength');
    
    if(length == max){
      console.log(this.input1)
      console.log(this.input2)
      console.log(this.input3)
      console.log(this.input4)
      totxt.focus();
    }
  }

  ir(){
    this.router.navigate(['/newpassword'])
  }

}

