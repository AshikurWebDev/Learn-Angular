import { Component } from '@angular/core';
import { CounterDisplay } from './components/counter-display/counter-display';
import {CounterControls} from './components/counter-controls/counter-controls';
import { CounterHistory } from './components/counter-history/counter-history';

@Component({
  imports: [CounterDisplay, CounterControls, CounterHistory],
  selector: 'app-root',
  styleUrls: ['./app.css',],
  templateUrl: './app.html',
})
export class App {
  count : number = 0; 
  history: string[] =[];


  //increament 
  increments() {
    if(this.count < 10){
      this.count++;
      this.addhistory('Incremented');
    }
  }

  //decreament
  decrements(){
    if(this.count > -10){
      this.count--;
      this.addhistory('Decremented');
    }
  }


  //reset
  reset(){
    this.count = 0;
    this.addhistory('Reset');
  }


   addhistory(action: string){
      this.history.unshift(action)
      if(this.history.length > 5){
        this.history.pop();
      }
    }
}