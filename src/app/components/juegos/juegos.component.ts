import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

interface Novedad {
  id: number;
  texto: string;
  fecha: Date;
}

@Component({
  selector: 'app-juegos',
  templateUrl: './juegos.component.html',
  styleUrls: ['./juegos.component.css']
})
export class JuegosComponent implements OnInit {
  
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
   * Navega al juego seleccionado
   * @param juegoId ID del juego (1, 2, o 3)
   */
  jugarJuego(juegoId: number): void {
    console.log(`Navegando al juego ${juegoId}`);
    
    // Aquí puedes agregar la lógica de navegación según tu estructura de rutas
    switch(juegoId) {
      case 1:
        // this.router.navigate(['/juegos/velocidad']);
        console.log('Juego 1: Desafío de Velocidad');
        alert('Iniciando Juego 1: Desafío de Velocidad');
        break;
      case 2:
        // this.router.navigate(['/juegos/batalla']);
        console.log('Juego 2: Batalla contra Demonios');
        alert('Iniciando Juego 2: Batalla contra Demonios');
        break;
      case 3:
        // this.router.navigate(['/juegos/respiracion']);
        console.log('Juego 3: Entrenamiento de Respiración');
        alert('Iniciando Juego 3: Entrenamiento de Respiración');
        break;
      default:
        console.log('Juego no encontrado');
    }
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