import { Component, Input } from '@angular/core';
import { EntreeItem } from '../../../shared/interfaces/entree-item';

@Component({
  selector: 'app-entree',
  standalone: true,
  templateUrl: './entree.html',
  styleUrl: './entree.css',
})
export class Entree {
  @Input() public entreeItem!: EntreeItem;
}
