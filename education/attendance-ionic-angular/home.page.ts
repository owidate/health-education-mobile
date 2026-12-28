import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonButton, IonCheckbox, IonContent, IonHeader, IonInput, IonItem, IonList, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, IonButton, IonCheckbox, IonContent, IonHeader, IonInput, IonItem, IonList, IonTitle, IonToolbar],
  template: `
    <ion-header><ion-toolbar><ion-title>Attendance</ion-title></ion-toolbar></ion-header>
    <ion-content>
      <ion-item><ion-input placeholder="Student name" [(ngModel)]="name"></ion-input></ion-item>
      <ion-button expand="block" (click)="add()">Add</ion-button>
      <ion-list>
        @for (s of students; track $index) {
          <ion-item><ion-checkbox [(ngModel)]="s.present" (ionChange)="save()">{{ s.name }}</ion-checkbox></ion-item>
        }
      </ion-list>
    </ion-content>`,
})
export class HomePage {
  name = '';
  students: { name: string; present: boolean }[] = JSON.parse(localStorage.getItem('students') ?? '[]');

  add() {
    if (!this.name.trim()) return;
    this.students.push({ name: this.name.trim(), present: false });
    this.name = '';
    this.save();
  }

  save() {
    localStorage.setItem('students', JSON.stringify(this.students));
  }
}
