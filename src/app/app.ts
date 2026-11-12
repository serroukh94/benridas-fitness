import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { DOCUMENT, ViewportScroller } from '@angular/common';
import { inject } from '@angular/core';
import { Header } from './components/header/header';

@Component({
  selector: 'ben-root',
  imports: [RouterOutlet, Header],
  template: '<a class="skip-link" [href]="contentHref" (click)="skipToContent($event)">Aller au contenu</a><ben-header /><router-outlet />',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly scroller = inject(ViewportScroller);

  constructor() {
    this.scroller.setOffset(() => [0, (this.document.querySelector('ben-header')?.getBoundingClientRect().height ?? 76) + 16]);
  }

  get contentHref(): string {
    return this.router.url.split('#')[0] + '#main-content';
  }

  skipToContent(event: MouseEvent): void {
    const main = this.document.getElementById('main-content');
    if (!main) return;
    event.preventDefault();
    this.scroller.scrollToAnchor('main-content');
    main.focus({preventScroll: true});
  }
}
