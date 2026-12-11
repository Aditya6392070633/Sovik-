import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapters, founders, doctors, contact, slugify } from '../src/services.js';
import { descriptions, plainNames, categories, galleryCaptions } from '../src/editorial.js';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const read = name => readFile(path.join(dist,name),'utf8');
const entries = chapters.flatMap(group => group.items);
const localPhoto = name => name.replace(/\.(png|jpg)$/i,'.webp');

test('the catalogue keeps every supplied service, both languages and its individual prices', async () => {
  const catalog = await read('therapies/index.html');
  assert.equal(entries.length,24);
  assert.equal(new Set(entries.map(item=>slugify(item.name.en))).size,entries.length);
  for (const c of chapters) {
    assert.equal(categories[c.id].length,2);
    for (const item of c.items) {
      const id=slugify(item.name.en);
      assert.equal(descriptions[id].length,2);
      const start=catalog.indexOf('id="'+id+'"');
      assert.notEqual(start,-1);
      const row=catalog.slice(start,catalog.indexOf('</article>',start));
      const price='₹'+Number(item.discounted.replace(/[^0-9]/g,'')).toLocaleString('en-IN');
      assert.ok(row.includes(plainNames[id][0]));
      assert.ok(row.includes('<dd>'+price+'</dd>'));
      assert.ok(row.includes(item.duration.en.replaceAll('-','–').replace(' min',' minutes')));
      assert.ok(row.includes('href="'+contact.phoneHref+'"'));
      assert.ok(row.includes(new URL(contact.whatsappHref).origin+new URL(contact.whatsappHref).pathname));
      const isProgramme=item.priceNote?.en==='24-day programme';
      assert.ok(row.includes(isProgramme?'Price for 24 days':'Price per session'));
      if(item.priceNote && !isProgramme)assert.ok(row.includes(item.priceNote.en));
      await access(path.join(dist,'assets/service-photos',localPhoto(item.image)));
      await access(path.join(dist,'assets/therapies',localPhoto(item.image)));
    }
  }
});

test('the three doctors, two founders and the full gallery have local images',async()=>{
  assert.equal(doctors.length,3); assert.equal(founders.length,2);
  for(const p of [...doctors,...founders]) await access(path.join(dist,'assets/team',localPhoto(p.image)));
  for(const p of doctors) assert.match(p.consultationFee.en,/₹1,000/);
  const html=await read('gallery/index.html');
  assert.equal(galleryCaptions.length,15);
  assert.equal((html.match(/data-action="photo"/g)||[]).length,15);
  for(const [i,cap] of galleryCaptions.entries()) {
    assert.equal(cap.length,2);
    await access(path.join(dist,'assets/gallery','gallery-'+String(i+1).padStart(2,'0')+'.webp'));
  }
});

test('all static links, images, fonts and scripts resolve in the unpacked website', async()=>{
  for(const page of ['index.html','therapies/index.html','gallery/index.html']) {
    const html=await read(page);
    for(const [,link] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
      if(/^(?:https?:|tel:|#)/.test(link))continue;
      await access(path.resolve(dist,path.dirname(page),link.split(/[?#]/)[0]));
    }
    const phone=contact.phoneHref.slice(4);
    assert.ok(html.includes('"telephone":"'+phone+'"'));
    assert.equal(new URL(contact.whatsappHref).pathname.slice(1),phone.replace('+',''));
    assert.equal((html.match(/<h1>/g)||[]).length,1);
  }
  const css=await read('site.css');
  for(const [,file] of css.matchAll(/url\((assets\/[^)]+)\)/g))await access(path.join(dist,file));
  for(const key of ['still-oil','still-potli','still-breath']){
    for(const size of ['','-small'])await access(path.join(dist,'assets',key+size+'.webp'));
  }
});
