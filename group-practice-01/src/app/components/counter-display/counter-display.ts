import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-counter-display',
  standalone: true,
  styleUrl: './counter-display.css',
  templateUrl: './counter-display.html',
})
export class CounterDisplay {

  @Input() count: number = 0;

  get message(): string{  //public string message()
    if(this.count > 0 ){
      return 'Positive Number';
    }
    if(this.count <0){
      return 'Negative Number';
    }
    return 'Zero';
  }
}
