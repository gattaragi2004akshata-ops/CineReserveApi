// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { ActivatedRoute } from '@angular/router';
// import { SeatGridComponent } from '../../components/seat-grid/seat-grid';
// import { Seat } from '../../models/seat';

// @Component({
//   selector: 'app-booking',
//   standalone: true,
//   imports: [CommonModule, SeatGridComponent],
//   templateUrl: './booking.html'
// })
// export class Booking {
  

//   movieId: string | null = null;
//   selectedSeats: Seat[] = [];

//   constructor(private route: ActivatedRoute) {
//     this.movieId = this.route.snapshot.paramMap.get('id');
//   }

//   onSeatChange(seats: Seat[]) {
//     this.selectedSeats = seats;
//   }
//   bookingSuccess: boolean = false;
//   bookingRef: string = '';

//   getTotal() {
//     return this.selectedSeats.length * 150;
//   }
// }
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { SeatGridComponent } from '../../components/seat-grid/seat-grid';
import { Seat } from '../../models/seat';
import { BookingService } from '../../services/booking.spec';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, SeatGridComponent],
  templateUrl: './booking.html',
  styleUrls: ['./booking.css']
})
export class Booking {

  movieId: string | null = null;

  selectedSeats: Seat[] = [];

  bookingSuccess: boolean = false;
  bookingRef: string = '';

  constructor(
    private route: ActivatedRoute,
    private bookingService: BookingService
  ) {
    this.movieId = this.route.snapshot.paramMap.get('id');
  }

  // ✅ Receive seats from seat grid
  onSeatChange(seats: Seat[]) {
    this.selectedSeats = seats;
  }

  // ✅ Total price
  getTotal() {
    return this.selectedSeats.length * 150;
  }

  // ✅ BOOK NOW FUNCTION
  bookNow() {
    const seatIds = this.selectedSeats.map((s: any) => s.id);

    this.bookingService.createBooking(
      Number(this.movieId),
      seatIds
    ).subscribe({
      next: (res: any) => {
        this.bookingSuccess = true;
        this.bookingRef = res.bookingRef;
      },
      error: (err: any) => {
        console.log(err);
        alert('Booking Failed');
      }
    });
  }
}