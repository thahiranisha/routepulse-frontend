import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly formBuilder = inject(FormBuilder);

  protected readonly showPassword = signal(false);
  protected readonly submitted = signal(false);
  protected readonly message = signal('');

  protected readonly loginForm = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    rememberMe: [false],
  });

  protected togglePassword(): void {
    this.showPassword.update((visible) => !visible);
  }

  protected login(): void {
    this.submitted.set(true);
    this.message.set('');

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    /*
     * Later, this will call:
     * POST /api/auth/login
     *
     * Never log the password or store it in the browser.
     */
    this.message.set('The form is working. Next, we will connect it to Spring Boot.');
  }

  protected continueWithGoogle(): void {
    this.message.set(
      'Google authentication will be enabled after configuring Spring Boot OAuth 2.0.',
    );
  }
}
