import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-loading',
  templateUrl: './loading.component.html',
  styleUrls: ['./loading.component.css']
})
export class LoadingComponent implements OnInit {
  loadingProgress = 0;

  constructor(private router: Router) {}

  ngOnInit() {
    this.startLoading();
  }

  startLoading() {
    const interval = setInterval(() => {
      this.loadingProgress += 2;
      
      if (this.loadingProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          this.router.navigate(['/register']);
        }, 500);
      }
    }, 50);
  }
}