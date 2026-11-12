import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { contact } from '../../content/site';

@Component({
  selector: 'ben-information',
  imports: [RouterLink],
  templateUrl: './information.html',
  styleUrl: './information.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Information {
  readonly page = inject(ActivatedRoute).snapshot.data['page'] as 'mentions' | 'privacy' | '404';
  readonly contact = contact;
  constructor() {
    const meta = inject(Meta);
    const description = this.page === '404' ? 'Cette page est introuvable. Retrouve le journal de BenRidas Fitness.' : 'Informations et contact de BenRidas Fitness, le journal personnel de Ben à Marseille.';
    const title = this.page === '404' ? 'Page introuvable' : this.page === 'mentions' ? 'Informations légales' : 'Confidentialité';
    meta.updateTag({name:'description',content:description});
    meta.updateTag({property:'og:title',content:title + ' — BenRidas Fitness'});
    meta.updateTag({property:'og:description',content:description});
  }
}
