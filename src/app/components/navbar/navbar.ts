import { Component, signal, Input, Output, EventEmitter, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';
import { User } from '@angular/fire/auth';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html'
})
export class NavbarComponent implements OnInit {
  @Input() currentPageTitle = 'Dashboard';
  @Input() isMobile = false;
  @Input() isCollapsed = false;
  @Output() toggleSidebar = new EventEmitter<void>();

  isProfileMenuOpen = signal(false);
  isNotificationMenuOpen = signal(false);
  
  authService = inject(AuthService);
  user$: Observable<User | null> = this.authService.currUser$;

  notifications = [
    {
      id: 1,
      title: 'New user registered',
      message: 'A new user has joined your platform',
      time: '2 minutes ago',
      icon: 'bx-user-plus'
    },
    {
      id: 2,
      title: 'Order completed',
      message: 'Order #1234 has been completed successfully',
      time: '1 hour ago',
      icon: 'bx-check-circle'
    },
    {
      id: 3,
      title: 'System update',
      message: 'System maintenance scheduled for tonight',
      time: '3 hours ago',
      icon: 'bx-info-circle'
    }
  ];

  profileMenuItems = [
    { id: 'profile', label: 'My Profile', icon: 'bx-user' },
    { id: 'settings', label: 'Settings', icon: 'bx-cog' },
    { id: 'billing', label: 'Billing', icon: 'bx-credit-card' },
    { id: 'help', label: 'Help Center', icon: 'bx-help-circle' },
    { id: 'logout', label: 'Sign Out', icon: 'bx-log-out' }
  ];

  ngOnInit() {
    // Component initialization
  }

  onToggleSidebar() {
    this.toggleSidebar.emit();
  }

  toggleProfileMenu() {
    this.isProfileMenuOpen.set(!this.isProfileMenuOpen());
    this.isNotificationMenuOpen.set(false);
  }

  toggleNotificationMenu() {
    this.isNotificationMenuOpen.set(!this.isNotificationMenuOpen());
    this.isProfileMenuOpen.set(false);
  }

  closeAllDropdowns() {
    this.isProfileMenuOpen.set(false);
    this.isNotificationMenuOpen.set(false);
  }

  selectProfileOption(optionId: string) {
    console.log('Selected:', optionId);
    this.isProfileMenuOpen.set(false);
    
    switch(optionId) {
      case 'profile':
        // Navigate to profile
        break;
      case 'settings':
        // Navigate to settings
        break;
      case 'billing':
        // Navigate to billing
        break;
      case 'help':
        // Navigate to help
        break;
      case 'logout':
        this.authService.logout().subscribe();
        break;
    }
  }
}