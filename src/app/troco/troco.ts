import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-troco',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './troco.html',
  styleUrls: ['./troco.css'] 
})
export class Troco {
  numero1: number | null = null;
  numero2: number | null = null;
  resultado: number | null = null;

  calcularTroco() {
    const n1 = Number(this.numero1) || 0;
    const n2 = Number(this.numero2) || 0;
    this.resultado = n1 - n2;
  }
}


