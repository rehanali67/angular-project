// Updated Layout Component (layout.component.ts)
import { Component, signal, HostListener, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../components/sidebar/sidebar';
import { NavbarComponent } from '../components/navbar/navbar';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, NavbarComponent],
  template: `
    <div class="h-screen overflow-hidden">
      <!-- Sidebar -->
      <app-sidebar 
        [isCollapsed]="isCollapsed()"
        [isMobile]="isMobile()"
        [isOpen]="isOpen()"
        (itemSelected)="onItemSelected($event)"
        (sidebarToggled)="toggleSidebar()"
      ></app-sidebar>

      <!-- Mobile Overlay - Fixed backdrop -->
      @if (isMobile() && isOpen()) {
        <div 
          class="fixed inset-0  z-40 lg:hidden " 
          (click)="toggleSidebar()"
          aria-hidden="true"
        ></div>
      }

      <!-- Main Content Area -->
      <div 
        class="flex flex-col h-screen transition-all duration-300 ease-in-out"
        [class.lg:ml-64]="!isCollapsed() && !isMobile()"
        [class.lg:ml-16]="isCollapsed() && !isMobile()"
        [class.ml-0]="isMobile()"
      >
        <!-- Navbar -->
        <app-navbar 
          [currentPageTitle]="currentPageTitle()"
          [isMobile]="isMobile()"
          [isCollapsed]="isCollapsed()"
          (toggleSidebar)="toggleSidebar()"
        ></app-navbar>

        <!-- Page Content -->
        <main class="flex-1 overflow-auto bg-gray-50 overscroll-contain">
          <div class="p-4 sm:p-6 max-w-full">
            <router-outlet></router-outlet>
          </div>
        </main>
      </div>
    </div>
  `
})
export class LayoutComponent implements OnInit {
  isCollapsed = signal(false);
  isMobile = signal(false);
  isOpen = signal(false);
  currentPageTitle = signal('Dashboard');
  
  authService = inject(AuthService);

  toggleSidebar() {
    if (this.isMobile()) {
      this.isOpen.set(!this.isOpen());
    } else {
      this.isCollapsed.set(!this.isCollapsed());
    }
  }

  onItemSelected(itemId: string) {
    // Update page title based on selected item
    const titles: Record<string, string> = {
      'dashboard': 'Dashboard',
      'booking': 'Booking',
      'analytics': 'Analytics', 
      'users': 'Users',
      'products': 'Products',
      'orders': 'Orders',
      'messages': 'Messages',
      'calendar': 'Calendar',
      'tasks': 'Tasks'
    };
    
    this.currentPageTitle.set(titles[itemId] || 'Dashboard');
    
    // Close mobile menu when item is selected
    if (this.isMobile()) {
      this.isOpen.set(false);
    }
  }

  @HostListener('window:resize')
  onResize() {
    this.checkScreenSize();
  }

  @HostListener('window:orientationchange')
  onOrientationChange() {
    // Handle orientation changes on mobile devices
    setTimeout(() => {
      this.checkScreenSize();
    }, 100);
  }

  ngOnInit() {
    this.checkScreenSize();
  }

  private checkScreenSize() {
    const width = window.innerWidth;
    const wasMobile = this.isMobile();
    
    this.isMobile.set(width < 1024);
    
    if (this.isMobile()) {
      this.isCollapsed.set(false);
      // Don't auto-open on mobile, let user control it
      if (!wasMobile) {
        this.isOpen.set(false);
      }
    } else {
      this.isOpen.set(true);
      // Reset collapsed state based on screen size
      if (width >= 1280) {
        // On larger screens, default to expanded
        this.isCollapsed.set(false);
      }
    }
  }
}