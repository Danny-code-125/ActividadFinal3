import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

interface Novedad {
  id: number;
  texto: string;
  fecha: Date;
}

@Component({
  selector: 'app-cazadores',
  templateUrl: './cazadores.component.html',
  styleUrls: ['./cazadores.component.css']
})
export class CazadoresComponent implements OnInit {
  
  searchText: string = '';
  novedadesFiltradas: Novedad[] = [];
  
  novedades: Novedad[] = [
    {
      id: 1,
      texto: 'La película Demon Slayer: Kimetsu no Yaiba – Infinity Castle, uno de los mayores éxitos de anime reciente, llegará a plataformas de streaming en 2026, aunque no ha sido confirmada una fecha exacta.',
      fecha: new Date('2025-01-20')
    },
    {
      id: 2,
      texto: 'La película Demon Slayer: Kimetsu no Yaiba – Infinity Castle, uno de los mayores éxitos de anime reciente, llegará a plataformas de streaming en 2026, aunque no ha sido confirmada una fecha exacta.',
      fecha: new Date('2025-01-19')
    },
    {
      id: 3,
      texto: 'La película Demon Slayer: Kimetsu no Yaiba – Infinity Castle, uno de los mayores éxitos de anime reciente, llegará a plataformas de streaming en 2026, aunque no ha sido confirmada una fecha exacta.',
      fecha: new Date('2025-01-18')
    },
    {
      id: 4,
      texto: 'La película Demon Slayer: Kimetsu no Yaiba – Infinity Castle, uno de los mayores éxitos de anime reciente, llegará a plataformas de streaming en 2026, aunque no ha sido confirmada una fecha exacta.',
      fecha: new Date('2025-01-17')
    },
    {
      id: 5,
      texto: 'La película Demon Slayer: Kimetsu no Yaiba – Infinity Castle, uno de los mayores éxitos de anime reciente, llegará a plataformas de streaming en 2026, aunque no ha sido confirmada una fecha exacta.',
      fecha: new Date('2025-01-16')
    }
  ];

  constructor(private router: Router) { }

  ngOnInit(): void {
    // Inicializar con todas las novedades
    this.novedadesFiltradas = [...this.novedades];
  }

  /**
   * Filtra las novedades según el texto de búsqueda
   */
  filtrarNovedades(): void {
    if (this.searchText.trim() === '') {
      // Mostrar todas las novedades
      this.novedadesFiltradas = [...this.novedades];
      console.log('Mostrando todas las novedades');
    } else {
      // Filtrar novedades por texto
      const textoBusqueda = this.searchText.toLowerCase();
      this.novedadesFiltradas = this.novedades.filter(novedad => 
        novedad.texto.toLowerCase().includes(textoBusqueda)
      );
      console.log(`Buscando: ${this.searchText} - Resultados: ${this.novedadesFiltradas.length}`);
    }
  }
}