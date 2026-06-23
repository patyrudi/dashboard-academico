// app.module.ts
import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

// Angular Material Imports
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';
import { MatStepperModule } from '@angular/material/stepper';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AccessDetailComponent } from './pages/access-detail/access-detail.component';
import { SharedModule } from './shared.module';

// Componentes de Pasantias
import { PasantiasShellComponent } from './features/pasantias/pages/pasantias-shell/pasantias-shell.component';
import { GestionPasantiaComponent } from './features/pasantias/pages/gestion-pasantia/gestion-pasantia.component';
import { ReglamentoComponent } from './features/pasantias/pages/reglamento/reglamento.component';
import { SolicitudPasantiaComponent } from './features/pasantias/pages/solicitud-pasantia/solicitud-pasantia.component';
import { TutorPasantiaComponent } from './features/pasantias/pages/tutor-pasantia/tutor-pasantia.component';
import { CoordinacionPasantiaComponent } from './features/pasantias/pages/coordinacion-pasantia/coordinacion-pasantia.component';
import { AdminPasantiaComponent } from './features/pasantias/pages/admin-pasantia/admin-pasantia.component';
import { LoginPasantiasComponent } from './features/pasantias/pages/login/login.component';
import { SugerenciaPasantiaComponent } from './features/pasantias/pages/sugerencia-pasante/sugerencia-pasantia.component';
import { InformePasanteComponent } from './features/pasantias/pages/informe-pasante/informe-pasante.component';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    AccessDetailComponent,
    PasantiasShellComponent,
    GestionPasantiaComponent,
    ReglamentoComponent,
    SolicitudPasantiaComponent,
    TutorPasantiaComponent,
    CoordinacionPasantiaComponent,
    AdminPasantiaComponent,
    LoginPasantiasComponent,
    SugerenciaPasantiaComponent, // <--- Mantenemos este nombre que tenías
    InformePasanteComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    SharedModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatListModule,
    MatIconModule,
    MatCheckboxModule,
    MatCardModule,
    MatStepperModule,
  ],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [AppComponent],
})
export class AppModule {}