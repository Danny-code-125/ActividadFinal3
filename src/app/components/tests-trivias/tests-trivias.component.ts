import { Component } from '@angular/core';

@Component({
  selector: 'app-tests-trivias',
  templateUrl: './tests-trivias.component.html',
  styleUrls: ['./tests-trivias.component.css']
})
export class TestsTriviasComponent {
  tests = [
    { id: 1, title: '¿Cuál es tu respiración más afín?' },
    { id: 2, title: '¿Qué personaje eres?' },
    { id: 3, title: '¿Qué Pilar te representa?' },
    { id: 4, title: '¿Qué tipo de demonio serías?' },
    { id: 5, title: '¿Qué tipo de espada tendrías?' }
  ];

  // Método para formatear el número con dos dígitos
  formatNumber(num: number): string {
    return num.toString().padStart(2, '0');
  }
}