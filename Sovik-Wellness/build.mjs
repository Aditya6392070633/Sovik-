import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { chapters, founders, doctors, contact, slugify } from './src/services.js';
import { categories, plainNames, searchAliases, descriptions, peopleNotes, galleryCaptions } from './src/editorial.js';
import { makeView } from './src/views.js';
const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');
const compact = field => [field.en, field.hi];
const photo = name => name.replace(/\.(jpg|png)$/i, '.webp');
const amount = value => Number(value.replace(/[^0-9]/g, ''));
const services = chapters.flatMap(group => group.items.map(item => {
  const id = slugify(item.name.en);
  return { id, group: group.id, name: plainNames[id] || compact(item.name), traditionalName: compact(item.name), keywords: searchAliases[id] || [], subtitle: compact(item.subtitle), description: descriptions[id] || compact(item.desc),
    duration: compact(item.duration), price: amount(item.discounted), original: amount(item.original),
    programme: item.priceNote?.en === "24-day programme", note: item.priceNote && compact(item.priceNote), picture: photo(item.image) };
}));
const people = [...founders, ...doctors].map((p, i) => ({ id: slugify(p.name), name: p.name, title: compact(p.title),
  role: compact(p.role), picture: photo(p.image), bio: peopleNotes[i], fee: p.consultationFee && compact(p.consultationFee) }));
const data = { services, people, contact, categories, gallery: galleryCaptions };
await mkdir(dist, { recursive: true });
await cp(path.join(root, 'assets'), path.join(dist, 'assets'), {recursive:true});
await cp(path.join(root, 'src/site.css'), path.join(dist, 'site.css'));
const client = await readFile(path.join(root,'src/client.js'),'utf8');
await writeFile(path.join(dist,'site.js'), '(() => {\nconst data = '+JSON.stringify(data)+';\n'+makeView.toString()+'\n'+client+'\n})();');
for (const [page, folder, base] of [['home','','./'],['therapies','therapies','../'],['gallery','gallery','../']]) {
  const v = makeView(data, base, page, 'en');
  const ld = {'@context':'https://schema.org','@type':'HealthAndBeautyBusiness',name:'Sovik Wellness',telephone:contact.phoneHref.replace('tel:',''),areaServed:['Noida','Greater Noida','Ghaziabad','Indirapuram'],address:contact.address};
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#183b30"><title>${v.title()}</title><meta name="description" content="Explore Ayurvedic home visits, transparent therapy prices, yoga and online consultations with Sovik Wellness in Noida, Greater Noida, Ghaziabad and Indirapuram."><meta property="og:title" content="${v.title()}"><meta property="og:type" content="website"><link rel="icon" href="${base}assets/favicon.svg"><link rel="stylesheet" href="${base}site.css"><link rel="preload" href="${base}assets/fonts/CormorantGaramond_400Regular.woff" as="font" type="font/woff" crossorigin>${page==='home'?'<link rel="preload" as="image" href="./assets/still-oil.webp" imagesrcset="./assets/still-oil-small.webp 760w, ./assets/still-oil.webp 1938w" imagesizes="100vw">':''}<script type="application/ld+json">${JSON.stringify(ld)}</script><script src="${base}site.js" defer></script></head><body data-page="${page}" data-base="${base}"><div id="site">${v.pageHtml()}</div><dialog id="dialog"></dialog></body></html>`;
  await mkdir(path.join(dist,folder),{recursive:true});
  await writeFile(path.join(dist,folder,'index.html'),html);
}
console.log(`Built three pages with ${services.length} therapies and ${people.length} profiles.`);
