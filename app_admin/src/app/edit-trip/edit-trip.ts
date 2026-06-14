import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {
  editForm!: FormGroup;
  submitted = false;
  tripCode = '';

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private tripData: TripData
  ) {}

  ngOnInit(): void {
    this.editForm = this.formBuilder.group({
      _id: [],
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });

    this.tripCode = this.route.snapshot.queryParamMap.get('code') ?? '';

    if (!this.tripCode) {
      console.error('No trip code was provided.');
      this.router.navigate(['']);
      return;
    }

    this.tripData.getTrip(this.tripCode).subscribe({
      next: (trip: Trip) => {
        this.editForm.patchValue({
          ...trip,
          start: trip.start ? trip.start.substring(0, 10) : ''
        });
      },
      error: (error: unknown) => {
        console.error('Unable to retrieve trip:', error);
      }
    });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.editForm.invalid) {
      return;
    }

    this.tripData.updateTrip(this.editForm.value).subscribe({
      next: () => {
        this.router.navigate(['']);
      },
      error: (error: unknown) => {
        console.error('Unable to update trip:', error);
      }
    });
  }

  get f() {
    return this.editForm.controls;
  }
}