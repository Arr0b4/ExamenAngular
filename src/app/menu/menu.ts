import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  imports: [RouterLink],
  selector: 'app-menu',
  standalone: true,
  styleUrl: './menu.css',
  templateUrl: './menu.html',
})
export class Menu {
  public miToken: number = 0;
  public userName: string | null = '';
  private cdr = inject(ChangeDetectorRef);

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.cargarSesion();
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => this.cargarSesion());
  }

  public logout(): void {
    localStorage.removeItem('personalToken');
    localStorage.removeItem('userName');
    this.miToken = 0;
    this.userName = '';
    this.router.navigate(['/login']);
  }

  private cargarSesion(): void {
    const token = localStorage.getItem('personalToken');
    this.miToken = token ? +token : 0;
    this.userName = localStorage.getItem('userName') ?? '';
    this.cdr.markForCheck();
  }
}
