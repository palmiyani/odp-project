import { NgModule }      from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule }      from './app-routing.module';
import { AppComponent }          from './app.component';
import { PatientsComponent }     from './patients/patients.component';
import { AppointmentsComponent } from './appointments/appointments.component';
import { ConsultationsComponent } from './consultations/consultations.component';

@NgModule({
  declarations: [
    AppComponent,
    PatientsComponent,
    AppointmentsComponent,
    ConsultationsComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
