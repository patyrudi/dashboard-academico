import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PasantiasRoutingModule } from './pasantias-routing.module';
import { PasantiasShellComponent } from './pasantias-shell/pasantias-shell.component';
import { GestionPasantiaComponent } from './gestion-pasantia/gestion-pasantia.component';
import { ReglamentoComponent } from './reglamento/reglamento.component';
import { SolicitudPasantiaComponent } from './solicitud-pasantia/solicitud-pasantia.component';
import { TutorPasantiaComponent } from './tutor-pasantia/tutor-pasantia.component';
import { CoordinacionPasantiaComponent } from './coordinacion-pasantia/coordinacion-pasantia.component';
import { AdminPasantiaComponent } from './admin-pasantia/admin-pasantia.component';
import { LoginPasantiasComponent } from './login/login.component';
import { SugerenciaPasantiaComponent } from './sugerencia-pasante/sugerencia-pasantia.component';  

@NgModule({
  declarations: [
    PasantiasShellComponent,
    GestionPasantiaComponent,
    ReglamentoComponent,
    SolicitudPasantiaComponent,
    SugerenciaPasantiaComponent,
    TutorPasantiaComponent,
    CoordinacionPasantiaComponent,
    AdminPasantiaComponent,
    LoginPasantiasComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    PasantiasRoutingModule
  ]
})
export class PasantiasModule {}
