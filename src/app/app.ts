import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/layout/components/header';
import { Sidebar } from './core/layout/components/sidebar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('minera-los-andes');

  onMenuToggled(isOpen: boolean) {
    console.log('Menu toggled:', isOpen);
    // Handle menu toggle logic here - could be used to show/hide sidebar on mobile
  }
}
