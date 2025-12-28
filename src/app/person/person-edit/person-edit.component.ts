import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Person } from '../person.model';
import { PersonService } from '../person.service';

@Component({
  selector: 'app-person-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './person-edit.component.html',
  styleUrls: ['./person-edit.component.css']
})
export class PersonEditComponent implements OnInit {
  person: Person = {
    name: '',
    age: 0,
    gender: '',
    mobilenumber: 0
  };
  isEditMode = false;
  id: string | null = null;
  errorMessage = '';

  constructor(
    private personService: PersonService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      if (idParam) {
        this.id = idParam;
        this.isEditMode = true;
        this.loadPerson(this.id);
      }
    });
  }

  loadPerson(id: string): void {
    this.personService.getById(id).subscribe({
      next: (data) => {
        this.person = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMessage = 'Could not load person.';
        console.error(err);
        this.cdr.detectChanges();
      }
    });
  }

  onSubmit(): void {
    if (this.isEditMode && this.id) {
      this.personService.update(this.id, this.person).subscribe({
        next: () => this.router.navigate(['/people']),
        error: (err) => {
          this.errorMessage = 'Update failed.';
          console.error(err);
        }
      });
    } else {
      this.personService.create(this.person).subscribe({
        next: () => this.router.navigate(['/people']),
        error: (err) => {
          this.errorMessage = 'Creation failed.';
          console.error(err);
        }
      });
    }
  }
}
