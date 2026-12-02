import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/angular/standalone';

//icons for navbar
import { addIcons } from 'ionicons';
import {homeOutline, albumsOutline} from 'ionicons/icons';
@Component({
  selector: 'app-bottom-navbar',
  templateUrl: './bottom-navbar.component.html',
  styleUrls: ['./bottom-navbar.component.scss'],
  imports: [
    IonTabs,
    IonTabBar,
    IonTabButton,
    IonIcon,
    IonLabel,
    RouterLink
  ],
})
export class BottomNavbarComponent {
  constructor() {
    addIcons({homeOutline, albumsOutline});
  }

   
}
