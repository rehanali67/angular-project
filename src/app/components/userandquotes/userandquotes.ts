// import { Component, OnInit } from '@angular/core';
// import { DataService } from '../../services/auth';
// import { FormsModule } from '@angular/forms';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-userandquotes',
//   standalone: true,
//   imports: [FormsModule, CommonModule],
//   templateUrl: './userandquotes.html',
// })
// export class Userandquotes implements OnInit {
//   id = 1;
//   user: any;
//   quote: any;

//   constructor(private dataService: DataService) {}

//   ngOnInit(): void {
//     // this.loadData(); // Load initially for default id = 1
//   }

//   loadData(): void {
//     if (!this.id) return;

//     // this.dataService.getUserandQuote(this.id).subscribe({
//     //   next: ({ user, quote }) => {
//     //     this.user = user;
//     //     this.quote = quote;
//     //   },
//     //   error: err => {
//     //     console.error('Error fetching data', err);
//     //     this.user = null;
//     //     this.quote = null;
//     //   }
//     // });
//   }
// }
