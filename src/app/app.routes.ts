import { Routes } from '@angular/router';
import { PersonListComponent } from './person/person-list/person-list.component';
import { PersonEditComponent } from './person/person-edit/person-edit.component';

export const routes: Routes = [
  { path: '', redirectTo: 'people', pathMatch: 'full' },
  { path: 'people', component: PersonListComponent },
  { path: 'people/add', component: PersonEditComponent },
  { path: 'people/edit/:id', component: PersonEditComponent }
];
