import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p class="text-gray-600">Welcome to your dashboard</p>
      </div>
      
      <!-- Dashboard content -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        @for (card of dashboardCards; track card.id) {
          <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-gray-600">{{ card.title }}</p>
                <p class="text-2xl font-bold text-gray-900">{{ card.value }}</p>
              </div>
              <div class="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <i [class]="'bx ' + card.icon + ' text-blue-600 text-xl'"></i>
              </div>
            </div>
            <div class="mt-4 flex items-center">
              <span [class]="card.trend === 'up' ? 'text-green-600' : 'text-red-600'" class="text-sm font-medium">
                {{ card.change }}
              </span>
              <span class="text-gray-500 text-sm ml-2">vs last month</span>
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class DashboardComponent {
  dashboardCards = [
    { id: 1, title: 'Total Users', value: '2,456', change: '+12%', trend: 'up', icon: 'bx-user' },
    { id: 2, title: 'Revenue', value: '$45,231', change: '+8%', trend: 'up', icon: 'bx-dollar' },
    { id: 3, title: 'Orders', value: '1,234', change: '-3%', trend: 'down', icon: 'bx-shopping-bag' },
    { id: 4, title: 'Growth', value: '23%', change: '+5%', trend: 'up', icon: 'bx-trending-up' }
  ];
}