import { readFile } from 'node:fs/promises';
import { releaseIssues, releaseIssueMessage } from './release-config.mjs';

const config = JSON.parse(await readFile(new URL('../release.config.json', import.meta.url), 'utf8'));
const missing = releaseIssues(config);
if (missing.length) {
  console.error('La version de développement est disponible ; ' + releaseIssueMessage(missing));
  process.exitCode = 1;
} else console.log('Configuration de publication renseignée.');
