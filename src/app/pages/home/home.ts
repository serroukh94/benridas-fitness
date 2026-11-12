import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { Journal } from '../../components/journal/journal';
import { Parcours } from '../../components/parcours/parcours';
import { Mediterranee } from '../../components/mediterranee/mediterranee';
import { contact, creationSteps, journalEntries } from '../../content/site';

@Component({
  selector: 'ben-home',
  imports: [Journal, Parcours, Mediterranee, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Home {
  readonly contact = contact;
  readonly steps = creationSteps;
  readonly entries = journalEntries;
  readonly copyStatus = signal('');
  private readonly document = inject(DOCUMENT);

  constructor() {
    const meta = inject(Meta);
    meta.updateTag({name:'description',content:'Le journal de BenRidas Fitness : bodybuilding, progression et quotidien à Marseille. Découvre mes vidéos, mon parcours et les moments entre deux séances.'});
    meta.updateTag({property:'og:title',content:'BenRidas Fitness — Le travail derrière le physique'});
    meta.updateTag({property:'og:description',content:'Bodybuilding, progression et quotidien. Le journal personnel de Ben à Marseille.'});
  }

  async copyEmail(): Promise<void> {
    const navigator = this.document.defaultView?.navigator;
    if (navigator?.clipboard) {
      try {await navigator.clipboard.writeText(contact.email);this.copyStatus.set('Adresse copiée.');return;} catch { /* Afficher l’adresse sélectionnable. */ }
    }
    const element = this.document.getElementById('contact-email');
    if (element) {
      const range = this.document.createRange();range.selectNodeContents(element);
      const selection = this.document.defaultView?.getSelection();selection?.removeAllRanges();selection?.addRange(range);
    }
    this.copyStatus.set('Sélectionne et copie l’adresse affichée.');
  }
}
