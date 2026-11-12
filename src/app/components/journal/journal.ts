import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  input,
  signal,
  viewChildren,
} from '@angular/core';

import type { JournalEntry } from '../../content/journal-entry';

@Component({
  selector: 'ben-journal',
  imports: [NgTemplateOutlet],
  templateUrl: './journal.html',
  styleUrl: './journal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Journal {
  readonly entries = input.required<readonly JournalEntry[]>();

  private readonly requestedIndex = signal(0);
  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('journalTab');

  readonly selectedIndex = computed(() =>
    Math.min(this.requestedIndex(), Math.max(0, this.entries().length - 1)),
  );

  select(index: number): void {
    this.requestedIndex.set(index);
  }

  imageSrcset(image: string): string | null {
    if (!image.startsWith('/assets/images/') || !image.endsWith('.webp')) {
      return null;
    }

    const prefix = image.slice(0, -5);
    return `${prefix}-480.webp 480w, ${prefix}-960.webp 960w, ${image} 1440w`;
  }

  onTabKeydown(event: KeyboardEvent, index: number): void {
    const count = this.entries().length;
    let next: number;

    switch (event.key) {
      case 'ArrowRight':
        next = (index + 1) % count;
        break;
      case 'ArrowLeft':
        next = (index - 1 + count) % count;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = count - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    this.select(next);
    this.tabs()[next]?.nativeElement.focus();
  }
}
