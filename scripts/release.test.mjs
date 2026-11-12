import assert from 'node:assert/strict';
import {test} from 'node:test';
import {mkdir, mkdtemp, readFile, writeFile, rm, access} from 'node:fs/promises';
import {resolve, join, sep} from 'node:path';
import {prepareStatic} from './prepare-static.mjs';
import {releaseIssues} from './release-config.mjs';
import {staticResponse} from './static-response.mjs';

const qa = resolve(import.meta.dirname, '../qa');
const html = '<html><head><meta name="robots" content="noindex, nofollow"></head><body>Fixture</body></html>';
const approved = {
  siteUrl: 'https://example.com',
  publisherName: 'Fixture publisher',
  publisherAddress: 'Fixture address',
  hostingName: 'Fixture host',
  legalPagesReviewed: true,
  publicationApproved: true,
};

async function fixture(t) {
  await mkdir(qa, {recursive: true});
  const output = await mkdtemp(join(qa, 'test-404-'));
  t.after(async () => {
    assert.ok(resolve(output).startsWith(qa + sep));
    await rm(output, {recursive: true, force: true});
  });
  for (const route of ['', '404', 'mentions-legales', 'confidentialite']) {
    await mkdir(join(output, route), {recursive: true});
    await writeFile(join(output, route, 'index.html'), html);
  }
  await writeFile(join(output, 'index.csr.html'), html);
  return output;
}

test('an approved publication without publisher details fails before changing files', async t => {
  const output = await fixture(t);
  await assert.rejects(prepareStatic({output, config: {...approved, publisherName: null}}), /publisherName/);
  assert.equal(await readFile(join(output, 'index.html'), 'utf8'), html);
  await assert.rejects(access(join(output, 'sitemap.xml')));
});

test('an explicitly unapproved fixture produces a non-indexable preview', async t => {
  const output = await fixture(t);
  const config = {...approved, publicationApproved: false};
  assert.equal((await prepareStatic({output, config})).published, false);
  assert.match(await readFile(join(output, 'index.html'), 'utf8'), /noindex, nofollow/);
  assert.equal(await readFile(join(output, 'robots.txt'), 'utf8'), 'User-agent: *\nDisallow: /\n');
});

test('publication requires a valid HTTPS root URL and explicit boolean approval', async () => {
  assert.deepEqual(releaseIssues(approved), []);
  for (const siteUrl of ['http://example.com', 'invalid', 'https://user:password@example.com', 'https://example.com/subpath', 'https://example.com/?tracking=yes']) {
    assert.ok(releaseIssues({...approved, siteUrl}).length > 0);
  }
  assert.ok(releaseIssues({...approved, publisherAddress: '   '}).includes('publisherAddress'));
  assert.ok(releaseIssues({...approved, legalPagesReviewed: 'true'}).length > 0);
  await assert.rejects(prepareStatic({config: {...approved, publicationApproved: 'true'}}), /Version à approuver/);
});

test('preparing twice keeps one canonical and one set of sharing metadata', async t => {
  const output = await fixture(t);
  await prepareStatic({output, config: approved});
  const first = await readFile(join(output, 'index.html'), 'utf8');
  await prepareStatic({output, config: approved});
  const second = await readFile(join(output, 'index.html'), 'utf8');
  assert.equal(first, second);
  assert.equal((second.match(/rel="canonical"/g) ?? []).length, 1);
  assert.equal((second.match(/property="og:url"/g) ?? []).length, 1);
  assert.equal((second.match(/property="og:image"/g) ?? []).length, 1);
  assert.match(second, /property="og:image" content="https:\/\/example\.com\/assets\/images\/benridas-fitness-share\.jpg"/);
  assert.match(second, /property="og:image:width" content="1200"/);
  assert.match(second, /property="og:image:height" content="630"/);
  assert.match(second, /property="og:image:type" content="image\/jpeg"/);
  assert.match(second, /property="og:image:alt" content="BenRidas Fitness/);
  assert.match(second, /content="index, follow"/);
});

test('changing the domain replaces all prior canonical and sharing destinations', async t => {
  const output = await fixture(t);
  await prepareStatic({output, config: approved});
  await prepareStatic({output, config: {...approved, siteUrl: 'https://new.example.com'}});
  const page = await readFile(join(output, 'mentions-legales/index.html'), 'utf8');
  assert.match(page, /href="https:\/\/new\.example\.com\/mentions-legales\/"/);
  assert.doesNotMatch(page, /https:\/\/example\.com/);
  assert.doesNotMatch(await readFile(join(output, 'sitemap.xml'), 'utf8'), /https:\/\/example\.com/);
});

test('returning to preview removes the sitemap and public metadata', async t => {
  const output = await fixture(t);
  await prepareStatic({output, config: approved});
  await prepareStatic({output, config: {...approved, publicationApproved: false}});
  for (const file of ['index.html', 'mentions-legales/index.html', '404.html']) {
    const page = await readFile(join(output, file), 'utf8');
    assert.match(page, /noindex, nofollow/);
    assert.doesNotMatch(page, /rel="canonical"|property="og:(url|image)(?::[^\"]+)?"/);
  }
  await assert.rejects(access(join(output, 'sitemap.xml')));
});

test('404 documents and the CSR fallback remain non-indexable during publication', async t => {
  const output = await fixture(t);
  await prepareStatic({output, config: approved});
  for (const file of ['404/index.html', '404.html', 'index.csr.html']) {
    const page = await readFile(join(output, file), 'utf8');
    assert.match(page, /noindex, nofollow/);
    assert.doesNotMatch(page, /rel="canonical"/);
  }
});

test('the static handler serves routes, returns real errors, and rejects traversal', async t => {
  const output = await fixture(t);
  await prepareStatic({output, config: {...approved, publicationApproved: false}});
  await mkdir(join(output, 'assets'));
  await writeFile(join(output, 'assets/main.js'), 'export const fixture = true;');
  await writeFile(join(output, 'assets/share.jpg'), Buffer.from([0xff, 0xd8, 0xff, 0xd9]));
  assert.equal((await staticResponse(output, '/mentions-legales')).status, 200);
  assert.equal((await staticResponse(output, '/assets/main.js')).headers['Content-Type'], 'text/javascript; charset=utf-8');
  assert.equal((await staticResponse(output, '/assets/share.jpg')).headers['Content-Type'], 'image/jpeg');
  assert.equal((await staticResponse(output, '/not-found')).status, 404);
  assert.equal((await staticResponse(output, '/assets/missing.js')).status, 404);
  assert.equal((await staticResponse(output, '/%')).status, 400);
  assert.equal((await staticResponse(output, '/%2e%2e%2fprivate')).status, 403);
  if (process.platform === 'win32') {
    assert.equal((await staticResponse(output, '/%2e%2e%5cprivate')).status, 403);
  }
});
