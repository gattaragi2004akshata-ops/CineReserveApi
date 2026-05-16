import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  private apiUrl = 'https://localhost:7225/api/Booking';

  constructor(private http: HttpClient) {}

  createBooking(movieId: number, seatIds: number[]) {
    return this.http.post(this.apiUrl, {
      movieId,
      seatIds
    });
  }
}