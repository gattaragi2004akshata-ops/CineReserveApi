import { Routes } from '@angular/router';
import { MoviesComponent } from './pages/movies/movies';
import { Booking } from './pages/booking/booking';

export const routes: Routes = [
  { path: '', component: MoviesComponent },
  { path: 'booking/:id', component: Booking }
];