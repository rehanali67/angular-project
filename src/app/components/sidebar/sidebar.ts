import { Component, Input, Output, EventEmitter, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './sidebar.html',
})
export class SidebarComponent {
  @Input() isCollapsed = false;
  @Input() isMobile = false;
  @Input() isOpen = false;
  @Output() itemSelected = new EventEmitter<string>();
  @Output() sidebarToggled = new EventEmitter<void>(); // New output for mobile close

  // Inject AuthService to get current user data
  private authService = inject(AuthService);
  
  // Get current user observable
  currentUser$ = this.authService.currUser$;

  activeItem = signal('dashboard');
  isProfileMenuOpen = signal(false);

  menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard', icon: 'bx-home-alt', badge: null
    },
    { id: 'booking', label: 'Booking', icon: 'bx-bar-chart-alt-2', badge: null },
    { id: 'users', label: 'Users', icon: 'bx-user', badge: '12' },
    { id: 'products', label: 'Products', icon: 'bx-package', badge: null },
    { id: 'orders', label: 'Orders', icon: 'bx-shopping-bag', badge: '5' },
    { id: 'messages', label: 'Messages', icon: 'bx-message-dots', badge: '3' },
    { id: 'calendar', label: 'Calendar', icon: 'bx-calendar', badge: null },
    { id: 'tasks', label: 'Tasks', icon: 'bx-task', badge: null }
  ];

  profileMenuItems = [
    { id: 'profile', label: 'My Profile', icon: 'bx-user' },
    { id: 'settings', label: 'Settings', icon: 'bx-cog' },
    { id: 'billing', label: 'Billing', icon: 'bx-credit-card' },
    { id: 'help', label: 'Help Center', icon: 'bx-help-circle' },
    { id: 'logout', label: 'Sign Out', icon: 'bx-log-out' }
  ];

  selectItem(itemId: string) {
    this.activeItem.set(itemId);
    this.itemSelected.emit(itemId);
  }

  // New method to handle sidebar toggle (for mobile close button)
  toggleSidebar() {
    this.sidebarToggled.emit();
  }

  toggleProfileMenu() {
    this.isProfileMenuOpen.set(!this.isProfileMenuOpen());
  }

  selectProfileOption(optionId: string) {
    console.log('Selected:', optionId);
    this.isProfileMenuOpen.set(false);

    switch (optionId) {
      case 'profile':
        // Handle profile navigation
        break;
      case 'settings':
        // Handle settings navigation
        break;
      case 'billing':
        // Handle billing navigation
        break;
      case 'help':
        // Handle help navigation
        break;
      case 'logout':
        // Handle logout
        this.authService.logout().subscribe({
          next: () => {
            console.log('User logged out successfully');
            // Navigate to login page or handle logout
          },
          error: (error) => {
            console.error('Logout error:', error);
          }
        });
        break;
    }
  }

  // Helper method to get user initials
  getUserInitials(displayName: string | null, email: string | null): string {
    if (displayName) {
      return displayName
        .split(' ')
        .map(name => name.charAt(0).toUpperCase())
        .join('')
        .substring(0, 2);
    }
    
    if (email) {
      return email.charAt(0).toUpperCase();
    }
    
    return 'U'; // Default fallback
  }

  // Helper method to get display name
  getDisplayName(user: any): string {
    return user?.displayName || user?.email?.split('@')[0] || 'User';
  }

  // Helper method to get user email
  getUserEmail(user: any): string {
    return user?.email || 'user@example.com';
  }
}