import { computed, Service, signal } from '@angular/core';
import { Student } from '../Models/Student';

@Service()
export class StudentService {
  private _students = signal<Student[]>([
    {
      id: 1,
      name: 'Rahim Ahmed',
      email: 'rahim@gmail.com',
      class: 'VII',
      age: 13,
      status: 'Active',
    },
    {
      id: 2,
      name: 'Karim Hasan',
      email: 'karim@gmail.com',
      class: 'VIII',
      age: 14,
      status: 'Active',
    },
    {
      id: 3,
      name: 'Nusrat Jahan',
      email: 'nusrat@gmail.com',
      class: 'VII',
      age: 13,
      status: 'Inactive',
    },
  ]);

  //public read-only student data
  readonly students = this._students.asReadonly();

  // //old way
  // getStudents(): Student[] {
  //   return this.students;
  // }

  //Automatically Calculating active students
  readonly activeStudents = computed(() =>
    this._students().filter((student) => student.status === 'Active'),
  ).length;

  //inactive student
  readonly inactiveStudent = computed(() =>
    this.students().filter((student) => student.status === 'Inactive'),
  ).length;

  //Automatically calculate the the total students
  readonly totalStudent = computed(() => this.students().length);

  // // old way getting total student
  // getTotalStudent() : number{
  //   return this.students.length;
  // }

  // // old way get Active Student
  // getActiveStudents():number {
  //   return this.students.filter(student=> student.status === 'Active').length;
  // }

  // // old way to get InActive Student
  // getInActiveStudents():number {
  //   return this.students.filter(student=> student.status === 'Inactive').length;
  //}

  //create student
  addStudent(student: Omit<Student, 'id'>): void {
    this._students.update((currentStudent) => {
      const newStudent: Student = {
        id: Math.max(0, ...currentStudent.map((s) => s.id)) + 1,
        ...student,
      };
      return [...currentStudent, newStudent];
    });
  }
}
