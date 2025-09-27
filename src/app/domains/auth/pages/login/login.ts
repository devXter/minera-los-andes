import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PrimaryButtonComponent } from "../../../../shared/ui/button/primary/primary";

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, PrimaryButtonComponent],
  templateUrl: './login.html',
  styleUrl: './login.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Login {
  private fb = new FormBuilder();

  // Estado de carga usando signals
  isLoading = signal(false);

  // Formulario reactivo
  loginForm: FormGroup = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]],
    remember: [false]
  });

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading.set(true);

      // Simular llamada de autenticación
      const credentials = this.loginForm.value;
      console.log('Login attempt:', credentials);

      // TODO: Implementar lógica de autenticación real
      setTimeout(() => {
        this.isLoading.set(false);
      }, 2000);
    } else {
      // Marcar todos los campos como tocados para mostrar errores
      Object.keys(this.loginForm.controls).forEach(key => {
        this.loginForm.get(key)?.markAsTouched();
      });
    }
  }

  onForgotPassword(): void {
    console.log('Forgot password clicked');
    // TODO: Implementar lógica para recuperar contraseña
  }
}
