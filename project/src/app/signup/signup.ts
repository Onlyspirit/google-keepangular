import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule, } from '@angular/forms';
import { first } from 'rxjs';
import { routes } from '../app.routes';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class Signup {
  // constructor() { }
  //injecting http client
  constructor(private router: Router, private route: ActivatedRoute, private _http: HttpClient) { console.log('object'); }
  // signupForm!: FormGroup;
  public builder = inject(FormBuilder)
  signupForm = this.builder.group({
    first_name: ['', [Validators.required, Validators.minLength(5)]],
    last_name: ['', [Validators.required, Validators.minLength(5)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required,
    Validators.minLength(6),
    Validators.pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/)
    ]]
  })
  submitted = false;
  signUp() {
    this.submitted = true;
    console.log(this.signupForm.get('first_name')?.errors);
    console.log(this.signupForm.get('last_name')?.errors);
    console.log(this.signupForm.get('email')?.errors);
    console.log(this.signupForm.get('password')?.errors);
    if (this.signupForm.valid) {

      this._http.post('http://localhost/august_php/frontendreg.php', this.signupForm.value).subscribe(result => console.log(result)
      )
      
      if (this.signupForm.valid) {
        setTimeout(() => {
          this.router.navigate(['/sign-in'])
        }, 3000);
      }
    }
  }
}
