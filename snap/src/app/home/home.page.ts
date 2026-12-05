import { Component, ViewChild, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonModal, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, IonImg,IonButton, IonButtons} from '@ionic/angular/standalone';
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
    
    ],
})
export class HomePage implements OnInit {
  photos: string[] = [];
  @ViewChild(IonModal) modal!: IonModal;
  name!: string;
   cancel() {
    this.photos = [];
    this.modal.dismiss(null, 'cancel')
    
    ;
  }

  confirm() {
    this.modal.dismiss(this.name, 'confirm');
  }

  ngOnInit() {
    this.initializeCamera();
  }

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
    }
  }
  
  orderedPhotos: string[] = [];

  // Made two arrays one for ordered photos and one for the selected photos. 
  selectPhoto(photo: string) {
    if (!this.orderedPhotos.includes(photo)) {
      this.orderedPhotos.push(photo);
    }
  }

  
  frame = "assets/Photostrip-butterfly.png";
  
  async selectFrame (url : string){
  this.frame = url;
  await Preferences.set({ key: 'selected_frame_url', value: url });
   }
  }
  