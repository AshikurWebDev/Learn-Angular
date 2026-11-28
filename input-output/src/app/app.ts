import { Component, signal } from '@angular/core';
import { ChildComponent } from './Components/child-component/child-component';
import { ObjectChild } from './Components/object-child/object-child';

@Component({
  imports: [ChildComponent, ObjectChild],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('input-output');
  myName: string = "Ashikur Rahman"; 

  studentsInfo = [{
    id: 1,
    name: 'Ashik', 
    age: 22, 
    course : 'Angular'
  }, 
  {
    id: 2,
    name: 'Abdur Rahman',
    age: 24, 
    course : 'C#'
  }, 
  {
    id: 3,
    name: 'Kalam Miah',
    age: 30, 
    course: 'React'
  }
]

receiveMessage  = ''; 

receiveMSG(message: string){
  this.receiveMessage = message; 
}


}
