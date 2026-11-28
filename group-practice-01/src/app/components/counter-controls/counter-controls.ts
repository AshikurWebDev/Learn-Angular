import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-counter-controls',
  styleUrl: './counter-controls.css',
  templateUrl: './counter-controls.html',
})
export class CounterControls {
  @Input() count : number = 0 ;

  @Output() incrementEvent = new EventEmitter<void>();
  @Output() decrementEvent = new EventEmitter<void>();
  @Output() resetEvent = new EventEmitter<void>();

  increment() {
    this.incrementEvent.emit();
  }

  decrement() {
    this.decrementEvent.emit();
  }

  reset() {
    this.resetEvent.emit();
  }
}
