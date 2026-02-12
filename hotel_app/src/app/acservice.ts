import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Acservice {
  private temperature: number = 24;
  turnOn(){
    return 'AC is ON❤️'
  }
  turnOff(){
    return 'AC is 😒'
  }
  increaseTemp(): number {
    if (this.temperature < 30) {
      this.temperature++;
    }
    return this.temperature;
  }

  decreaseTemp(): number {
    if (this.temperature > 16) {
      this.temperature--;
    }
    return this.temperature;
  }

  getTemp(): number {
    return this.temperature;
  }
}


