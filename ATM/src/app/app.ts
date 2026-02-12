import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CheckBalance } from "./check-balance/check-balance";
import { Ministatement } from './ministatement/ministatement';
import { Withdraw } from './withdraw/withdraw';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CheckBalance, Ministatement,Withdraw],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ATM');
}
