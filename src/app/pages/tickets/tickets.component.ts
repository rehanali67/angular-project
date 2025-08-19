import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tickets',
  imports: [RouterLink],
  template: `
    <div class="min-h-screen bg-gray-50 py-8">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-8">My Tickets</h1>
        
        @if (tickets().length === 0) {
          <div class="text-center py-16">
            <div class="text-6xl mb-4">🎫</div>
            <h2 class="text-2xl font-semibold text-gray-600 mb-4">No tickets found</h2>
            <p class="text-gray-500 mb-8">You haven't booked any tickets yet</p>
            <a routerLink="/booking" 
               class="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors">
              Book Your First Ticket
            </a>
          </div>
        } @else {
          <div class="grid gap-6">
            @for (ticket of tickets(); track ticket.id) {
              <div class="bg-white rounded-lg shadow-md overflow-hidden">
                <div class="p-6">
                  <div class="flex justify-between items-start mb-4">
                    <div>
                      <h3 class="text-xl font-semibold text-gray-900">{{ ticket.company }}</h3>
                      <p class="text-gray-600">Ticket #{{ ticket.ticketNumber }}</p>
                    </div>
                    <span [class]="getStatusClass(ticket.status)">
                      {{ ticket.status }}
                    </span>
                  </div>
                  
                  <div class="grid md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <p class="text-sm text-gray-500">From</p>
                      <p class="font-semibold">{{ ticket.from }}</p>
                    </div>
                    <div>
                      <p class="text-sm text-gray-500">To</p>
                      <p class="font-semibold">{{ ticket.to }}</p>
                    </div>
                    <div>
                      <p class="text-sm text-gray-500">Date & Time</p>
                      <p class="font-semibold">{{ ticket.date }} at {{ ticket.time }}</p>
                    </div>
                  </div>
                  
                  <div class="grid md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <p class="text-sm text-gray-500">Seat Number</p>
                      <p class="font-semibold">{{ ticket.seatNumber }}</p>
                    </div>
                    <div>
                      <p class="text-sm text-gray-500">Passengers</p>
                      <p class="font-semibold">{{ ticket.passengers }}</p>
                    </div>
                    <div>
                      <p class="text-sm text-gray-500">Total Price</p>
                      <p class="font-semibold text-blue-600">₨{{ ticket.price }}</p>
                    </div>
                  </div>
                  
                  <div class="flex space-x-3">
                    @if (ticket.status === 'Confirmed') {
                      <button class="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
                        Download Ticket
                      </button>
                      <button class="border border-red-600 text-red-600 px-4 py-2 rounded-md hover:bg-red-50 transition-colors">
                        Cancel Ticket
                      </button>
                    }
                  </div>
                </div>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `
})
export class TicketsComponent {
  tickets = signal([
    {
      id: 1,
      ticketNumber: 'BT001234',
      company: 'Express Bus Service',
      from: 'Karachi',
      to: 'Lahore',
      date: '2025-08-15',
      time: '08:00 AM',
      seatNumber: 'A12',
      passengers: 2,
      price: 3000,
      status: 'Confirmed'
    },
    {
      id: 2,
      ticketNumber: 'BT001235',
      company: 'Royal Coach',
      from: 'Islamabad',
      to: 'Multan',
      date: '2025-08-20',
      time: '10:00 PM',
      seatNumber: 'B05',
      passengers: 1,
      price: 2000,
      status: 'Pending'
    }
  ]);
  
  getStatusClass(status: string): string {
    switch (status) {
      case 'Confirmed':
        return 'bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium';
      case 'Cancelled':
        return 'bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium';
      default:
        return 'bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium';
    }
  }
}
