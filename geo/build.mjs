import {writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {geoAlbersUsa,geoPath,geoContains} from 'd3-geo';
import {feature,neighbors} from 'topojson-client';
import shapefile from 'shapefile';
import assert from 'node:assert/strict';

const topology=createRequire(import.meta.url)('us-atlas/states-10m.json');
const shapes=topology.objects.states.geometries.filter(g=>+g.id<=56 && +g.id!==11);
const borders=neighbors(shapes);
const projection=geoAlbersUsa().scale(1250).translate([500,315]);
const path=geoPath(projection).digits(1);
const places=(await shapefile.read('ne_10m_populated_places_simple.shp','ne_10m_populated_places_simple.dbf',{encoding:'utf-8'})).features;
const usa=places.filter(f=>f.properties.adm0_a3==='USA');
const round=p=>projection(p).map(x=>+x.toFixed(1));
const states=shapes.map((g,i)=>{
  const shape=feature(topology,g);
  const name=g.properties.name;
  const city=usa.find(f=>f.properties.featurecla==='Admin-1 capital' && geoContains(shape,f.geometry.coordinates));
  assert(city,name);
  const d=path(shape);
  assert(d && !d.includes('NaN'));
  return {name,capital:city.properties.name,center:path.centroid(shape).map(Math.round),xy:round(city.geometry.coordinates),d,
    adjacent:borders[i].map(j=>shapes[j].properties.name)};
}).sort((a,b)=>a.name.localeCompare(b.name,'en'));
assert.equal(new Set(states.map(s=>s.name)).size,50);
const roads=(await shapefile.read('ne_10m_roads.shp')).features.filter(f=>f.properties.sov_a3==='USA');
function road(indices,number,reverse=false){
  return indices.map(i=>{
    const f=roads[i];
    assert.equal(f.properties.name,number);
    assert.equal(f.geometry.type,'LineString');
    return path(reverse ? {...f.geometry,coordinates:[...f.geometry.coordinates].reverse()} : f);
  }).join('');
}
const routes=[
  {name:'Route 66',variant:'Chicago — Los Angeles',note:'От Великих озёр через прерии к Тихому океану. На карте только центры семи городов вдоль исторического коридора. Трасса менялась, проверенной линии в этом издании нет.',
   stops:['Chicago','Tulsa','Oklahoma City','Amarillo','Albuquerque','Flagstaff','Los Angeles'].map(name=>[name,...round(usa.find(f=>f.properties.name===name).geometry.coordinates)])},
  {name:'Pacific Coast Highway',variant:'Monterey — San Luis Obispo',note:'Прибрежный участок California 1 через Биг-Сур. Здесь дорога огибает склоны Санта-Лусии. Название поездки используется в широком смысле.',d:road([132,2528],'1')},
  {name:'Southwest Roads',variant:'Phoenix — Flagstaff — Holbrook',note:'Кураторская поездка из долины Финикса к плато Колорадо. По I-17 на север, затем по I-40 на восток через Уинслоу до Холбрука.',d:road([2432,2433,2437,1801],'17',true)+road([1723],'40',true)}
];
const capitals=Object.fromEntries(places.filter(f=>f.properties.featurecla==='Admin-0 capital' && 'USA CAN MEX GTM BLZ SLV HND NIC CRI PAN CUB BHS HTI DOM JAM TTO'.split(' ').includes(f.properties.adm0_a3)).map(f=>[f.properties.adm0_a3,f.geometry.coordinates]));
assert.equal(Object.keys(capitals).length,16);
writeFileSync('../america-data.js','const AMERICA='+JSON.stringify({states,routes,capitals})+';\n');
console.log(states.map(s=>s.name+' '+s.capital).join(', '));
