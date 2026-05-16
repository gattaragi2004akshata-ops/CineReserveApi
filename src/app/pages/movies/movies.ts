import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movies.html',
  styleUrls: ['./movies.css']
})
export class MoviesComponent {

  constructor(private router: Router) {}

  movies = [
    { id: 1, title: 'Leo', genre: 'Action', rating: 8.2 },
    { id: 2, title: 'Jawan', genre: 'Action', rating: 8.5 },
    { id: 3, title: 'Interstellar', genre: 'Sci-Fi', rating: 9.0 }
    
  ];

  openMovie(movieId: number) {
    this.router.navigate(['/booking', movieId]);
  }
}