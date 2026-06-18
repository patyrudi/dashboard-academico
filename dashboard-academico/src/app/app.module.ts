import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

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
    SugerenciaPasantiaComponent
  ],
  imports: [BrowserModule, FormsModule, AppRoutingModule, SharedModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [AppComponent],
})
export class AppModule {}
