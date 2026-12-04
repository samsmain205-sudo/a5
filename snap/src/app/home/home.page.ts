import { Component, ViewChild, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonModal, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, IonImg,IonButton, IonInput, IonButtons, IonItem} from '@ionic/angular/standalone';
import { Camera, CameraDirection } from '@capacitor/camera';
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
    IonInput,
    IonItem,
    FormsModule,
    
    ],
})
export class HomePage implements OnInit {
  img: any;
  @ViewChild(IonModal) modal!: IonModal;
  name!: string;
   cancel() {
    this.modal.dismiss(null, 'cancel');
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
    let path = await Camera.takePhoto({
      quality: 90,      
    });
    this.img = path.webPath;
  }

  
  frame = "assets/Photostrip-butterfly.png";
  
  async selectFrame (url : string){
  this.frame = url;
  await Preferences.set({ key: 'selected_frame_url', value: url });
   }
  }
  