import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quilo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './quilo.html',
  styleUrls: ['./quilo.css'],
})
export class Quilo {
  number1: number | null = null;
  number2: number | null = null;
  resultado: number | null = null;

  calcularQuilo(){
    let n1 = Number(this.number1) || 0;
    let n2 = Number(this.number2) || 0;
    this.resultado = n1 / n2;

  }
}
