import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PatientsComponent }     from './patients/patients.component';
import { AppointmentsComponent } from './appointments/appointments.component';
import { ConsultationsComponent } from './consultations/consultations.component';

const routes: Routes = [
  { path: '',             redirectTo: 'patients', pathMatch: 'full' },
  { path: 'patients',     component: PatientsComponent },
  { path: 'appointments', component: AppointmentsComponent },
  { path: 'consultations',component: ConsultationsComponent },
  { path: '**',           redirectTo: 'patients' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
