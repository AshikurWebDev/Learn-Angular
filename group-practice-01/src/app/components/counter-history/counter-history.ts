import { Component, Input } from '@angular/core';
import {CommonModule} from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-counter-history',
  styleUrl: './counter-history.css',
  templateUrl: './counter-history.html',
})
export class CounterHistory {
  @Input() history: string[] = []; 
}
