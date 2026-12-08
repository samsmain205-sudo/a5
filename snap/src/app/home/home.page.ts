import { ChangeDetectorRef, Component, ViewChild, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonModal, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, IonImg,IonButton, IonButtons, IonToast} from '@ionic/angular/standalone';
import { Camera } from '@capacitor/camera';
import { Preferences } from '@capacitor/preferences';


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
    IonButton,
    IonModal,
    IonButtons,
    FormsModule,
    IonToast
    ],
})
export class HomePage implements OnInit {

  constructor(private changeDetector: ChangeDetectorRef) {}
  isToastOpen = false;

  photos: string[] = [];
  @ViewChild(IonModal) modal!: IonModal;

  //Restart if user cancels
   async cancel() {
    this.photos = [];
    this.orderedPhotos = [];
    await this.modal.dismiss(null, 'cancel');
  }

  ngOnInit() {
    this.initializeCamera();
  }
  
  // Ask for camera permisssion
  async initializeCamera() {
    await Camera.requestPermissions({
      permissions:
       ['camera'],
    });

  }

  async takePhoto() {
    if (this.photos.length >= 3) {
      return; // Limit to 3 photos
    }

    let path = await Camera.takePhoto({
      quality: 90,      
    });
    if (path.webPath) {
      this.photos.push(path.webPath);
      this.changeDetector.markForCheck();
    }
  }
  
  orderedPhotos: string[] = [];

  // Made two arrays one for ordered photos and one for photos. 
  selectPhoto(photo: string) {
    if (!this.orderedPhotos.includes(photo)) {
      this.orderedPhotos.push(photo);
    }
  }

  // Reset the ordered photos array if users changed mind 
  resetOrder() {
  this.orderedPhotos = [];
  }

  restartPhotos(){
    this.photos = [];
    this.orderedPhotos = [];
  }
  
  frame = "assets/Photostrip-butterfly.png";
  // Save selected photo frame
  async selectFrame (url : string){
  this.frame = url;
  await Preferences.set({ key: 'selected_frame_url', value: url });
  this.modal.present();
   }

  savedFrames: any[] = [];
  async savePhotos(){
    if (this.orderedPhotos.length === 3) {
    const saved = sessionStorage.getItem('savedFrames');

    if (saved) {
      this.savedFrames = JSON.parse(saved);
    } else {
      this.savedFrames = [];
    }

    this.savedFrames.push({
      frame: this.frame,
      photos: [...this.orderedPhotos]
    });

    sessionStorage.setItem(
      'savedFrames',
      JSON.stringify(this.savedFrames)
    );


    await this.cancel();
    this.isToastOpen = true;
    this.changeDetector.markForCheck();
    } else {
    console.log('Please select exactly 3 photos.');
  }
}}