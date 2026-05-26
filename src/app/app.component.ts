import { Component } from '@angular/core';
import { IonApp } from '@ionic/angular/standalone';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IonApp],
  template: `<ion-app></ion-app>`,
})
export class AppComponent {
  constructor() {}
}