import { Component, signal, output, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-header',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Header {
  // State signals
  menuOpen = signal<boolean>(false);
  notificationActive = signal<boolean>(true); // Red dot visible
  userMenuOpen = signal<boolean>(false);

  // Output events
  menuToggled = output<boolean>();

  // Methods
  toggleMenu() {
    const newState = !this.menuOpen();
    this.menuOpen.set(newState);
    this.menuToggled.emit(newState);
  }

  toggleUserMenu() {
    this.userMenuOpen.set(!this.userMenuOpen());
  }

  markNotificationsRead() {
    this.notificationActive.set(false);
  }
}
