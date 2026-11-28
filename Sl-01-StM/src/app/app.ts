import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentService } from './services/student';
import { Student } from './Models/Student';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  imports: [FormsModule, CommonModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // //contructio Injection part ,
  // students: any[] = [];
  // constructor(private studentService: StudentService){
  //   this.students = studentService.getStudents();
  // }

  //dependecny Injection
  studentService = inject(StudentService);

  //new Student
  newStudent = {
    name: '',
    email: '',
    class: 'VII',
    age: 13,
    status: 'Active' as Student['status'],
  };

  addStudent() {
    this.studentService.addStudent(this.newStudent);
    this.newStudent = {
      name: '',
      email: '',
      class: 'VII',
      age: 13,
      status: 'Active',
    };
  }
}
