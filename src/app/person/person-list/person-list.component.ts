import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common'; // Important for *ngFor in standalone
import { RouterLink } from '@angular/router';
import { Person } from '../person.model';
import { PersonService } from '../person.service';

@Component({
  selector: 'app-person-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './person-list.component.html',
  styleUrls: ['./person-list.component.css']
})
export class PersonListComponent implements OnInit {
  people: Person[] = [];

  constructor(private personService: PersonService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.loadPeople();
  }

  loadPeople(): void {
    this.personService.getAll().subscribe({
      next: (data) => {
        console.log('Person API Response:', data);
        this.people = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading people', err);
        this.people = [];
      }
    });
  }

  deletePerson(id: string | undefined): void {
    if (id === undefined) return;
    if (confirm('Are you sure you want to delete this person?')) {
      this.personService.delete(id).subscribe(() => {
        this.loadPeople(); // Refresh list
      });
    }
  }
}
