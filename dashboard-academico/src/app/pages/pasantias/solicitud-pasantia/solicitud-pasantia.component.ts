import { Component } from '@angular/core';

interface DocumentoRequerido {
  nombre: string;
  descripcion: string;
  archivo: File | null;
  subido: boolean;
}

@Component({
  selector: 'app-solicitud-pasantia',
  standalone: false,
  template: `
    <div class="solicitud-container">
      <div class="page-header">
        <div class="page-header-left">
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="#2D3B8E"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="page-icon"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
          <div>
            <h1 class="page-title">Solicitud de Pasantía</h1>
            <p class="page-subtitle">
              Completá el formulario para iniciar tu solicitud de pasantía
            </p>
          </div>
        </div>
        <div class="page-status">
          <span class="status-badge status-pending">Pendiente</span>
        </div>
      </div>

      <form (ngSubmit)="onSubmit()" class="solicitud-form">
        <div class="wizard-header">
          <button
            type="button"
            class="step-pill"
            *ngFor="let step of steps; let i = index"
            [class.active]="currentStep === i"
            [class.completed]="i < currentStep"
            [attr.aria-current]="currentStep === i ? 'step' : null"
            (click)="goToStep(i)"
          >
            <span class="step-index">{{ i + 1 }}</span>
            <div>
              <p class="step-title">{{ step.label }}</p>
              <p class="step-hint">{{ step.hint }}</p>
            </div>
          </button>
        </div>

        <div class="wizard-step">
          <div *ngIf="currentStep === 0" class="form-section">
            <div class="section-header">
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="#2D3B8E"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>

              <h3>Datos del Estudiante</h3>
            </div>

            <div class="student-grid">
              <div class="form-control campo-cedula">
                <label>Cédula de Identidad</label>
                <input
                  type="text"
                  [(ngModel)]="formData.cedula"
                  name="cedula"
                  placeholder="Ej: 1234567"
                  (blur)="buscarEstudiante()"
                  (keyup.enter)="buscarEstudiante()"
                  required
                />
                <small class="help-text">Ingresá la cédula para cargar datos automáticamente</small>
              </div>

              <div class="form-control campo-nombre">
                <label>Nombre</label>
                <input
                  type="text"
                  [(ngModel)]="formData.nombre"
                  name="nombre"
                  [readonly]="studentLoaded"
                  required
                />
              </div>

              <div class="form-control campo-apellido">
                <label>Apellido</label>
                <input
                  type="text"
                  [(ngModel)]="formData.apellido"
                  name="apellido"
                  [readonly]="studentLoaded"
                  required
                />
              </div>

              <div *ngIf="studentNotFound" class="form-note-grid">
                CI no encontrada. Ingresá nombre y apellido manualmente.
              </div>

              <div class="form-control campo-carrera">
                <label>Carrera</label>
                <select [(ngModel)]="formData.carrera" name="carrera" required>
                  <option value="">Seleccioná tu carrera</option>
                  <option value="Ingeniería Informática">Ingeniería Informática</option>
                  <option value="Análisis de Sistemas">Análisis de Sistemas</option>
                </select>
              </div>

              <div class="form-control campo-enfasis">
                <label>Énfasis</label>
                <input
                  type="text"
                  [(ngModel)]="formData.enfasis"
                  name="enfasis"
                  placeholder="Ej: Desarrollo de Software"
                  required
                />
              </div>

              <div class="form-control campo-promedio">
                <label>Promedio general</label>
                <input
                  type="text"
                  [(ngModel)]="formData.promedio"
                  name="promedio"
                  placeholder="Ej: 4.8"
                  required
                />
              </div>

              <div class="form-control campo-semestre">
                <label>Semestre</label>
                <input
                  type="text"
                  [(ngModel)]="formData.semestre"
                  name="semestre"
                  placeholder="Ej: Octavo"
                  required
                />
              </div>

              <div class="form-control campo-sede">
                <label>Sede</label>
                <select [(ngModel)]="formData.sede" name="sede" required>
                  <option value="">Seleccioná tu sede</option>
                  <option value="Central">Central</option>
                  <option value="Villarica">Villarica</option>
                  <option value="Coronel Oviedo">Coronel Oviedo</option>
                </select>
              </div>

              <div class="form-control campo-tramite">
                <label>Tipo de Trámite</label>
                <select [(ngModel)]="formData.tramite" name="tramite" required>
                  <option value="">Seleccioná el tipo de trámite</option>
                  <option value="Solicitud de Nota Oficial">Solicitar Nota Oficial</option>
                  <option value="Ya trabaja en la organización">
                    Ya trabajo en la organización
                  </option>
                </select>
              </div>

              <div class="form-control campo-area">
                <label>Area de Realizacion de Pasantia</label>
                <input
                  type="text"
                  [(ngModel)]="formData.area"
                  name="area"
                  placeholder="Ej: desarrollo"
                  required
                />
              </div>

              <div class="form-control campo-objetivo">
                <label>Objetivo de la pasantía</label>
                <input
                  type="text"
                  [(ngModel)]="formData.objetivo"
                  name="objetivo"
                  placeholder="Desribe los objetivos"
                  required
                />
              </div>

              <div class="form-control campo-email">
                <label>Email del estudiante</label>
                <input
                  type="email"
                  [(ngModel)]="formData.email"
                  name="email"
                  placeholder="ejemplo@correo.com"
                  required
                />
              </div>

              <div class="form-control campo-telefono">
                <label>Teléfono</label>
                <input
                  type="text"
                  [(ngModel)]="formData.telefono"
                  name="telefono"
                  placeholder="0981234567"
                  required
                />
              </div>

              <div class="form-control campo-direccion">
                <label>Dirección</label>
                <input
                  type="text"
                  [(ngModel)]="formData.direccion"
                  name="direccion"
                  placeholder="Calle, número, barrio, ciudad"
                  required
                />
              </div>
            </div>
          </div>

          <div *ngIf="currentStep === 1" class="form-section">
            <div class="section-header">
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="#2D3B8E"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 5v16" />
              </svg>

              <h3>Datos de la Empresa</h3>
            </div>

            <div class="student-grid">
              <div class="form-control campo-nombre">
                <label>Nombre</label>
                <input
                  type="text"
                  [(ngModel)]="formData.empresa"
                  name="empresa"
                  placeholder="Nombre de la organización"
                  required
                />
              </div>

              <div class="form-control campo-enfasis">
                <label>Horas Pasantia</label>
                <input
                  type="tel"
                  [(ngModel)]="formData.horas"
                  name="horasPasantia"
                  placeholder="Ej: 240, 300, etc"
                />
              </div>

              <div class="form-control campo-carrera">
                <label>Dirección</label>
                <input
                  type="text"
                  [(ngModel)]="formData.direccionEmpresa"
                  name="direccionEmpresa"
                  placeholder="Dirección completa"
                  required
                />
              </div>

              <div class="form-control campo-enfasis">
                <label>Ciudad</label>
                <input
                  type="text"
                  [(ngModel)]="formData.ciudadEmpresa"
                  name="ciudadEmpresa"
                  placeholder="Ciudad"
                  required
                />
              </div>

              <div class="form-control campo-enfasis">
                <label>Teléfono</label>
                <input
                  type="tel"
                  [(ngModel)]="formData.telefonoEmpresa"
                  name="telefonoEmpresa"
                  placeholder="Ej: 021 123 456"
                  required
                />
              </div>

              <div class="form-control campo-enfasis">
                <label>Email</label>
                <input
                  type="email"
                  [(ngModel)]="formData.email"
                  name="emailEmpresa"
                  placeholder="Ej: info@empresa.com"
                />
              </div>

              <div class="form-control campo-area">
                <label>Nombre del Directivo</label>
                <input
                  type="text"
                  [(ngModel)]="formData.nombre"
                  name="nombreDirectivo"
                  placeholder="Nombre del directivo principal"
                />
              </div>

              <div class="form-control campo-area">
                <label>Cargo del Directivo</label>
                <input
                  type="text"
                  [(ngModel)]="formData.cargo"
                  name="cargo"
                  placeholder=""
                  required
                />
              </div>

              <div class="form-control campo-area">
                <label>Nombre del Contacto</label>
                <input
                  type="text"
                  [(ngModel)]="formData.nombre"
                  name="nombreContacto"
                  placeholder="Nombre del contacto"
                />
              </div>

              <div class="form-control campo-area">
                <label>Cargo del Contacto</label>
                <input
                  type="text"
                  [(ngModel)]="formData.cargo"
                  name="cargo"
                  placeholder="Cargo del contacto"
                  required
                />
              </div>
            </div>
          </div>

          <div *ngIf="currentStep === 2" class="form-section">
            <div class="section-header">
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="#2D3B8E"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>

              <h3>Datos del Tutor de Pasantía</h3>
            </div>

            <div class="student-grid">
              <div class="form-control campo-enfasis">
                <label>Nombre del Tutor de Pasantía</label>
                <input
                  type="text"
                  [(ngModel)]="formData.nombre"
                  name="tutor"
                  placeholder="Nombre y Apellido"
                  required
                />
              </div>

              <div class="form-control campo-enfasis">
                <label>Asignatura</label>
                <input
                  type="text"
                  [(ngModel)]="formData.asignatura"
                  name="asignatura"
                  placeholder=""
                />
              </div>

              <div class="form-control campo-enfasis">
                <label>Telefono</label>
                <input type="text" [(ngModel)]="formData.telefono" name="telefono" placeholder="" />
              </div>
            </div>
          </div>

          <div *ngIf="currentStep === 3" class="form-section">
            <div class="section-header">
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="#2D3B8E"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
              <h3>Documentos Requeridos</h3>
            </div>
            <p class="docs-hint">
              Adjuntá los siguientes documentos en formato PDF o imagen (máx. 5MB cada uno)
            </p>

            <div class="docs-list">
              <div class="doc-item" *ngFor="let doc of documentos; let i = index">
                <div class="doc-info">
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="none"
                    stroke="#6B7280"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                  <div>
                    <p class="doc-nombre">{{ doc.nombre }}</p>
                    <p class="doc-desc">{{ doc.descripcion }}</p>
                  </div>
                </div>
                <div class="doc-actions">
                  <label class="file-btn" [class.has-file]="doc.subido">
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                    {{ doc.subido ? 'Reemplazar' : 'Adjuntar' }}
                    <input
                      type="file"
                      hidden
                      (change)="onFileSelected($event, i)"
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                  </label>
                  <span class="doc-status" *ngIf="doc.subido">
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="#4CAF50"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    Adjuntado
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="form-actions">
          <button type="button" class="btn-cancel" routerLink="../gestionar">Cancelar</button>
          <button type="button" class="btn-cancel" *ngIf="currentStep > 0" (click)="prevStep()">
            Atrás
          </button>
          <button
            type="button"
            class="btn-submit"
            *ngIf="currentStep < steps.length - 1"
            [disabled]="!stepValid()"
            (click)="nextStep()"
          >
            Continuar
          </button>
          <button
            type="submit"
            class="btn-submit"
            *ngIf="currentStep === steps.length - 1"
            [disabled]="!isFormValid()"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              style="vertical-align: middle; margin-right: 6px;"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            Enviar Solicitud
          </button>
        </div>
      </form>
    </div>

    <div class="toast" *ngIf="showToast">
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="#4CAF50"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
      {{ toastMsg }}
    </div>
  `,
  styles: [
    `
      .solicitud-container {
        max-width: 1100px;
        margin: 0 auto;
        padding: 0 12px;
      }

      /* ── Page Header ── */
      .page-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 14px;
        gap: 12px;
        flex-wrap: wrap;
      }

      .page-header-left {
        display: flex;
        align-items: center;
        gap: 14px;
      }

      .page-icon {
        width: 38px;
        height: 38px;
        padding: 8px;
        background: #eef2ff;
        border-radius: 10px;
      }

      .page-title {
        font-size: 19px;
        font-weight: 700;
        color: #111827;
        margin: 0;
      }

      .page-subtitle {
        font-size: 13px;
        color: #6b7280;
        margin: 2px 0 0;
      }

      .status-badge {
        display: inline-flex;
        align-items: center;
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 500;
      }

      .status-pending {
        background: #fff8e1;
        color: #f57f17;
      }

      /* ── Wizard Header ── */
      .wizard-header {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin-bottom: 14px;
      }

      .step-pill {
        display: flex;
        align-items: center;
        gap: 10px;
        flex: 1 1 160px;
        padding: 9px 12px;
        border: 1px solid #e5e7eb;
        border-radius: 12px;
        background: #f8faff;
        cursor: pointer;
        text-align: left;
      }

      .step-pill.active {
        background: #eef2ff;
        border-color: #2d3b8e;
      }

      .step-pill.completed {
        background: #eff6ee;
        border-color: #4caf50;
      }

      .step-index {
        width: 26px;
        height: 26px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        font-size: 12px;
        font-weight: 700;
        color: #2d3b8e;
        background: #fff;
        border: 1px solid #d1d5db;
      }

      .step-pill.completed .step-index {
        background: #4caf50;
        color: #fff;
        border-color: transparent;
      }

      .step-title {
        margin: 0;
        font-size: 13px;
        font-weight: 600;
      }

      .step-hint {
        margin: 0;
        font-size: 11px;
        color: #6b7280;
      }

      /* ── Step Container ── */
      .wizard-step {
        max-height: 65vh;
        overflow-y: auto;
        padding-right: 6px;
      }

      /* ── Form Sections ── */
      .form-section {
        background: #fff;
        border: 1px solid #e5e7eb;
        border-radius: 12px;
        padding: 14px 16px;
        margin-bottom: 10px;
      }

      .section-header {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 14px;
        padding-bottom: 6px;
        border-bottom: 1px solid #f3f4f6;
      }

      .section-header h3 {
        font-size: 15px;
        font-weight: 600;
        margin: 0;
        color: #111827;
      }

      /* ── NUEVA MAQUETACIÓN CSS GRID INTELIGENTE (12 Columnas) ── */
      .student-grid {
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        gap: 14px 16px;
      }

      .form-control {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      /* Definición del ancho de campos proporcionales */
      .campo-cedula {
        grid-column: span 4;
      }
      .campo-nombre {
        grid-column: span 4;
      }
      .campo-apellido {
        grid-column: span 4;
      }
      .campo-carrera {
        grid-column: span 8;
      }
      .campo-enfasis {
        grid-column: span 4;
      }
      .campo-promedio {
        grid-column: span 2;
      }
      .campo-semestre {
        grid-column: span 3;
      }
      .campo-sede {
        grid-column: span 7;
      }
      .campo-tramite {
        grid-column: span 6;
      }
      .campo-area {
        grid-column: span 6;
      }
      .campo-objetivo {
        grid-column: span 12;
      }

      .campo-email {
        grid-column: span 6;
      }
      .campo-direccion {
        grid-column: span 8;
      }
      .campo-telefono {
        grid-column: span 4;
      }

      .form-note-grid {
        grid-column: span 12;
        background-color: #fef2f2;
        color: #dc2626;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 12px;
        border-left: 4px solid #dc2626;
      }

      .help-text {
        color: #6b7280;
        font-size: 11px;
        margin-top: 2px;
      }

      /* ── Estructura Clásica para pasos antiguos ── */
      .form-row {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
        margin-bottom: 14px;
      }

      .form-group {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      .form-group-full {
        grid-column: 1 / -1;
      }

      label {
        font-size: 12px;
        font-weight: 600;
        color: #374151;
      }

      input,
      select,
      textarea {
        padding: 8px 12px;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        font-size: 13px;
        background: #fafbfc;
        outline: none;
        transition: 0.2s;
      }

      input:focus,
      select:focus,
      textarea:focus {
        border-color: #2d3b8e;
        box-shadow: 0 0 0 3px rgba(45, 59, 142, 0.08);
        background: #fff;
      }

      textarea {
        resize: vertical;
        min-height: 80px;
      }

      /* ── Docs ── */
      .docs-hint {
        font-size: 12px;
        color: #6b7280;
        margin: -6px 0 10px;
      }

      .docs-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .doc-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px;
        background: #f9fafb;
        border: 1px solid #f3f4f6;
        border-radius: 8px;
      }

      .doc-info {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .doc-nombre {
        font-size: 13px;
        font-weight: 500;
        margin: 0;
      }

      .doc-desc {
        font-size: 11px;
        color: #9ca3af;
        margin: 2px 0 0;
      }

      .file-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 10px;
        border: 1px solid #d1d5db;
        border-radius: 6px;
        font-size: 12px;
        background: #fff;
        cursor: pointer;
      }

      .file-btn:hover {
        border-color: #2d3b8e;
        color: #2d3b8e;
      }

      .file-btn.has-file {
        border-color: #4caf50;
        color: #4caf50;
      }

      .doc-status {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        color: #4caf50;
        margin-left: 8px;
      }

      /* ── Actions ── */
      .form-actions {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
        margin-top: 14px;
      }

      .btn-cancel {
        padding: 8px 16px;
        border: 1px solid #d1d5db;
        border-radius: 8px;
        background: #fff;
        font-size: 14px;
        cursor: pointer;
        font-weight: 500;
      }

      .btn-submit {
        padding: 8px 18px;
        background: linear-gradient(135deg, #2d3b8e, #1e2a6e);
        color: #fff;
        border: none;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        font-size: 14px;
      }

      .btn-submit:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      /* ── Toast ── */
      .toast {
        position: fixed;
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%);
        background: #111827;
        color: #fff;
        padding: 12px 18px;
        border-radius: 8px;
        font-size: 13px;
        display: flex;
        align-items: center;
        gap: 8px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
        z-index: 9999;
      }

      /* Responsive para pantallas chicas */
      @media (max-width: 768px) {
        .student-grid {
          grid-template-columns: 1fr;
          gap: 12px;
        }
        .student-grid > * {
          grid-column: span 1 !important;
        }
        .form-row {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class SolicitudPasantiaComponent {
  showToast = false;
  toastMsg = '';
  studentLoaded = false;
  studentChecked = false;
  studentNotFound = false;
  currentStep = 0;

  steps = [
    { label: 'Del Pasante', hint: 'Datos del estudiante' },
    { label: 'De la Organización', hint: 'Datos de la organización' },
    { label: 'Del Tutor Orientador', hint: 'Datos del Tutor Orientador' },
    { label: 'Documentos', hint: 'Adjuntá lo requerido' },
  ];

  formData = {
    nombre: '',
    apellido: '',
    cedula: '',
    email: '',
    telefono: '',
    direccion: '',
    tramite: '',
    carrera: '',
    sede: '',
    semestre: '',
    promedio: '',
    enfasis: '',
    empresa: '',
    ruc: '',
    direccionEmpresa: '',
    ciudadEmpresa: '',
    telefonoEmpresa: '',
    area: '',
    areaRealizacion: '',
    supervisor: '',
    cargo: '',
    cargoSupervisor: '',
    emailSupervisor: '',
    telSupervisor: '',
    fechaInicio: '',
    fechaFin: '',
    horas: '',
    objetivo: '',
    asignatura: '',
    descripcion: '',
  };

  documentos: DocumentoRequerido[] = [
    {
      nombre: 'Cédula de Identidad (PDF)',
      descripcion: 'Escaneado legible frente y dorso',
      archivo: null,
      subido: false,
    },
    {
      nombre: 'Currículum Vitae (PDF)',
      descripcion: 'CV actualizado con foto',
      archivo: null,
      subido: false,
    },
    {
      nombre: 'Constancia Laboral (PDF)',
      descripcion: 'Constancia Laboral Actualizada',
      archivo: null,
      subido: false,
    },
  ];

  onFileSelected(event: Event, index: number): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      if (file.size > 5 * 1024 * 1024) {
        this.showToastMsg('El archivo supera los 5MB');
        return;
      }
      this.documentos[index].archivo = file;
      this.documentos[index].subido = true;
    }
  }

  isFormValid(): boolean {
    return this.steps.every((_, index) => this.stepValidAt(index));
  }

  stepValid(): boolean {
    return this.stepValidAt(this.currentStep);
  }

  stepValidAt(stepIndex: number): boolean {
    if (stepIndex === 0) {
      return (
        this.formData.cedula.trim() !== '' &&
        this.formData.nombre.trim() !== '' &&
        this.formData.apellido.trim() !== '' &&
        this.formData.email.trim() !== '' &&
        this.formData.promedio.trim() !== '' &&
        this.formData.enfasis.trim() !== '' &&
        this.formData.carrera.trim() !== '' &&
        this.formData.sede.trim() !== '' &&
        this.formData.semestre.trim() !== '' &&
        this.formData.direccion.trim() !== '' &&
        this.formData.telefono.trim() !== ''
      );
    }
    if (stepIndex === 1) {
      // Organización (Paso 1)
      return (
        this.formData.nombre.trim() !== '' &&
        this.formData.direccion.trim() !== '' &&
        this.formData.email.trim() !== '' &&
        this.formData.cargo.trim() !== '' &&
        this.formData.horas.trim() !== '' &&
        this.formData.ciudadEmpresa.trim() !== '' &&
        this.formData.telefonoEmpresa.trim() !== ''
      );
    }
    if (stepIndex === 2) {
      // Tutor/Orientador (Paso 2)
      return (
        this.formData.nombre.trim() !== '' &&
        this.formData.asignatura.trim() !== '' &&
        this.formData.telefono.trim() !== ''
      );
    }
    if (stepIndex === 3) {
      // Documentos (Paso 3)
      return this.documentos.every((d) => d.subido);
    }
    return false;
  }

  goToStep(stepIndex: number): void {
    this.currentStep = stepIndex;
  }

  nextStep(): void {
    if (this.currentStep < this.steps.length - 1 && this.stepValid()) {
      this.currentStep += 1;
    }
  }

  prevStep(): void {
    if (this.currentStep > 0) {
      this.currentStep -= 1;
    }
  }

  buscarEstudiante(): void {
    const ced = this.formData.cedula?.trim();
    if (!ced) return;

    const base: Record<
      string,
      { nombre: string; apellido: string; carrera?: string; sede?: string }
    > = {
      '1234567': {
        nombre: 'Juan',
        apellido: 'Pérez',
        carrera: 'Ingeniería Informática',
        sede: 'Central',
      },
      '7654321': {
        nombre: 'María',
        apellido: 'González',
        carrera: 'Análisis de Sistemas',
        sede: 'Villarica',
      },
    };

    const found = base[ced];
    this.studentChecked = true;
    if (found) {
      this.formData.nombre = found.nombre;
      this.formData.apellido = found.apellido;
      if (found.carrera) this.formData.carrera = found.carrera;
      if (found.sede) this.formData.sede = found.sede;
      this.studentLoaded = true;
      this.studentNotFound = false;
      this.showToastMsg('Datos del estudiante cargados automáticamente.');
    } else {
      this.studentLoaded = false;
      this.studentNotFound = true;
    }
  }

  showToastMsg(msg: string): void {
    this.toastMsg = msg;
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
    }, 4000);
  }

  onSubmit(): void {
    if (this.isFormValid()) {
      this.showToastMsg('¡Solicitud enviada con éxito!');
      console.log('Datos enviados:', this.formData, this.documentos);
    } else {
      this.showToastMsg('Por favor completa todos los campos requeridos.');
    }
  }
}
