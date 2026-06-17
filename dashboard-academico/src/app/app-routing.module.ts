import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AccessDetailComponent } from './pages/access-detail/access-detail.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'acceso/:slug', component: AccessDetailComponent },
  { path: 'pasantias', loadChildren: () => import('./features/pasantias/pasantias.module').then(m => m.PasantiasModule) },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
