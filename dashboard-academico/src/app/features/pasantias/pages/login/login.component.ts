import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PasantiaService } from '../../services/pasantia.service';

@Component({
  selector: 'app-login-pasantias',
  standalone: false,
  template: `
    <div class="login-container">
      <div class="login-card">
        <div class="login-header">
          <svg class="login-icon" viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#4F46E5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
          </svg>
          <h2>Pasantías FP-UNA</h2>
          <p>Ingresá tus credenciales para acceder al gestor de pasantías</p>
        </div>

        <form (ngSubmit)="onLogin()" class="login-form">
          <div class="form-group">
            <label for="email">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#6B7280" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              Correo institucional
            </label>
            <input
              id="email"
              type="email"
              [(ngModel)]="email"
              name="email"
              placeholder="tu_correo@fpuna.edu.py"
              required
            />
          </div>

          <div class="form-group">
            <label for="password">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#6B7280" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              [(ngModel)]="password"
              name="password"
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" class="btn-login">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 6px;">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
              <polyline points="10 17 15 12 10 7"/>
              <line x1="15" y1="12" x2="3" y2="12"/>
            </svg>
            Ingresar
          </button>
        </form>

        <p *ngIf="error" class="error-msg">{{ error }}</p>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #F0F4FF 0%, #E8ECF8 100%);
      padding: 24px;
    }
    .login-card {
      background: rgba(255,255,255,0.95);
      backdrop-filter: blur(12px);
      border-radius: 16px;
      border: 1px solid rgba(255,255,255,0.8);
      padding: 40px;
      width: 100%;
      max-width: 420px;
      box-shadow: 0 8px 32px rgba(45,59,142,0.08);
    }
    .login-header {
      text-align: center;
      margin-bottom: 32px;
    }
    .login-icon {
      background: #EEF2FF;
      padding: 12px;
      border-radius: 14px;
      margin-bottom: 16px;
    }
    h2 {
      font-size: 20px;
      font-weight: 600;
      color: #111827;
      margin: 0 0 8px;
    }
    .login-header p {
      font-size: 14px;
      color: #6B7280;
      margin: 0;
    }
    .login-form {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .form-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    label {
      font-size: 13px;
      font-weight: 600;
      color: #374151;
    }
    input {
      padding: 10px 14px;
      border: 1.5px solid #E5E7EB;
      border-radius: 10px;
      font-size: 14px;
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
      background: #FAFBFC;
    }
    input:focus {
      border-color: #4F46E5;
      box-shadow: 0 0 0 4px rgba(79,70,229,0.1);
      background: #fff;
    }
    input::placeholder {
      color: #9CA3AF;
    }
    .btn-login {
      background: linear-gradient(135deg, #2D3B8E 0%, #1E2A6E 100%);
      color: #fff;
      border: none;
      border-radius: 10px;
      padding: 12px;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.15s, box-shadow 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .btn-login:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(45,59,142,0.3);
    }
    .btn-login:active {
      transform: translateY(0);
    }
    .error-msg {
      color: #DC2626;
      font-size: 13px;
      text-align: center;
      margin-top: 12px;
    }
  `]
})
export class LoginPasantiasComponent {
  email = '';
  password = '';
  error = '';

  constructor(private router: Router, private pasantiaService: PasantiaService) {}

  onLogin(): void {
    if (!this.email.trim() || !this.password.trim()) {
      this.error = 'Completá todos los campos';
      return;
    }

    this.pasantiaService.iniciarExpediente();

    const destino = this.pasantiaService.hasExpedienteActivo() ? '/pasantias/gestionar' : '/';
    this.router.navigateByUrl(destino);
  }
}
