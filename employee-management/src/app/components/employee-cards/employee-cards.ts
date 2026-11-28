import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Employee } from '../../models/employee';


@Component({
  imports: [],
  selector: 'app-employee-cards',
  styleUrl: './employee-cards.css',
  templateUrl: './employee-cards.html',
})
export class EmployeeCards {

  @Input() employee!: Employee;
  @Output() editEmployee = new EventEmitter<Employee>();
  @Output() deleteEmployee = new EventEmitter<number>();
  
}
