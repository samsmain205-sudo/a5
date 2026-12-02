import { Component } from '@angular/core';
import { IonApp } from '@ionic/angular/standalone';
import { BottomNavbarComponent } from './bottom-navbar/bottom-navbar.component';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, BottomNavbarComponent],
})
export class AppComponent {
  constructor() {}
}