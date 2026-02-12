import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-structural-directctives',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './structural-directctives.html',
  styleUrls: ['./structural-directctives.css'],
})
export class StructuralDirectctives {
  isLoggedIn: boolean = false;
  role: string = '';
  course: string[] = ['angular', 'react', 'java script', 'node'];

  login() {
    this.isLoggedIn = true;
  }

  logout() {
    this.isLoggedIn = false;
  }
  
setRole(newRole: string) {
    this.role = newRole;
  }
}



