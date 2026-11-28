import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../../Models/Student';

@Component({
  imports: [],
  selector: 'app-object-child',
  styleUrl: './object-child.css',
  templateUrl: './object-child.html',
})
export class ObjectChild {
    @Input() studentData!: Student;

    @Output() studentEven = new EventEmitter<string>(); 

    sendMessage(){
      this.studentEven.emit('Hello I am from child');
    }
}
