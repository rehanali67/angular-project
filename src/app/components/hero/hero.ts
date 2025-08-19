import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  imports: [CommonModule]
})
export class Hero {
  items = [
    { title: 'Corporate Premium Elite', color: 'bg-yellow-400' },
    { title: 'Business Premium Elite', color: 'bg-green-400' },
    { title: 'Business Platinum Plus', color: 'bg-red-600' }
  ];

  activeIndex = 1;

  next() {
    this.activeIndex = (this.activeIndex + 1) % this.items.length;
  }

  prev() {
    this.activeIndex =
      (this.activeIndex - 1 + this.items.length) % this.items.length;
  }
}
