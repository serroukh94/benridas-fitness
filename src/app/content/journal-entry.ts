export interface JournalEntry {
  readonly id: string;
  readonly tab: string;
  readonly title: string;
  readonly category: string;
  readonly description: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly href: string;
  readonly actionLabel: string;
  readonly isReel: boolean;
}
