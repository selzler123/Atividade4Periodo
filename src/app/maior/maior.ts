import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-maior',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './maior.html',
  styleUrls: ['./maior.css']
})
export class Maior {

  number1: number | null = null;
  number2: number | null = null;
  resultado: number | null = null;
  mensagem: String = ''

  calcularMaior(){

    let n1 = Number(this.number1) || 0;
    let n2 = Number(this.number2) || 0;
    if (n1 > n2) {
      this.resultado = n1
      this.mensagem = "O primeiro valor é maior"
    } else {
      this.resultado = n2
      this.mensagem = "O segundo valor é maior"
    }
    
  }
}
