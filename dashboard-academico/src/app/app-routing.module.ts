import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AccessDetailComponent } from './pages/access-detail/access-detail.component';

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

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'acceso/:slug', component: AccessDetailComponent },
  { path: 'login-pasantias', component: LoginPasantiasComponent },
  {
    path: 'pasantias',
    component: PasantiasShellComponent,
    children: [
      { path: '', redirectTo: 'gestionar', pathMatch: 'full' },
      { path: 'gestionar', component: GestionPasantiaComponent },
      { path: 'reglamento', component: ReglamentoComponent },
      { path: 'solicitud', component: SolicitudPasantiaComponent },
      { path: 'sugerencia', component: SugerenciaPasantiaComponent },
      { path: 'informe', component: InformePasanteComponent },
      { path: 'tutor', component: TutorPasantiaComponent },
      { path: 'coordinacion', component: CoordinacionPasantiaComponent },
      { path: 'admin', component: AdminPasantiaComponent }
    ]
  },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
