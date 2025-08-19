import { Component,output } from '@angular/core';

@Component({
  selector: 'app-output',
  imports: [],
  templateUrl: './output.html',
  styleUrl: './output.css'
})
export class Output {
  deleteItem = output<number>();


  onDelete() {
    this.deleteItem.emit(69);
  }
}
