import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Observable } from 'rxjs';
import { Contact } from '../Models/contact.model';
import { AsyncPipe } from '@angular/common';

import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatCardModule } from '@angular/material/card';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HttpClientModule, AsyncPipe,
    MatCardModule, MatDividerModule, MatButtonModule, MatProgressBarModule,
    FormsModule, ReactiveFormsModule, MatInputModule, MatFormFieldModule,
    MatCheckboxModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Contact.web';

  http = inject(HttpClient)

  contactsForms = new FormGroup({
    name: new FormControl<string>(""),
    email: new FormControl<string | null>(null),
    phone: new FormControl<string>(""),
    favorite: new FormControl<boolean>(false),
  })
  contact$ = this.getContacts();
  onFormsubmit() {
    console.log(this.contactsForms.value)
    const addContactDetaild = {
      name: this.contactsForms.value.name,
      email: this.contactsForms.value.email,
      phone: this.contactsForms.value.phone,
      favorite: this.contactsForms.value.favorite,
    }

    this.http.post("http://localhost:7015/api/Contacts", addContactDetaild)
      .subscribe({
        next: (value) => {
          console.log(value);
          this.contact$ = this.getContacts();

          this.getContacts().subscribe(contacts => {
            const ids = contacts.map(c => c.id);
            console.log('All Contact IDs:', ids);
          });
          this.contactsForms.reset()
        }
      })
  }


  private getContacts(): Observable<Contact[]> {
    return this.http.get<Contact[]>("http://localhost:7015/api/Contacts")
  }

  OnDelete(id: string) {
    this.http.delete(`http://localhost:7015/api/Contacts/${id}`)
      .subscribe({
        next: (value) => {
          alert("contact deleted")
          this.contact$ = this.getContacts();
        }
      })
  }

}
