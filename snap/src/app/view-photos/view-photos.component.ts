import html2canvas from 'html2canvas';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import {  IonGrid, IonRow, IonCol, IonHeader, IonToolbar, IonTitle, IonContent, IonButton} from '@ionic/angular/standalone';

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
    IonButton
  ],
})
export class ViewPhotosComponent implements OnInit {
  constructor(private changeDetector: ChangeDetectorRef) {}
  savedFrames: any[] = [];


  async savePhoto(divel: HTMLElement) {
  const canvas = await html2canvas(divel);
  const dataurl = canvas.toDataURL('image/png');

  const file = await Filesystem.writeFile({
    path: 'photostrip.png',
    data: dataurl.split(',')[1],
    directory: Directory.Cache
  });

  await Share.share({
    title: 'Save Photostrip',
    files: [file.uri]
  });
}

// Load saved frames from session storage when the component initializes
  ngOnInit() {
    this.viewframes();
  }
  ionViewWillEnter() {
    this.viewframes();
  }
  
  viewframes() {

  const saved = sessionStorage.getItem('savedFrames');

   if (saved) {
    this.savedFrames = JSON.parse(saved);
  } else {
    this.savedFrames = [];
  }
    this.changeDetector.markForCheck();

  }
}
