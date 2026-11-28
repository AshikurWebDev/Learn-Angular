import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeCards } from './components/employee-cards/employee-cards';

@Component({
  imports: [RouterOutlet, EmployeeCards],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('employee-management');
}
