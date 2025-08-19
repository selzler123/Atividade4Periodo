import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reajuste',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './reajuste.html',
  styleUrls: ['./reajuste.css']
})
export class Reajuste {
  number1: number | null = null;
  number2: number | null = null;
  resultado: number | null = null;

  calcularReajuste(){
    let n1 = Number(this.number1) || 0;
    let n2 = Number(this.number2) || 0;
    this.resultado = n1 + (n1 * (n2 / 100));
  }
}
