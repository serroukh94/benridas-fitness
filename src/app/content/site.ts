import type { JournalEntry } from './journal-entry';

export const contact = {
  email: 'benridas.fitness@gmail.com',
  emailHref: 'mailto:benridas.fitness@gmail.com',
  projectHref: 'mailto:benridas.fitness@gmail.com?subject=Projet%20vid%C3%A9o',
  instagram: 'https://www.instagram.com/benridas.fitness/'
} as const;

export const journalEntries: readonly JournalEntry[] = [
  {id: 'dos', tab: 'Dos', title: 'Le dos, une priorité.', category: 'VIDÉO · ENTRAÎNEMENT', description: 'Un aperçu de mon entraînement du dos, en images.', image: '/assets/images/ben-training.webp', imageAlt: 'Ben en tenue de sport, haltères en main.', href: 'https://www.instagram.com/benridas.fitness/reel/DePW0AVsCGr/', actionLabel: 'Voir le Reel sur Instagram', isReel: true},
  {id: 'repas', tab: 'Repas', title: 'Dans mon assiette.', category: 'PHOTO · QUOTIDIEN', description: 'Une photo de mon repas. Retrouve aussi mon quotidien sur Instagram.', image: '/assets/images/repas.webp', imageAlt: 'Un repas maison servi dans une assiette.', href: contact.instagram, actionLabel: 'Découvrir mon Instagram', isReel: false},
  {id: 'parcours', tab: 'Parcours', title: 'La partie invisible.', category: 'VIDÉO · PARCOURS', description: 'Un récit personnel autour de la progression, au-delà de l’image.', image: '/assets/images/ben-portrait.webp', imageAlt: 'Portrait de Ben debout sur un fond sombre.', href: 'https://www.instagram.com/benridas.fitness/reel/Dcy8-3Wxq6E/', actionLabel: 'Voir le Reel sur Instagram', isReel: true}
];

export const creationSteps = [
  {title: 'Concept', description: 'Un angle, un scénario.'},
  {title: 'Tournage', description: 'Des images en situation.'},
  {title: 'Montage', description: 'Un format adapté au brief.'}
] as const;
