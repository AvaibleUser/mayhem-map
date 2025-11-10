import { AuthApi } from '@/auth/api/auth-api';
import { LoginInfo } from '@/auth/models/user.model';
import { loginSchema } from '@/auth/pages/login/login.schema';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Group } from '@shared/components/field/group/group';
import { AlertStore } from '@shared/stores/alert-store';
import { AuthStore } from '@shared/stores/auth-store';

@Component({
  selector: 'auth-login',
  imports: [ReactiveFormsModule, Group, RouterModule],
  templateUrl: './login.html',
  styles: ``,
})
export class Login {
  private readonly formBuilder = inject(FormBuilder);
  private readonly authApi = inject(AuthApi);
  private readonly alertStore = inject(AlertStore);
  private readonly authStore = inject(AuthStore);
  private readonly router = inject(Router);

  readonly loginSchema = loginSchema;
  readonly loginForm = this.formBuilder.group({});

  waiting = false;

  login() {
    this.waiting = true;
    if (this.loginForm.invalid) {
      this.alertStore.addAlert({
        message: 'Revisa los campos inválidos',
        type: 'error',
      });
      this.waiting = false;
      return;
    }

    const credentials = this.loginForm.getRawValue() as LoginInfo;
    this.authApi.login(credentials).subscribe({
      next: (token) => {
        this.authStore.updateSession({
          id: token._id,
          token: token.token,
          name: token.name,
          role: token.role,
        });
        this.alertStore.addAlert({
          message: 'Sesión iniciada correctamente',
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
