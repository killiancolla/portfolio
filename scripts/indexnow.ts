// Submits URLs from the live sitemap to IndexNow (Bing, Yandex, Seznam, Naver...).
//   npm run indexnow           -> URLs whose <lastmod> is within the last 7 days
//   npm run indexnow -- --all  -> every URL in the sitemap
// Requires Node >= 22.18 (native TypeScript support).

const HOST = 'www.killian-colla.com';
// Public by design: must match the file name and content of public/<key>.txt
const KEY = 'a4b2d9d3fface8a11ed01c4b1d5ca6cb';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

async function main() {
  const all = process.argv.includes('--all');

  const sitemap = await fetch(SITEMAP_URL, { cache: 'no-store' });
  if (!sitemap.ok) throw new Error(`Sitemap request failed: HTTP ${sitemap.status}`);
  const xml = await sitemap.text();

  const entries = Array.from(xml.matchAll(/<url>([\s\S]*?)<\/url>/g), ([, block]) => ({
    loc: block.match(/<loc>\s*([\s\S]*?)\s*<\/loc>/)?.[1].replace(/&amp;/g, '&'),
    lastmod: block.match(/<lastmod>\s*([\s\S]*?)\s*<\/lastmod>/)?.[1],
  }));
  if (entries.length === 0) throw new Error('No URLs found in the sitemap');

  const since = Date.now() - MAX_AGE_MS;
  const urlList = entries
    .filter(({ lastmod }) => all || (lastmod !== undefined && Date.parse(lastmod) >= since))
    .flatMap(({ loc }) => (loc ? [loc] : []));

  console.log(`${urlList.length}/${entries.length} URLs selected (${all ? 'all' : 'last 7 days'})`);
  if (urlList.length === 0) return;

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
  });
  console.log(`IndexNow response: HTTP ${response.status} ${response.statusText}`);

  if (!response.ok) {
    console.error(await response.text());
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

export {};
