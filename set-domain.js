/* Switches Illuminate's links (canonical, sharing previews, sitemap) to a new address, such as your Cloudflare Pages address or your own domain. Run from GitHub: Actions › "Use my domain" › Run workflow.
   Or on a computer: node .github/scripts/set-domain.js learnilluminate.com */
const fs = require('fs'), path = require('path');
let dom = String(process.argv[2] || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(dom)) { console.error(`"${process.argv[2] || ''}" doesn't look like a domain. Use something like learnilluminate.com`); process.exit(1); }
const root = path.join(__dirname, '..', '..'), NEW = `https://${dom}/`;
let changed = 0;
for (const f of ['index.html', 'robots.txt', 'sitemap.xml']) {
  const p = path.join(root, f); if (!fs.existsSync(p)) continue;
  const s = fs.readFileSync(p, 'utf8'), t = s.replace(/https:\/\/[a-z0-9.-]+(\/illuminate)?\/(?=["'<\s]|og-image|icon-|sitemap)/g, NEW);
  if (t !== s) { fs.writeFileSync(p, t); changed++; console.log(`Updated ${f}`); }
}
if (process.env.GITHUB_PAGES_DOMAIN === 'yes') { fs.writeFileSync(path.join(root, 'CNAME'), dom + '\n'); console.log(`Wrote CNAME: ${dom}`); }
else if (fs.existsSync(path.join(root, 'CNAME'))) { fs.unlinkSync(path.join(root, 'CNAME')); console.log('Removed CNAME (not needed on Cloudflare Pages).'); }
console.log(changed ? 'Done.' : 'Links were already up to date.');
