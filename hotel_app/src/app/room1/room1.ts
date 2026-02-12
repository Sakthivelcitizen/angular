import { Component } from '@angular/core';
import { Acservice } from '../acservice';

@Component({
  selector: 'app-room1',
  imports: [],
  templateUrl: './room1.html',
  styleUrl: './room1.css',
})
export class Room1 {
  message='';
   temp: number = 24;
constructor(private acservice :Acservice){
}
  onAc(){
this.message= this.acservice.turnOn();
  }
  offAc(){
    this.message=this.acservice.turnOff();
  }
  
  increase() {
    this.temp = this.acservice.increaseTemp();
  }

  decrease() {
    this.temp = this.acservice.decreaseTemp();
  }
}
