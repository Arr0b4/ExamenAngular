import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Entree } from './entree/entree';
import { Entries } from '../../shared/services/entries';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [Entree],
  styleUrl: './list.css',
  templateUrl: './list.html',
})
export class List {
  public entryList: any;
  private entries = inject(Entries);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.retrieveEntries();
  }

  private retrieveEntries(): void {
    this.entries.retrieveEntries().subscribe({
      next: (data) => {
        this.entryList = data;
        this.cdr.markForCheck();
      },
      error: (error: Error) => {
        console.log('Error:', error);
      },
      complete: () => {
        console.log('Petición realizada correctamente');
      },
    });
  }

  public showTitle(title: string): void {
    alert(` Entrada seleccionada: ${title}. `);
  }
}
