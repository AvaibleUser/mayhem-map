import { AuthApi } from '@/auth/api/auth-api';
import { AddUser } from '@/auth/models/user.model';
import { registerSchema } from '@/auth/pages/register/register.schema';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Group } from '@shared/components/field/group/group';
import { AlertStore } from '@shared/stores/alert-store';
import { AuthStore } from '@shared/stores/auth-store';

@Component({
  selector: 'auth-register',
  imports: [ReactiveFormsModule, Group],
  templateUrl: './register.html',
  styles: ``,
})
export class Register {
  private readonly formBuilder = inject(FormBuilder);
  private readonly authApi = inject(AuthApi);
  private readonly alertStore = inject(AlertStore);
  private readonly authStore = inject(AuthStore);
  private readonly router = inject(Router);

  readonly registerSchema = registerSchema;
  readonly registerForm = this.formBuilder.group({});

  waiting = false;

  register() {
    this.waiting = true;
    if (this.registerForm.invalid) {
      this.alertStore.addAlert({
        message: 'Revisa los campos inválidos',
        type: 'error',
      });
      this.waiting = false;
      return;
    }

    const user = this.registerForm.getRawValue() as AddUser;
    if (user.password !== user.confirmPassword) {
      this.alertStore.addAlert({
        message: 'Las contraseñas no coinciden',
        type: 'error',
      });
      this.waiting = false;
      return;
    }

    this.authApi.register(user).subscribe({
      next: (token) => {
        this.authStore.updateSession({
          id: token._id,
          token: token.token,
          name: token.name,
          role: token.role,
        });
        this.alertStore.addAlert({
          message: 'Usuario registrado correctamente',
          type: 'success',
        });
        this.waiting = false;
        this.router.navigate(['/disasters']);
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
        this.alertStore.addAlert({
          message: error.error.message,
          type: 'error',
        });
        this.waiting = false;
      },
    });
  }
}
