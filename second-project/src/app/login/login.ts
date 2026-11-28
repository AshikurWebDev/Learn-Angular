import { Component } from '@angular/core';
import { Signup } from '../signup/signup';

@Component({
  imports: [Signup],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  email = "someone@example.com"; 
}
