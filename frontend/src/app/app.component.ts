import { Component } from '@angular/core';
import { Router }    from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'OPD Mini Module';

  navItems = [
    { path: '/patients',      label: 'Patients',      icon: '🧑‍⚕️' },
    { path: '/appointments',  label: 'Appointments',  icon: '📅' },
    { path: '/consultations', label: 'Consultations', icon: '🩺' }
  ];

  constructor(public router: Router) {}

  isActive(path: string): boolean {
    return this.router.url.startsWith(path);
  }
}
