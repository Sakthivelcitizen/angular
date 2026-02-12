import { Component, signal } from '@angular/core';
import { Test } from "./test/test";
import { StructuralDirectctives } from './structural-directctives/structural-directctives';

@Component({
  selector: 'app-root',
  imports: [Test, StructuralDirectctives],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('directives');
}
