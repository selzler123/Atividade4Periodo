import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-codigo',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './codigo.html',
  styleUrl: './codigo.css'
})
export class Codigo {

number1: number | null = null;
resultado: number | null = null;
mensagem: string = ''

calcularCodigoProduto(){
  let n1= Number(this.number1) || 0;
  
  if (n1 == 1 ){
    this.resultado = n1;
    this.mensagem = "Parafuso"
  } else if (n1 == 2){
    this.resultado = n1;
    this.mensagem = " Porca"
  } else if (n1 == 3){
    this.resultado = n1;
    this.mensagem = " Prego"
  } else {
    this.mensagem = "Diversos"
  }


  }
}
