import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  
  openDropdown: string | null = null;

  constructor(private router: Router) { }

  /**
   * Alterna (abre/cierra) un dropdown
   */
  toggleDropdown(dropdownName: string): void {
    if (this.openDropdown === dropdownName) {
      this.openDropdown = null; // Cerrar si ya está abierto
    } else {
      this.openDropdown = dropdownName; // Abrir el nuevo
    }
  }

  /**
   * Cierra todos los dropdowns
   */
  closeAllDropdowns(): void {
    this.openDropdown = null;
  }

  /**
   * Detecta clics fuera del navbar para cerrar dropdowns
   */
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const clickedInside = target.closest('.navbar-custom');
    
    if (!clickedInside) {
      this.closeAllDropdowns();
    }
  }

  /**
   * Navega a una ruta
   */
  navigateTo(route: string): void {
    this.closeAllDropdowns();
    this.router.navigate([route]);
  }

  /**
   * Verifica si la ruta está activa
   */
  isActive(route: string): boolean {
    return this.router.url === route;
  }
}