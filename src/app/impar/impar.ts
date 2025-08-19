import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-impar',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './impar.html',
  styleUrl: './impar.css'
})


export class Impar {

number1: number | null = null;
resultado: number | null = null;

calcularImparOuPar(){
  let n1 = Number(this.number1) || 0;
  if (n1 % 2 === 1){
    alert("O número é impar")
  } else {
    alert("O número é par")
  }

  }
}
