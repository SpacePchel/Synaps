// Make a one-file, local-only copy of the Vite build for an offline review.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const read = name => readFileSync(join('dist', name), 'utf8');
let page = read('index.html');
page = page.replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/g,
  (_, href) => '<style>' + read(href) + '</style>');
page = page.replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/g, (_, src) => {
  let js = read(src);
  // Vite resolves imported portraits relative to the generated JS module.
  // A standalone HTML file has no assets directory next to it.
  const portraits = readdirSync('dist/assets').filter(name => name.endsWith('.jpg'));
  if (!portraits.length) throw new Error('No portraits in the Vite build.');
  for (const name of portraits) {
    const ref = JSON.stringify(name);
    if (!js.includes(ref)) throw new Error('Missing portrait reference: ' + name);
    const data = readFileSync(join('dist/assets', name)).toString('base64');
    js = js.replaceAll(ref, JSON.stringify('data:image/jpeg;base64,' + data));
  }
  for (const name of readdirSync('dist').filter(name => name.endsWith('.png'))) {
    const data = readFileSync(join('dist', name)).toString('base64');
    js = js.replaceAll('./' + name.replaceAll(' ', '%20'), 'data:image/png;base64,' + data);
  }
  return '<script type="module">' + js.replaceAll('</script', '<\\/script') + '</script>';
});
if (!page.includes('<style>') || !page.includes('<script type="module">') || page.includes('./assets/')) {
  throw new Error('Review the Vite output structure before exporting.');
}
writeFileSync('dist/Cinaps.html', page);
