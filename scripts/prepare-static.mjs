import { readFile, writeFile, readdir, copyFile, rm } from 'node:fs/promises';
import { resolve, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { releaseIssues, releaseIssueMessage } from './release-config.mjs';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export async function prepareStatic({
  output = join(projectRoot, 'dist/ben/browser'),
  config,
} = {}) {
  config ??= JSON.parse(await readFile(join(projectRoot, 'release.config.json'), 'utf8'));
  if (config.publicationApproved) {
    const issues = releaseIssues(config);
    if (issues.length) throw new Error(releaseIssueMessage(issues));
  }
  const published = config.publicationApproved === true;

  await copyFile(join(output, '404/index.html'), join(output, '404.html'));
  const files = [];
  async function walk(directory) {
    for (const entry of await readdir(directory, {withFileTypes: true})) {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) await walk(path);
      else if (entry.name.endsWith('.html')) files.push(path);
    }
  }
  await walk(output);

  for (const path of files) {
    const relativeFile = relative(output, path).replaceAll('\\', '/');
    const indexable = published && !['404.html', '404/index.html', 'index.csr.html'].includes(relativeFile);
    let html = await readFile(path, 'utf8');
    html = html
      .replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/gi, '')
      .replace(/<meta\b(?=[^>]*\bproperty=["']og:(?:url|image(?::[a-z_]+)?)["'])[^>]*>/gi, '');
    const robotsTag = '<meta name="robots" content="' + (indexable ? 'index, follow' : 'noindex, nofollow') + '">';
    if (/<meta\b(?=[^>]*\bname=["']robots["'])[^>]*>/i.test(html)) {
      html = html.replace(/<meta\b(?=[^>]*\bname=["']robots["'])[^>]*>/gi, robotsTag);
    } else {
      html = html.replace('</head>', robotsTag + '</head>');
    }
    if (indexable) {
      const canonical = new URL('/' + relativeFile.replace(/index\.html$/, ''), config.siteUrl).href;
      const image = new URL('/assets/images/benridas-fitness-share.jpg', config.siteUrl).href;
      const shareTags = '<meta property="og:image" content="' + image + '">'
        + '<meta property="og:image:type" content="image/jpeg">'
        + '<meta property="og:image:width" content="1200">'
        + '<meta property="og:image:height" content="630">'
        + '<meta property="og:image:alt" content="BenRidas Fitness — Le travail derrière le physique. Bodybuilding, progression et quotidien.">';
      html = html.replace('</head>', '<link rel="canonical" href="' + canonical + '"><meta property="og:url" content="' + canonical + '">' + shareTags + '</head>');
    }
    await writeFile(path, html);
  }

  await writeFile(join(output, 'robots.txt'), published
    ? 'User-agent: *\nAllow: /\nSitemap: ' + new URL('/sitemap.xml', config.siteUrl).href + '\n'
    : 'User-agent: *\nDisallow: /\n');
  if (published) {
    const urls = ['/', '/mentions-legales/', '/confidentialite/']
      .map(path => '<url><loc>' + new URL(path, config.siteUrl).href + '</loc></url>').join('');
    await writeFile(join(output, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + '</urlset>');
  } else {
    await rm(join(output, 'sitemap.xml'), {force: true});
  }
  return {published, output};
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const {published, output} = await prepareStatic();
    console.log('Export statique prêt : ' + output + ' (' + (published ? 'publication configurée' : 'aperçu non indexable') + ').');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
