import { mkdir, readFile, writeFile } from 'node:fs/promises';

const countries = {
  CAN: ['canada', 'Moraine Lake.jpg'],
  USA: ['united-states', 'Grand canyon of the Yellowstone.jpg'],
  MEX: ['mexico', 'Chichen-Itza.jpg'],
  BLZ: ['belize', 'The Great Blue Hole in Belize (Copernicus 2024-04-14).jpg'],
  GTM: ['guatemala', 'Tikal - Guatemala, Guatemala.jpg'],
  SLV: ['el-salvador', 'Laguna cratérica del Volcán de Santa Ana - El Salvador.jpg'],
  HND: ['honduras', 'Copanruinas.jpg'],
  NIC: ['nicaragua', 'Ometepe01.JPG'],
  CRI: ['costa-rica', 'Arenal volcano. Costa Rica.jpg'],
  PAN: ['panama', 'Panama Canal, view from Miraflores Locks 2019-10-24-1.jpg'],
  BHS: ['bahamas', 'Nassau, Bahamas aerial view.jpg'],
  CUB: ['cuba', 'Malecon Havana.JPG'],
  JAM: ['jamaica', 'Blue Mountains, Jamaica.jpg'],
  HTI: ['haiti', 'Citadelle Laferrière Aerial View.jpg'],
  DOM: ['dominican-republic', 'Los Haitises.jpg'],
  TTO: ['trinidad-and-tobago', 'Maracas Bay, Trinidad.jpg'],
};

const emblems = {
  CAN: ['Coat of arms of Canada.svg'], USA: ['Great Seal of the United States (obverse).svg'],
  MEX: ['Coat of arms of Mexico.svg'], BLZ: ['Coat of arms of Belize.svg'],
  GTM: ['Coat of arms of Guatemala.svg'], SLV: ['Coat of arms of El Salvador.svg'],
  HND: ['Coat of arms of Honduras.svg'], NIC: ['Coat of arms of Nicaragua.svg'],
  CRI: ['Coat of arms of Costa Rica.svg'], PAN: ['Coat of arms of Panama.svg'],
  BHS: ['Coat of arms of the Bahamas.svg', 'Coat of arms of Bahamas.svg'],
  CUB: ['Coat of arms of Cuba.svg'], JAM: ['Coat of arms of Jamaica.svg'],
  HTI: ['Coat of arms of Haiti.svg'], DOM: ['Coat of arms of the Dominican Republic.svg', 'Coat of arms of Dominican Republic.svg'],
  TTO: ['Coat of arms of Trinidad and Tobago.svg'],
};
const iso = { CAN:'ca', USA:'us', MEX:'mx', BLZ:'bz', GTM:'gt', SLV:'sv', HND:'hn', NIC:'ni', CRI:'cr', PAN:'pa', BHS:'bs', CUB:'cu', JAM:'jm', HTI:'ht', DOM:'do', TTO:'tt' };
const flagTitles = { CAN:'Flag of Canada.svg', USA:'Flag of the United States.svg', MEX:'Flag of Mexico.svg', BLZ:'Flag of Belize.svg', GTM:'Flag of Guatemala.svg', SLV:'Flag of El Salvador.svg', HND:'Flag of Honduras.svg', NIC:'Flag of Nicaragua.svg', CRI:'Flag of Costa Rica.svg', PAN:'Flag of Panama.svg', BHS:'Flag of the Bahamas.svg', CUB:'Flag of Cuba.svg', JAM:'Flag of Jamaica.svg', HTI:'Flag of Haiti.svg', DOM:'Flag of the Dominican Republic.svg', TTO:'Flag of Trinidad and Tobago.svg' };
const headers = { 'User-Agent': 'NiceAtlas/1.0 (local educational atlas; Wikimedia Commons attribution recorded in repository)' };
const target = async (url, path) => {
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  await writeFile(path, Buffer.from(await response.arrayBuffer()));
};
const metadata = async (titles, width) => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  const query = new URLSearchParams({ action:'query', format:'json', titles: titles.map(title => `File:${title}`).join('|'), prop:'imageinfo', iiprop:'url|extmetadata', ...(width ? { iiurlwidth:String(width) } : {}) });
  for (let attempt = 0; attempt < 5; attempt++) {
    const response = await fetch(`https://commons.wikimedia.org/w/api.php?${query}`, { headers });
    if (response.ok) return Object.values((await response.json()).query.pages).filter(page => page.imageinfo).map(page => ({ title:page.title.slice(5), ...page.imageinfo[0] }));
    if (response.status !== 429 || attempt === 4) throw new Error(`Commons API: ${response.status}`);
    await new Promise(resolve => setTimeout(resolve, 3000 * (attempt + 1)));
  }
};
const resolveFile = async (title, width) => {
  const exact = await metadata([title], width);
  if (exact.length) return exact[0];
  const search = new URLSearchParams({ action:'query', format:'json', list:'search', srnamespace:'6', srlimit:'8', srsearch:title.replace(/\.(jpe?g|svg|png)$/i, '') });
  const response = await fetch(`https://commons.wikimedia.org/w/api.php?${search}`, { headers });
  if (!response.ok) throw new Error(`Commons search: ${response.status}`);
  const result = await response.json();
  if (!result.query?.search) throw new Error(`Commons search unavailable for ${title}: ${result.error?.info || JSON.stringify(result)}`);
  const hits = result.query.search.map(hit => hit.title.replace(/^File:/, ''));
  const matches = await metadata(hits, width);
  return matches.find(item => item.title.toLowerCase().includes(title.replace(/\.(jpe?g|svg|png)$/i, '').toLowerCase())) || matches[0];
};
const plain = value => (value || '').replace(/<[^>]*>/g, '').replaceAll('&amp;', '&').replaceAll('&#039;', "'").trim();
const photoCredits = ['# Фотографии Северной Америки', '', 'Атрибуция получена из метаданных Wikimedia Commons API. Фотографии подготовлены как локальные изображения шириной до 1600 пикселей.', ''];
const flagCredits = ['# Флаги Северной Америки', '', 'Файлы флагов преобразованы из SVG в PNG миниатюры Wikimedia Commons; авторы и лицензии приведены по метаданным Commons.', ''];
const coatCredits = ['# Гербы и государственные эмблемы Северной Америки', '', 'Источники, авторы и лицензии указаны по метаданным Wikimedia Commons. Для США используется Большая печать — официальная государственная эмблема.', ''];
const creditsOnly = process.argv.includes('--credits-only');

