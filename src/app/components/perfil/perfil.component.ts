import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.css']
})
export class PerfilComponent implements OnInit {
  userName: string = 'Usuario';
  userEmail: string = '';
  userPhoto: string = '';
  selectedFaction: string = 'cazadores';
  theme: string = 'oscuro';
  insignias: number = 25;
  marcos: number = 10;

  ngOnInit(): void {
    const userData = localStorage.getItem('userData');
    if (userData) {
      const user = JSON.parse(userData);
      this.userName = user.nombre || 'Usuario';
      this.userEmail = user.email || '';
      this.userPhoto = user.foto || '';
    }
  }

  selectFaction(faction: string): void {
    this.selectedFaction = faction;
  }

  selectTheme(theme: string): void {
    this.theme = theme;
  }
}
