import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, IonImg,IonButton } from '@ionic/angular/standalone';
import { Camera, CameraDirection } from '@capacitor/camera';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent,
    IonGrid,
    IonRow,
    IonCol,
    IonImg,
    IonButton
    ],
})
export class HomePage {
  ngOnInit() {
  }

  async selectFrame(){
    console.log("This works!")

  }
}
