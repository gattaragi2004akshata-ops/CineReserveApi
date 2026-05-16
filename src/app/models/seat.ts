export interface Seat {
  row: string;
  number: number;
  status: 'available' | 'selected' | 'sold';
}