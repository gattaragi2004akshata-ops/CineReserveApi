import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Seat } from '../../models/seat';

@Component({
  selector: 'app-seat-grid',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './seat-grid.html',
  styleUrls: ['./seat-grid.css']
})
export class SeatGridComponent {

  @Output() selectedSeatsChange = new EventEmitter<Seat[]>();

  rows = ['A','B','C','D','E','F','G','H'];
  cols = Array.from({ length: 10 }, (_, i) => i + 1);

  seats: Seat[] = [];
  selectedSeats: Seat[] = [];

  constructor() {
    this.generateSeats();
  }

  generateSeats() {
    this.rows.forEach(row => {
      this.cols.forEach(num => {
        this.seats.push({
          row,
          number: num,
          status: Math.random() < 0.2 ? 'sold' : 'available'
        });
      });
    });
  }

  getSeat(row: string, col: number) {
    return this.seats.find(s => s.row === row && s.number === col)!;
  }

  toggleSeat(seat: Seat) {
    if (seat.status === 'sold') return;

    if (seat.status === 'available') {
      seat.status = 'selected';
      this.selectedSeats.push(seat);
    } else {
      seat.status = 'available';
      this.selectedSeats = this.selectedSeats.filter(
        s => !(s.row === seat.row && s.number === seat.number)
      );
    }

    this.selectedSeatsChange.emit(this.selectedSeats);
  }

  getClass(seat: Seat) {
    return seat.status;
  }
}