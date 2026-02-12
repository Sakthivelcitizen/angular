import { Component, signal } from '@angular/core';
import { Room1 } from "./room1/room1";

@Component({
  selector: 'app-root',
  imports: [Room1],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('hotel_app');
}