await mkdir('photos/flags', { recursive:true });
await mkdir('photos/coats', { recursive:true });
const photoRows = Object.entries(countries);
const photos = await metadata(photoRows.map(([, [, title]]) => title), 1600);
for (const [id, [slug, title]] of photoRows) {
  const file = photos.find(item => item.title.toLowerCase() === title.toLowerCase()) || await resolveFile(title, 1600);
  if (!file) throw new Error(`Wikimedia photo not found: ${title}`);
  const path = `photos/${slug}.jpg`;
  if (!creditsOnly) await target(file.thumburl || file.url, path);
  const meta = file.extmetadata || {};
  photoCredits.push(`- **${slug}.jpg** — [${file.title}](https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.title).replaceAll('%20','_')}); автор: ${plain(meta.Artist?.value) || 'см. страницу файла'}; лицензия: ${plain(meta.LicenseShortName?.value) || 'см. страницу файла'}.`);
}

const flags = await metadata(Object.values(flagTitles), 320);
for (const [id, code] of Object.entries(iso)) {
  const file = flags.find(item => item.title.toLowerCase() === flagTitles[id].toLowerCase());
  if (!file) throw new Error(`Wikimedia flag not found: ${flagTitles[id]}`);
  if (!creditsOnly) await target(file.thumburl || file.url, `photos/flags/${code}.png`);
  const meta=file.extmetadata || {};
  flagCredits.push(`- **${code}.png** — [${file.title}](https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.title).replaceAll('%20','_')}); автор: ${plain(meta.Artist?.value) || 'см. страницу файла'}; лицензия: ${plain(meta.LicenseShortName?.value) || 'см. страницу файла'}.`);
}

const emblemTitleList = Object.values(emblems).flat();
const emblemFiles = await metadata(emblemTitleList, 320);
for (const [id, titles] of Object.entries(emblems)) {
  const file = emblemFiles.find(item => titles.some(title => item.title.toLowerCase() === title.toLowerCase()));
  if (!file) throw new Error(`Wikimedia emblem not found: ${id} (${titles.join(' / ')})`);
  if (!creditsOnly) await target(file.thumburl || file.url, `photos/coats/${id.toLowerCase()}.png`);
  const meta = file.extmetadata || {};
  coatCredits.push(`- **${id.toLowerCase()}.png** — [${file.title}](https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.title).replaceAll('%20','_')}); автор: ${plain(meta.Artist?.value) || 'см. страницу файла'}; лицензия: ${plain(meta.LicenseShortName?.value) || 'см. страницу файла'}.`);
}

const oldPhotoCredits = await readFile('photos/CREDITS.md', 'utf8');
const oldCoatCredits = await readFile('photos/coats/CREDITS.md', 'utf8');
const photoBase = oldPhotoCredits.split('\n# Фотографии Северной Америки')[0].trimEnd();
const coatBase = oldCoatCredits.split('\n# Гербы и государственные эмблемы Северной Америки')[0].trimEnd();
await writeFile('photos/CREDITS.md', `${photoBase}\n\n${photoCredits.join('\n')}\n\n${flagCredits.join('\n')}\n`, 'utf8');
await writeFile('photos/coats/CREDITS.md', `${coatBase}\n\n${coatCredits.join('\n')}\n`, 'utf8');
console.log(`Downloaded ${photoRows.length} photos, ${Object.keys(iso).length} flags and ${Object.keys(emblems).length} national emblems.`);
