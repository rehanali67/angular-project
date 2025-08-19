import { CommonModule } from '@angular/common';
import { Component, computed, input, signal, TemplateRef, viewChild } from '@angular/core';

@Component({
  selector: 'app-user',
  imports: [CommonModule],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User {
  isAdmin = input(false);
  adminTemplate = viewChild('admin', {read: TemplateRef});
  basicTemplate = viewChild('basic', {read: TemplateRef});
  profileTemplate = computed(() => this.isAdmin() ? this.adminTemplate() : this.basicTemplate());

  showProfile = signal(false);

  loadProfile() {
    this.showProfile.set(true);
  }

}
