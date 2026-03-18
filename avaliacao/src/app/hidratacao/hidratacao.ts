import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hidratacao',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './hidratacao.html',
  styleUrls: ['./hidratacao.css'],
})
export class Hidratacao {
  peso: number = 0;
  atividade: number = 0;
  resultado: number = 0;
  garrafas500ml: number = 0;
  resultadoLegal: string = '';

  calcularHidratacao() {
    const atividade = Number(this.atividade);

    if (atividade === 0) {
      this.resultadoLegal = 'Selecione um nível de atividade física';
      this.resultado = 0;
      this.garrafas500ml = 0;
      return;
    }

    const base = this.peso / 35;
    let multiplier = 1;
    if (atividade === 1) {
      multiplier = 1;
    } else if (atividade === 2) {
      multiplier = 1.2;
    } else if (atividade === 3) {
      multiplier = 1.5;
    }

    this.resultado = Math.round((base * multiplier) * 10) / 10;
    this.garrafas500ml = Math.ceil(this.resultado / 0.5);
    this.resultadoLegal = '';
  }
  }