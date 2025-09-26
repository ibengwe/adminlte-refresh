import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  private route=inject(Router)


  login() {
    // 1️⃣ Navigate to dashboard
    this.route.navigateByUrl('dashboard').then(() => {
      // 2️⃣ Force full page reload after navigation
      window.location.reload();
    });
  }

}
