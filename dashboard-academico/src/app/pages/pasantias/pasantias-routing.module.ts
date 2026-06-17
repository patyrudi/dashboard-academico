import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PasantiasShellComponent } from './pasantias-shell/pasantias-shell.component';
import { GestionPasantiaComponent } from './gestion-pasantia/gestion-pasantia.component';
import { ReglamentoComponent } from './reglamento/reglamento.component';
import { SolicitudPasantiaComponent } from './solicitud-pasantia/solicitud-pasantia.component';
import { TutorPasantiaComponent } from './tutor-pasantia/tutor-pasantia.component';
import { CoordinacionPasantiaComponent } from './coordinacion-pasantia/coordinacion-pasantia.component';
import { AdminPasantiaComponent } from './admin-pasantia/admin-pasantia.component';
import { LoginPasantiasComponent } from './login/login.component';
import { SugerenciaPasantiaComponent } from './sugerencia-pasante/sugerencia-pasantia.component';

const routes: Routes = [
  { path: 'login', component: LoginPasantiasComponent },
  {
    path: '',
    component: PasantiasShellComponent,
    children: [
      { path: '', redirectTo: 'gestionar', pathMatch: 'full' },
      { path: 'gestionar', component: GestionPasantiaComponent },
      { path: 'reglamento', component: ReglamentoComponent },
      { path: 'solicitud', component: SolicitudPasantiaComponent },
      { path: 'sugerencia', component: SugerenciaPasantiaComponent },
      { path: 'tutor', component: TutorPasantiaComponent },
      { path: 'coordinacion', component: CoordinacionPasantiaComponent },
      { path: 'admin', component: AdminPasantiaComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PasantiasRoutingModule {}
