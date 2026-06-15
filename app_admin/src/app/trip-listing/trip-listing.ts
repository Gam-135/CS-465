import { Component, OnInit, signal } from '@angular/core';
import { Trip } from '../models/trip';
import { TripCard } from '../trip-card/trip-card';
import { TripData } from '../services/trip-data';
import { RouterLink } from '@angular/router';
import { Authentication } from '../services/authentication';

@Component({
  selector: 'app-trip-listing',
  imports: [TripCard, RouterLink],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css'
})
export class TripListing implements OnInit {
  trips = signal<Trip[]>([]);

  constructor(
  private tripData: TripData,
  public authentication: Authentication
) {}

  ngOnInit(): void {
    this.tripData.getTrips().subscribe({
      next: (value: Trip[]) => {
        this.trips.set(value);
      },
      error: (error: unknown) => {
        console.error('Unable to retrieve trips:', error);
      }
    });
  }
  
  removeTrip(tripCode: string): void {
  this.trips.update((currentTrips) =>
    currentTrips.filter((trip) => trip.code !== tripCode)
  );
}
}