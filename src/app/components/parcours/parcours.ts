import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'ben-parcours',
  standalone: true,
  templateUrl: './parcours.html',
  styleUrl: './parcours.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Parcours {}
