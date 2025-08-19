import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking',
  imports: [FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 py-8">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-white rounded-lg shadow-md p-8">
          <h1 class="text-3xl font-bold text-gray-900 mb-8">Book Your Ticket</h1>
          
          <form class="space-y-6">
            <div class="grid md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">From</label>
                <select [(ngModel)]="fromCity" name="fromCity" 
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Select departure city</option>
                  <option value="karachi">Karachi</option>
                  <option value="lahore">Lahore</option>
                  <option value="islamabad">Islamabad</option>
                  <option value="multan">Multan</option>
                </select>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">To</label>
                <select [(ngModel)]="toCity" name="toCity" 
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Select destination city</option>
                  <option value="karachi">Karachi</option>
                  <option value="lahore">Lahore</option>
                  <option value="islamabad">Islamabad</option>
                  <option value="multan">Multan</option>
                </select>
              </div>
            </div>
            
            <div class="grid md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Departure Date</label>
                <input type="date" [(ngModel)]="departureDate" name="departureDate"
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Passengers</label>
                <select [(ngModel)]="passengers" name="passengers" 
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="1">1 Passenger</option>
                  <option value="2">2 Passengers</option>
                  <option value="3">3 Passengers</option>
                  <option value="4">4 Passengers</option>
                </select>
              </div>
            </div>
            
            <button type="button" (click)="searchBuses()" 
                    class="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors font-semibold">
              Search Buses
            </button>
          </form>
          
          @if (showResults()) {
            <div class="mt-8">
              <h2 class="text-2xl font-bold text-gray-900 mb-6">Available Buses</h2>
              <div class="space-y-4">
                @for (bus of availableBuses(); track bus.id) {
                  <div class="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div class="flex justify-between items-center">
                      <div>
                        <h3 class="text-lg font-semibold">{{ bus.company }}</h3>
                        <p class="text-gray-600">{{ bus.departure }} - {{ bus.arrival }}</p>
                        <p class="text-sm text-gray-500">{{ bus.duration }}</p>
                      </div>
                      <div class="text-right">
                        <p class="text-2xl font-bold text-blue-600">₨{{ bus.price }}</p>
                        <button (click)="bookTicket(bus)" 
                                class="mt-2 bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors">
                          Book Now
                        </button>
                        
                      </div>
                    </div>
                  </div>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class BookingComponent {
  fromCity = signal('');
  toCity = signal('');
  departureDate = signal('');
  passengers = signal('1');
  showResults = signal(false);
  
  availableBuses = signal([
    { id: 1, company: 'Express Bus Service', departure: '08:00 AM', arrival: '02:00 PM', duration: '6 hours', price: 1500 },
    { id: 2, company: 'Comfort Travel', departure: '02:00 PM', arrival: '08:00 PM', duration: '6 hours', price: 1800 },
    { id: 3, company: 'Royal Coach', departure: '10:00 PM', arrival: '04:00 AM', duration: '6 hours', price: 2000 }
  ]);
  
  searchBuses() {
    if (this.fromCity() && this.toCity() && this.departureDate()) {
      this.showResults.set(true);
    }
  }
  
  bookTicket(bus: any) {
    alert(`Booking confirmed for ${bus.company} - ₨${bus.price}`);
  }
}
