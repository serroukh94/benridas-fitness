import { DOCUMENT } from '@angular/common';
import { Component, ChangeDetectionStrategy, ElementRef, HostListener, afterNextRender, inject, signal, viewChild, DestroyRef, Injector } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'ben-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Header {
  readonly links = [{id:'journal',label:'Le journal'},{id:'parcours',label:'Mon parcours'},{id:'creations',label:'Collaborations'},{id:'contact',label:'Contact'}];
  readonly menuOpen = signal(false);
  readonly activeSection = signal<string | null>(null);
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly injector = inject(Injector);
  private readonly toggle = viewChild<ElementRef<HTMLButtonElement>>('menuToggle');
  private readonly panel = viewChild<ElementRef<HTMLElement>>('menuPanel');
  private observer?: IntersectionObserver;
  private readonly visibleSections = new Set<Element>();

  constructor() {
    afterNextRender(() => {
      this.observeSections();
      this.router.events.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(event => {
        if (event instanceof NavigationEnd) {
          this.menuOpen.set(false);
          setTimeout(() => this.observeSections(), 0);
        }
      });
    });
    this.destroyRef.onDestroy(() => this.observer?.disconnect());
  }

  toggleMenu(): void {
    if (this.menuOpen()) { this.closeMenu(); return; }
    this.menuOpen.set(true);
    afterNextRender(() => this.panel()?.nativeElement.querySelector<HTMLElement>('a')?.focus(), {injector:this.injector});
  }

  closeMenu(): void {
    this.menuOpen.set(false);
    this.toggle()?.nativeElement.focus();
  }

  followSection(id: string): void {
    const wasOpen = this.menuOpen();
    this.menuOpen.set(false);
    if (wasOpen) afterNextRender(() => {
      const section = this.document.getElementById(id);
      const target = section?.querySelector<HTMLElement>('h2') ?? section;
      if (target) {target.setAttribute('tabindex', '-1'); target.focus({preventScroll:true});}
    }, {injector:this.injector});
  }

  @HostListener('document:keydown.escape')
  escape(): void { if (this.menuOpen()) this.closeMenu(); }

  private observeSections(): void {
    this.observer?.disconnect();
    this.visibleSections.clear();
    this.activeSection.set(null);
    if (typeof IntersectionObserver === 'undefined') return;
    this.observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) this.visibleSections.add(entry.target);
        else this.visibleSections.delete(entry.target);
      }
      const visible = [...this.visibleSections].sort((a,b) => a.getBoundingClientRect().top-b.getBoundingClientRect().top);
      this.activeSection.set(visible[0]?.id ?? null);
    }, {rootMargin:'-15% 0px -60% 0px',threshold:0});
    for (const link of this.links) {
      const section = this.document.getElementById(link.id);
      if (section) this.observer.observe(section);
    }
  }
}
