import { Component, OnInit } from '@angular/core';
import {  IonGrid, IonRow, IonCol, IonHeader, IonToolbar, IonTitle, IonContent,} from '@ionic/angular/standalone';

@Component({
  selector: 'app-view-photos',
  templateUrl: './view-photos.component.html',
  styleUrls: ['./view-photos.component.scss'],
  imports: [
    IonCol,
    IonRow,
    IonGrid,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
  ],
})
export class ViewPhotosComponent implements OnInit {
  constructor() {}
  savedFrames: any[] = [];

  ngOnInit() {
  
  const saved = sessionStorage.getItem('savedFrames');

  if (saved) {
    this.savedFrames = JSON.parse(saved);
  }
  }
}
