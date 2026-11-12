import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'ben-mediterranee',
  standalone: true,
  templateUrl: './mediterranee.html',
  styleUrl: './mediterranee.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Mediterranee {}
