import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  currentCategory = 'SLAYER CODEX';
  searchQuery = '';
  currentSlide = 0;

  news = [
    { 
      description: 'La película Demon Slayer: Kimetsu no Yaiba – Infinity Castle, uno de los mayores éxitos de anime reciente, llegará a plataformas de streaming en 2026, aunque no ha sido confirmada una fecha exacta.' 
    },
    { 
      description: 'Nuevos personajes agregados a la galería de demonios' 
    },
    { 
      description: 'Actualización de tests de respiraciones disponibles' 
    },
    { 
      description: 'Nuevo minijuego: Batalla contra demonios' 
    },
    { 
      description: 'Perfil mejorado con sistema de insignias' 
    },
    { 
      description: 'Galería de cazadores ampliada' 
    },
    { 
      description: 'Nuevo sistema de puntuación en trivias' 
    }
  ];

 carouselItems = [
  { 
    title: 'CAZADORES', 
    route: '/cazadores',
    image: 'assets/images/2.%20Secciones_Repetitivas/3.%20Slider/1_img_slider_cazadores.png'
  },
  { 
    title: 'PERFIL', 
    route: '/perfil',
    image: 'assets/images/2.%20Secciones_Repetitivas/3.%20Slider/2_img_slider_perfil.png'
  },
  { 
    title: 'MINIJUEGOS', 
    route: '/juegos',
    image: 'assets/images/2.%20Secciones_Repetitivas/3.%20Slider/3_img_slider_minijuegos.png'
  }
];

  constructor() { }

  ngOnInit(): void {
    this.rotateCategories();
  }

  rotateCategories() {
    const categories = ['SLAYER CODEX', 'DEMON SLAYER', 'KIMETSU NO YAIBA'];
    let index = 0;
    
    setInterval(() => {
      index = (index + 1) % categories.length;
      this.currentCategory = categories[index];
    }, 3000);
  }

  getCarouselTransform(): string {
    const itemWidth = 100 / 3;
    return `translateX(-${this.currentSlide * itemWidth}%)`;
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.carouselItems.length;
  }

  prevSlide() {
    this.currentSlide = this.currentSlide === 0 
      ? this.carouselItems.length - 1 
      : this.currentSlide - 1;
  }
}