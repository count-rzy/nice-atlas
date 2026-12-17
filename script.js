const names = {europe:'Европа',asia:'Азия',america:'Северная Америка'};
const REGIONS = {
  america: [
    {name:'Канада, США и Мексика',ids:['CAN','USA','MEX'],key:'north'},
    {name:'Центральная Америка',ids:['BLZ','GTM','SLV','HND','NIC','CRI','PAN'],key:'isthmus'},
    {name:'Карибский регион',ids:['BHS','CUB','JAM','HTI','DOM','TTO'],key:'islands'}
  ],
  europe: [
    { name: 'Кавказ', ids: ['GEO', 'ARM', 'AZE'], key: 'caucasus' },
    { name: 'Пиренейский полуостров', ids: ['ESP', 'PRT', 'AND'], key: 'iberia' },
    { name: 'Центральная Европа', ids: ['FRA', 'CHE', 'ITA', 'DEU'], key: 'central' },
    { name: 'Славяне', ids: ['POL', 'UKR', 'MDA', 'SVK'], key: 'slavs' },
    { name: 'Скандинавы', ids: ['NOR', 'FIN', 'SWE'], key: 'scandinavia' },
    { name: 'Балканы', ids: ['GRC', 'SRB', 'BGR', 'MNE', 'MKD', 'ALB'], key: 'balkans' }
  ],
  asia: [
    { name: 'Восточная Азия', ids: ['CHN', 'KOR', 'JPN', 'TWN'], key: 'east-asia' },
    { name: 'Арабы', ids: ['SAU', 'ARE', 'OMN', 'JOR', 'IRQ', 'PSX'], key: 'arab-world' },
    { name: 'Юго-Восточная Азия', ids: ['THA', 'IDN', 'MYS', 'SGP', 'VNM', 'PHL'], key: 'southeast-asia' }
  ]
};

const COUNTRIES = {
  GEO: { name: 'Грузия', photo: 'georgia.jpg', flag: '🇬🇪', summary: 'Горы, долины и гостеприимство, которое остаётся в памяти.', fact: 'На небольшой территории встречаются заснеженные вершины Кавказа, старые города и черноморское побережье.' },
  ARM: { name: 'Армения', photo: 'armenia.jpg', flag: '🇦🇲', summary: 'Камень, солнце и многовековая история.', fact: 'Армения известна древними монастырями, горными ландшафтами, виноградниками и видом на Арарат.' },
  AZE: { name: 'Азербайджан', photo: 'azerbaijan.jpg', flag: '🇦🇿', summary: 'Город ветров и пейзажи у Каспийского моря.', fact: 'От старого Баку до горных деревень и полупустынь — здесь рядом существуют разные природные и городские миры.' },
  ESP: { name: 'Испания', photo: 'spain.jpg', flag: '🇪🇸', summary: 'Южный свет, архитектура и энергия улиц.', fact: 'Пиренеи, атлантический берег, Средиземное море и города с многослойной историей делают каждое путешествие разным.' },
  PRT: { name: 'Португалия', photo: 'portugal.jpg', flag: '🇵🇹', summary: 'Океанский воздух и города на холмах.', fact: 'Лиссабон, старые кварталы, плитка азулежу и Атлантика задают Португалии особенный ритм.' },
  AND: { name: 'Андорра', photo: 'andorra.jpg', summary: 'Горные долины и маленькие города среди Пиренеев.', fact: 'Андорра расположена между Испанией и Францией: здесь высокогорные тропы, каменные деревни и столица Андорра-ла-Велья.' },
  FRA: { name: 'Франция', photo: 'france.jpg', flag: '🇫🇷', summary: 'От шумных бульваров до тихих долин.', fact: 'Франция соединяет искусство, альпийские маршруты, виноградные регионы и побережья двух морей.' },
  CHE: { name: 'Швейцария', photo: 'switzerland.jpg', flag: '🇨🇭', summary: 'Горные озёра и дороги сквозь Альпы.', fact: 'Здесь на небольшом расстоянии меняются языки, города и пейзажи, а поезда проходят через высокогорные долины.' },
  ITA: { name: 'Италия', photo: 'italy.jpg', flag: '🇮🇹', summary: 'История и повседневная жизнь на одном маршруте.', fact: 'Античные улицы, Альпы, приморские города и острова складываются в удивительно разнообразную карту Италии.' },
  DEU: { name: 'Германия', photo: 'germany.jpg', flag: '🇩🇪', summary: 'От северных портов до предгорий Альп.', fact: 'У городов Германии свой характер, а между ними лежат леса, речные долины, замки и винные дороги.' },
  POL: { name: 'Польша', photo: 'poland.jpg', summary: 'Старинные города, леса и горные тропы.', fact: 'От Балтийского побережья до Татр Польша меняет ритм: средневековые площади уступают место озёрам, лесам и вершинам.' },
  UKR: { name: 'Украина', photo: 'ukraine.jpg', summary: 'Просторные ландшафты и города с сильным характером.', fact: 'Карпаты, старые улицы Львова, берега Днепра и степные горизонты складываются в разнообразную географию Украины.' },
  MDA: { name: 'Молдова', photo: 'moldova.jpg', summary: 'Мягкие холмы и тихие виноградные долины.', fact: 'В Молдове сельские пейзажи, виноградники и старые монастыри соседствуют с улицами Кишинёва.' },
  SVK: { name: 'Словакия', photo: 'slovakia.jpg', summary: 'Татры, замки и города на берегах Дуная.', fact: 'От Братиславы до Высоких Татр Словакия соединяет старые города, карпатские вершины и лесные долины.' },
  NOR: { name: 'Норвегия', photo: 'norway.jpg', summary: 'Фьорды, северный свет и дороги вдоль моря.', fact: 'Норвежское побережье изрезано фьордами; от прибрежных городов путь уходит к горам, ледникам и северным островам.' },
  FIN: { name: 'Финляндия', photo: 'finland.jpg', summary: 'Озёра и леса, в которых легко замедлиться.', fact: 'Тысячи озёр, хвойные леса, северная Лапландия и приморский Хельсинки задают стране спокойный ритм.' },
  SWE: { name: 'Швеция', photo: 'sweden.jpg', summary: 'Архипелаги, северные леса и города у воды.', fact: 'Шведские острова, озёра и лесные дороги ведут от южных городов к северным просторам.' },
  GRC: { name: 'Греция', photo: 'greece.jpg', summary: 'Белый камень, острова и море на горизонте.', fact: 'Античные памятники, горные деревни и сотни островов создают путешествие между историей и Эгейским морем.' },
  SRB: { name: 'Сербия', photo: 'serbia.jpg', summary: 'Речные города и зелёные балканские холмы.', fact: 'Белград стоит у слияния Савы и Дуная, а за городом начинаются монастыри, ущелья и горные маршруты.' },
  BGR: { name: 'Болгария', photo: 'bulgaria.jpg', summary: 'Горы, старые города и черноморский берег.', fact: 'Рильские горы, исторические кварталы и побережье Чёрного моря показывают разные стороны Болгарии.' },
  MNE: { name: 'Черногория', photo: 'montenegro.jpg', summary: 'Горы подступают вплотную к Адриатике.', fact: 'Которский залив, каменные улицы и горные национальные парки делают короткие расстояния удивительно насыщенными.' },
  MKD: { name: 'Северная Македония', photo: 'north-macedonia.jpg', summary: 'Озёра и горы в сердце Балкан.', fact: 'Охридское озеро, старые монастыри и горные долины открывают страну за пределами её столицы Скопье.' },
  ALB: { name: 'Албания', photo: 'albania.jpg', summary: 'Горные перевалы и бирюзовое Адриатическое море.', fact: 'Албанские Альпы, каменные кварталы Берата и морское побережье складываются в яркий балканский маршрут.' },
  CHN: { name: 'Китай', photo: 'china.jpg', flag: '🇨🇳', summary: 'Огромная страна с множеством разных пейзажей.', fact: 'Горные цепи, древние города и современные мегаполисы открывают разные стороны многовековой культуры.' },
  KOR: { name: 'Южная Корея', photo: 'south-korea.jpg', flag: '🇰🇷', summary: 'Старинные дворцы в ритме нового времени.', fact: 'В Сеуле, горных национальных парках и на острове Чеджу древние традиции соседствуют с современной жизнью.' },
  JPN: { name: 'Япония', photo: 'japan.jpg', flag: '🇯🇵', summary: 'Тишина сада и энергия большого города.', fact: 'От Фудзи и старых храмов до неоновых улиц — сезоны и традиции задают Японии особый ритм.' },
  TWN: { name: 'Тайвань', photo: 'taiwan.jpg', summary: 'Горные озёра, чайные холмы и живые города.', fact: 'Озеро Жиюэтань, горные леса и улицы Тайбэя показывают, как близко здесь соседствуют природа и городская жизнь.' },
  SAU: { name: 'Саудовская Аравия', photo: 'saudi-arabia.jpg', summary: 'Песчаные пространства и скалы древней Аль-Улы.', fact: 'От Красного моря до пустыни Руб-эль-Хали страна соединяет исторические оазисы, горы и быстро меняющиеся города.' },
  ARE: { name: 'ОАЭ', photo: 'uae.jpg', summary: 'Городские силуэты на берегу Персидского залива.', fact: 'Дубай и Абу-Даби известны современной архитектурой, а за городами начинаются дюны, горы и мангровые заросли.' },
  OMN: { name: 'Оман', photo: 'oman.jpg', summary: 'Каньоны, оазисы и побережье Аравийского моря.', fact: 'Вади, горные дороги и старые порты делают Оман одним из самых разнообразных ландшафтов Аравийского полуострова.' },
  JOR: { name: 'Иордания', photo: 'jordan.jpg', summary: 'Розовые скалы Петры и простор пустыни.', fact: 'Петра, Вади-Рам и берега Мёртвого моря показывают разные стороны Иордании на коротком маршруте.' },
  IRQ: { name: 'Ирак', photo: 'iraq.jpg', summary: 'Древние города между Тигром и Евфратом.', fact: 'Багдад, цитадель Эрбиля и южные болотные земли напоминают о долгой истории региона и его разных природных зонах.' },
  PSX: { name: 'Палестина', photo: 'palestine.jpg', summary: 'Каменные долины и города с многослойной историей.', fact: 'Вади-Кельт проходит через холмы Западного берега; на карте также показан сектор Газа. В UNData Восточный Иерусалим указан как столица по сведениям Государства Палестина.' },
  THA: { name: 'Таиланд', photo: 'thailand.jpg', summary: 'Острова, храмы и тропические берега.', fact: 'От шумного Бангкока до известняковых скал и северных гор пейзажи Таиланда меняются вместе с ритмом путешествия.' },
  IDN: { name: 'Индонезия', photo: 'indonesia.jpg', summary: 'Острова, вулканы и зелёные рисовые террасы.', fact: 'Огромный архипелаг объединяет разные культуры и ландшафты: от Явы и Бали до островов восточной части страны.' },
  MYS: { name: 'Малайзия', photo: 'malaysia.jpg', summary: 'Тропические леса и горные плато.', fact: 'На полуострове и острове Борнео соседствуют мегаполисы, чайные холмы, дождевые леса и морское побережье.' },
  SGP: { name: 'Сингапур', photo: 'singapore.jpg', summary: 'Сады и городские огни у экватора.', fact: 'На небольшом острове рядом существуют зелёные парки, исторические кварталы, современная архитектура и оживлённая гавань.' },
  VNM: { name: 'Вьетнам', photo: 'vietnam.jpg', summary: 'Известняковые острова и рисовые долины.', fact: 'От северной бухты Халонг до южной дельты Меконга Вьетнам раскрывается через воду, горы и живые города.' },
  PHL: { name: 'Филиппины', photo: 'philippines.jpg', summary: 'Бирюзовые бухты и тысячи островов.', fact: 'Палаван, вулканические ландшафты и оживлённая Манила показывают островную страну с очень разным характером.' },
  CAN: { name: 'Канада', photo: 'canada.jpg', capital: 'Оттава', summary: 'Северные леса и озёра тянутся от Атлантики до Тихого океана.', fact: 'Канада омывается Атлантическим, Тихим и Северным Ледовитым океанами. В её крупных городах, от Монреаля до Ванкувера, соседствуют разные языковые и культурные традиции.' },
  USA: { name: 'Соединённые Штаты Америки', photo: 'united-states.jpg', capital: 'Вашингтон', summary: 'От арктических берегов Аляски до тропических островов Гавайев.', fact: 'Территория США включает горные цепи, пустыни, Великие равнины и два океанских побережья. Вашингтон расположен на реке Потомак; отдельное путешествие America on Paper остаётся посвящено дорожному атласу страны.', emblemLabel: 'ГОСУДАРСТВЕННАЯ ПЕЧАТЬ' },
  MEX: { name: 'Мексика', photo: 'mexico.jpg', capital: 'Мехико', summary: 'Высокие плато соединяют вулканические вершины с двумя морскими побережьями.', fact: 'Мексика выходит к Тихому океану и Мексиканскому заливу, а её центральное плато окружено горными хребтами. В Мехико сохранились следы столицы ацтеков Теночтитлана рядом с архитектурой колониального и современного города.' },
  BLZ: { name: 'Белиз', photo: 'belize.jpg', capital: 'Бельмопан', summary: 'Коралловые рифы и тропические леса встречаются у карибского берега.', fact: 'У побережья Белиза расположен Белизский барьерный риф — часть Мезоамериканской рифовой системы. Внутри страны леса и реки соседствуют с археологическими памятниками майя, включая Караколь и Алтун-Ха.' },
  GTM: { name: 'Гватемала', photo: 'guatemala.jpg', capital: 'Гватемала', summary: 'Вулканические вершины поднимаются над высокогорными городами и лесами Петена.', fact: 'На севере Гватемалы находится Тикаль — один из крупнейших археологических комплексов цивилизации майя. Озеро Атитлан лежит в вулканической котловине, а столица расположена в горной долине на юге страны.' },
  SLV: { name: 'Сальвадор', photo: 'el-salvador.jpg', capital: 'Сан-Сальвадор', summary: 'Вулканическая гряда спускается от высокогорий к тихоокеанскому берегу.', fact: 'Сальвадор — самая маленькая по площади страна Центральной Америки и единственная в регионе без карибского побережья. Вулкан Санта-Ана возвышается над озером Коатепеке, а столица находится у подножия вулкана Сан-Сальвадор.' },
  HND: { name: 'Гондурас', photo: 'honduras.jpg', capital: 'Тегусигальпа', summary: 'Горные хребты и леса выходят к Карибскому морю и заливу Фонсека.', fact: 'Большая часть Гондураса покрыта горами; на карибском побережье лежат острова Ислас-де-ла-Баия и коралловые рифы. Руины Копана на западе страны сохраняют резные стелы и площади древнего города майя.' },
  NIC: { name: 'Никарагуа', photo: 'nicaragua.jpg', capital: 'Манагуа', summary: 'Большие озёра и вулканы задают ритм самой крупной стране Центральной Америки.', fact: 'Озеро Никарагуа — крупнейшее пресноводное озеро Центральной Америки; в нём находится вулканический остров Ометепе. Тихоокеанская низменность страны отмечена вулканами, тогда как восток выходит к Карибскому морю.' },
  CRI: { name: 'Коста-Рика', photo: 'costa-rica.jpg', capital: 'Сан-Хосе', summary: 'Вулканические хребты разделяют два берега и густые тропические леса.', fact: 'Коста-Рика омывается Тихим океаном и Карибским морем; на её территории находятся действующие вулканы и облачные леса. Национальный парк Корковадо защищает значительную часть тропических лесов полуострова Оса.' },
  PAN: { name: 'Панама', photo: 'panama.jpg', capital: 'Панама', summary: 'Узкий перешеек связывает два океана сквозь горы и тропические леса.', fact: 'Панамский канал соединяет Карибское море с Тихим океаном и пересекает водораздел континентального перешейка. Столица Панама соседствует с историческим районом Каско-Вьехо и тропическим национальным парком Метрополитано.' },
  BHS: { name: 'Багамы', photo: 'bahamas.jpg', capital: 'Нассау', summary: 'Низкие коралловые острова рассыпаны по прозрачным водам Атлантики.', fact: 'Багамы — архипелаг из сотен островов и тысяч мелких рифов к юго-востоку от Флориды. Нассау расположен на острове Нью-Провиденс, а самая высокая точка страны на острове Кэт достигает всего около 63 метров.' },
  CUB: { name: 'Куба', photo: 'cuba.jpg', capital: 'Гавана', summary: 'Длинный остров протянулся между Мексиканским заливом и Карибским морем.', fact: 'Куба — крупнейший остров Карибского моря; её береговая линия включает заливы, рифы и множество небольших островов. Старая Гавана и её укрепления входят в список Всемирного наследия ЮНЕСКО.' },
  JAM: { name: 'Ямайка', photo: 'jamaica.jpg', capital: 'Кингстон', summary: 'Зелёные Голубые горы поднимаются над южными бухтами острова.', fact: 'Ямайка лежит к югу от Кубы; её центральный горный хребет включает Голубые горы высотой более 2 000 метров. Столица Кингстон расположена у одноимённой гавани на юго-восточном побережье.' },
  HTI: { name: 'Гаити', photo: 'haiti.jpg', capital: 'Порт-о-Пренс', summary: 'Горные полуострова обрамляют заливы и равнины западной части Эспаньолы.', fact: 'Гаити занимает западную часть острова Эспаньола, а Доминиканская Республика — восточную. Цитадель Лаферьер и дворец Сан-Суси связаны с историей первой независимой республики Латинской Америки.' },
  DOM: { name: 'Доминиканская Республика', photo: 'dominican-republic.jpg', capital: 'Санто-Доминго', summary: 'Горные хребты, сухие долины и тропические берега занимают восток Эспаньолы.', fact: 'В Доминиканской Республике находится Пико-Дуарте — высочайшая вершина Карибского региона. Санто-Доминго основан в конце XV века; его колониальный район включает старейшие европейские постройки Америки.' },
  TTO: { name: 'Тринидад и Тобаго', photo: 'trinidad-and-tobago.jpg', capital: 'Порт-оф-Спейн', summary: 'Два острова у края Карибского моря хранят мангровые лагуны и горные леса.', fact: 'Тринидад лежит у северо-восточного побережья Венесуэлы, а меньший остров Тобаго расположен севернее. В заливе Пария находится столица Порт-оф-Спейн; на Тринидаде сохранились леса хребта Нортерн-Рейндж и мангровые болота Карони.' }
};

const PHOTO_SOURCE = {
  GEO: 'The Greater Caucasus Mountains in Georgia.jpg',
  ARM: 'Khor Virap Monastery and Mount Ararat, Armenia.jpg',
  AZE: 'Baku banner Old City panorama.jpg',
  ESP: 'Alhambra evening panorama Mirador San Nicolas sRGB-1.jpg',
  PRT: 'Panorama with Nossa Senhora da Penha de França Convent at sunrise, Lisbon, Portugal julesvernex2.jpg',
  AND: 'Andorra2008.JPG',
  FRA: 'Panorama of Paris city from Montmartre.jpg',
  CHE: 'Landscape Arnisee-region.JPG',
  ITA: 'Amalfi Coast, Italy Panoramic.jpg',
  DEU: 'Neuschwanstein Castle 2024-02.jpg',
  POL: 'Winter in Tatry Mountains - Poland.jpg',
  UKR: 'Морозний ранок над Яремчею.jpg',
  MDA: 'Orhei Vechi 08.JPG',
  SVK: 'Strbske Pleso - Mountains 2.jpg',
  NOR: 'Geirangerfjord from Ørnesvingen, 2013 June.jpg',
  FIN: 'Bisajärvi in evening light from the southwest in Sipoonkorpi, Vantaa, Finland, 2021 May.jpg',
  SWE: 'Typhical landscape of Stockholm archipelago, Fjärdlång, Stockholm (Sweden) - panoramio.jpg',
  GRC: 'Santorin (GR), Ia -- 2017 -- 2698.jpg',
  SRB: 'Nacionalni Park Tara - NP04.jpg',
  BGR: 'Chepino Valley Landscape.jpg',
  MNE: 'Kotor and Boka kotorska - view from city wall.jpg',
  MKD: 'Vista de Ohrid, Macedonia, 2014-04-17, DD 52.JPG',
  ALB: '2024-10-14 Valbona Valley 5.jpg',
  CHN: 'Landscape - Great Wall of China at Jiankou.jpg',
  KOR: 'Panoramic view of Hyangwonjeong Pavilion in its pond at Gyeongbokgung Palace with blue sky in Seoul.jpg',
  JPN: 'Mount Fuji and Fog over Lake Yamanaka.jpg',
  TWN: 'Sun Moon Lake, Taiwan.jpg',
  SAU: 'Landscape at al-Ula, Saudi Arabia (1).jpg',
  ARE: 'Dubai skyline unsplash.jpg',
  OMN: 'Wadi Shab, Oman.jpg',
  JOR: 'Al-Khazneh (The Treasury) 2, Petra, Jordan.jpg',
  IRQ: 'Panorama view of the Erbil Citadel, Erbil Governorate, Iraqi Kurdistan.jpg',
  PSX: "Palestine, Wadi Qelt, (Landscape with St. George's Monastery)(10).jpg",
  THA: 'Playa Maya, Ko Phi Phi, Tailandia, 2013-08-19, DD 13.JPG',
  IDN: 'Rice terraces, Ubud, Bali.jpg',
  MYS: 'Cameron Bharat Tea Plantation, Cameron Highlands, Malaysia, 20250829 1432 4034.jpg',
  SGP: 'Gardens by the Bay, Marina Bay, Singapur, 2023-08-19, DD 14-16 HDR.jpg',
  VNM: 'Hạ Long Bay Panorama, Vietnam.jpg',
  PHL: 'El Nido Bay, Island lagoon, Tropical lagoon, Palawan, Philippines.jpg',
  CAN: 'Moraine Lake.jpg', USA: 'Grand canyon of the Yellowstone.jpg', MEX: 'Chichen-Itza.jpg',
  BLZ: 'The Great Blue Hole in Belize (Copernicus 2024-04-14).jpg', GTM: 'Tikal - Guatemala, Guatemala.jpg', SLV: 'Laguna cratérica del Volcán de Santa Ana - El Salvador.jpg', HND: 'Copanruinas.jpg',
  NIC: 'Ometepe01.JPG', CRI: 'Arenal volcano. Costa Rica.jpg', PAN: 'Panama Canal, view from Miraflores Locks 2019-10-24-1.jpg',
  BHS: 'Nassau, Bahamas aerial view.jpg', CUB: 'Malecon Havana.JPG', JAM: 'Blue Mountains, Jamaica.jpg', HTI: 'Citadelle Laferrière Aerial View.jpg',
  DOM: 'Los Haitises.jpg', TTO: 'Maracas Bay, Trinidad.jpg'
};
const FLAG_CODE = { GEO:'ge', ARM:'am', AZE:'az', ESP:'es', PRT:'pt', AND:'ad', FRA:'fr', CHE:'ch', ITA:'it', DEU:'de', POL:'pl', UKR:'ua', MDA:'md', SVK:'sk', NOR:'no', FIN:'fi', SWE:'se', GRC:'gr', SRB:'rs', BGR:'bg', MNE:'me', MKD:'mk', ALB:'al', CHN:'cn', KOR:'kr', JPN:'jp', TWN:'tw', SAU:'sa', ARE:'ae', OMN:'om', JOR:'jo', IRQ:'iq', PSX:'ps', THA:'th', IDN:'id', MYS:'my', SGP:'sg', VNM:'vn', PHL:'ph', CAN:'ca', USA:'us', MEX:'mx', BLZ:'bz', GTM:'gt', SLV:'sv', HND:'hn', NIC:'ni', CRI:'cr', PAN:'pa', BHS:'bs', CUB:'cu', JAM:'jm', HTI:'ht', DOM:'do', TTO:'tt' };
const COAT_SOURCE = {
  GEO:'Greater coat of arms of Georgia.svg', ARM:'Coat of arms of Armenia.svg', AZE:'Emblem of Azerbaijan.svg', ESP:'Escudo de España (mazonado).svg', PRT:'Coat of arms of Portugal.svg', AND:'Coat of arms of Andorra.svg', FRA:'Arms of the French Republic.svg', CHE:'Coat of Arms of Switzerland (Pantone).svg', ITA:'Emblem of Italy.svg', DEU:'Coat of arms of Germany.svg', POL:'Coat of arms of Poland-official.svg', UKR:'Lesser Coat of Arms of Ukraine.svg', MDA:'Coat of arms of Moldova.svg', SVK:'Coat of arms of Slovakia.svg', NOR:'Coat of arms of Norway.svg', FIN:'Coat of arms of Finland.svg', SWE:'Coat of arms of Sweden.svg', GRC:'Coat of arms of Greece.svg', SRB:'Coat of arms of Serbia.svg', BGR:'Coat of arms of Bulgaria.svg', MNE:'Coat of arms of Montenegro.svg', MKD:'Coat of arms of North Macedonia.svg', ALB:'Coat of arms of Albania.svg', CHN:'National Emblem of the People’s Republic of China.svg', KOR:'Emblem of South Korea.svg', JPN:'Imperial Seal of Japan.svg', TWN:'National Emblem of the Republic of China.svg', SAU:'Emblem of Saudi Arabia.svg', ARE:'Emblem of the United Arab Emirates.svg', OMN:'National emblem of Oman.svg', JOR:'Coat of arms of Jordan.svg', IRQ:'Coat of arms of Iraq.svg', PSX:'Coat of arms of Palestine (official).svg', THA:'Emblem of Thailand.svg', IDN:'National emblem of Indonesia Garuda Pancasila.svg', MYS:'Coat of arms of Malaysia.svg', SGP:'Coat of arms of Singapore.svg', VNM:'Emblem of Vietnam.svg', PHL:'Coat of arms of the Philippines.svg',
  CAN:'Coat of arms of Canada.svg', USA:'Great Seal of the United States (obverse).svg', MEX:'Coat of arms of Mexico.svg', BLZ:'Coat of arms of Belize.svg', GTM:'Coat of arms of Guatemala.svg', SLV:'Coat of arms of El Salvador.svg', HND:'Coat of arms of Honduras.svg', NIC:'Coat of arms of Nicaragua.svg', CRI:'Coat of arms of Costa Rica.svg', PAN:'Coat of arms of Panama.svg', BHS:'Coat of arms of the Bahamas.svg', CUB:'Coat of arms of Cuba.svg', JAM:'Coat of arms of Jamaica.svg', HTI:'Coat of arms of Haiti.svg', DOM:'Coat of arms of the Dominican Republic.svg', TTO:'Coat of arms of Trinidad and Tobago.svg'
};

const owner = new Map();
for (const [key, regions] of Object.entries(REGIONS)) {
  for (const region of regions) for (const id of region.ids) owner.set(id,key);
}
const WORLD_VIEW = [-60,-35,3720,1540];
const REGION_FOCUS = {
  north: [-180,15,-50,84], isthmus: [-93,7,-77,19], islands: [-86,9,-60,28],
  caucasus: [39, 36, 52, 45],
  iberia: [-12, 34, 6, 46],
  central: [-12, 35, 20, 57],
  slavs: [13, 44, 42, 56],
  scandinavia: [3, 54, 33, 72],
  balkans: [18, 34, 30, 47],
  'east-asia': [72, 14, 148, 56],
  'arab-world': [33, 12, 64, 38],
  'southeast-asia': [92, -12, 143, 25]
};
// Coordinates from Natural Earth's populated places layer (Admin-0 capitals).
const CAPITALS = {
  GEO: { name: 'Тбилиси', point: [44.78885, 41.726956], side: 'left', shift: -16 },
  ARM: { name: 'Ереван', point: [44.511606, 40.183097], side: 'left', shift: 16 },
  AZE: { name: 'Баку', point: [49.860271, 40.397218], side: 'right' },
  ESP: { name: 'Мадрид', point: [-3.685297, 40.401972], side: 'right' },
  PRT: { name: 'Лиссабон', point: [-9.146812, 38.724669], side: 'left' },
  AND: { name: 'Андорра-ла-Велья', point: [1.52109, 42.50779], side: 'right' },
  FRA: { name: 'Париж', point: [2.352992, 48.858092], side: 'left' },
  CHE: { name: 'Берн', point: [7.466976, 46.916683], side: 'right' },
  ITA: { name: 'Рим', point: [12.481313, 41.897902], side: 'right' },
  DEU: { name: 'Берлин', point: [13.399603, 52.523764], side: 'right' },
  POL: { name: 'Варшава', point: [21.005347, 52.230872], side: 'left' },
  UKR: { name: 'Киев', point: [30.514682, 50.435313], side: 'right' },
  MDA: { name: 'Кишинёв', point: [28.857711, 47.005024], side: 'left' },
  SVK: { name: 'Братислава', point: [17.146572, 48.134041], side: 'right' },
  NOR: { name: 'Осло', point: [10.748033, 59.918636], side: 'left' },
  FIN: { name: 'Хельсинки', point: [24.932457, 60.163804], side: 'right' },
  SWE: { name: 'Стокгольм', point: [18.0663, 59.324127], side: 'left' },
  GRC: { name: 'Афины', point: [23.731375, 37.985272], side: 'left' },
  SRB: { name: 'Белград', point: [20.466045, 44.820591], side: 'left' },
  BGR: { name: 'София', point: [23.314708, 42.685295], side: 'right' },
  MNE: { name: 'Подгорица', point: [19.266307, 42.465972], side: 'left' },
  MKD: { name: 'Скопье', point: [21.433461, 42.000006], side: 'right', shift: 18 },
  ALB: { name: 'Тирана', point: [19.809132, 41.370934], side: 'left', shift: 18 },
  CHN: { name: 'Пекин', point: [116.394201, 39.90172], side: 'left' },
  KOR: { name: 'Сеул', point: [126.997785, 37.568295], side: 'right' },
  JPN: { name: 'Токио', point: [139.749462, 35.686963], side: 'right' },
  TWN: { name: 'Тайбэй', point: [121.5654, 25.0330], side: 'right' },
  SAU: { name: 'Эр-Рияд', point: [46.720487, 24.634497], side: 'left' },
  ARE: { name: 'Абу-Даби', point: [54.366593, 24.466684], side: 'left' },
  OMN: { name: 'Маскат', point: [58.378311, 23.585179], side: 'right' },
  JOR: { name: 'Амман', point: [35.931354, 31.951971], side: 'left' },
  IRQ: { name: 'Багдад', point: [44.391923, 33.340594], side: 'right' },
  PSX: { name: 'Восточный Иерусалим', point: [35.235, 31.780], side: 'left', shift: 18 },
  THA: { name: 'Бангкок', point: [100.514699, 13.751945], side: 'left' },
  IDN: { name: 'Джакарта', point: [106.827492, -6.172472], side: 'left' },
  MYS: { name: 'Куала-Лумпур', point: [101.688699, 3.139797], side: 'right' },
  SGP: { name: 'Сингапур', point: [103.853875, 1.294979], side: 'right', shift: 18 },
  VNM: { name: 'Ханой', point: [105.848068, 21.035273], side: 'right' },
  PHL: { name: 'Манила', point: [120.980271, 14.606105], side: 'right' }
};
const state = { continent: null, region: null, country: null, hoverRegion: null, hoverCountry: null };
const app = document.getElementById('app');
const worldMap = document.getElementById('mapWorld');
const america = {
  CAN:['Канада','Оттава','Три океана омывают берега Канады.','left',-16],
  USA:['США','Вашингтон','America on Paper','right',14],
  MEX:['Мексика','Мехико','Между Калифорнийским заливом и Тихим океаном вытянулся полуостров Нижняя Калифорния.'],
  BLZ:['Белиз','Бельмопан','Барьерный риф тянется вдоль карибского берега Белиза.','right',-28],
  GTM:['Гватемала','Гватемала','На севере страны среди лесов Петена находится город майя Тикаль.','left',-24],
  SLV:['Сальвадор','Сан-Сальвадор','Всё морское побережье страны выходит к Тихому океану.','left',10],
  HND:['Гондурас','Тегусигальпа','На юге страна выходит к заливу Фонсека.'],
  NIC:['Никарагуа','Манагуа','К югу от столицы лежит озеро Никарагуа.','right',19],
  CRI:['Коста-Рика','Сан-Хосе','За горными хребтами Центральной долины лежат два побережья.','left',22],
  PAN:['Панама','Панама','Панамский канал соединяет Атлантический и Тихий океаны.','right',25],
  BHS:['Багамы','Нассау','Столица находится на острове Нью-Провиденс.'],
  CUB:['Куба','Гавана','Гавана выросла вокруг бухты на северном берегу Кубы.','left'],
  JAM:['Ямайка','Кингстон','Голубые горы поднимаются к востоку от столицы.','left',20],
  HTI:['Гаити','Порт-о-Пренс','Страна занимает западную часть острова Гаити.','left',-13],
  DOM:['Доминиканская Республика','Санто-Доминго','На востоке острова Гаити река Осама впадает в Карибское море.'],
  TTO:['Тринидад и Тобаго','Порт-оф-Спейн','Тринидад отделён от Венесуэлы заливом Пария.','left']
};
for (const [id,[name,capital,fact,side='right',shift=0]] of Object.entries(america)) {
  CAPITALS[id]={name:capital,point:AMERICA.capitals[id],side,shift};
}
function frameFeatures(ids) {
  const bounds = MAP_DATA.filter(f => ids.includes(f.id)).map(f => featureBounds(f, [-180,-90,180,90]));
  const [x,y,right,bottom] = [0,1,2,3].map(i => (i<2 ? Math.min : Math.max)(...bounds.map(b=>b[i])));
  const pad = Math.max(10, Math.max(right-x,bottom-y)*.065);
  return [x-pad,y-pad,right-x+2*pad,bottom-y+2*pad];
}
const CONTINENT_VIEW = Object.fromEntries(Object.entries(REGIONS).map(([key,groups]) =>
  [key,frameFeatures(groups.flatMap(group=>group.ids))]));
const selection = document.getElementById('selection');
const selectionList = document.getElementById('selectionList');
const detail = document.getElementById('detail');
let detailCloseTimer = null;
const tooltip = document.createElement('div');
tooltip.className = 'map-tooltip';
tooltip.hidden = true;
document.querySelector('.map-area').append(tooltip);

function project(point) { return [(point[0] + 180) * 10, (90 - point[1]) * 10]; }
function formatCoordinates(lon, lat) {
  const format = (value, positive, negative) => {
    const minutes = Math.round(Math.abs(value) * 60);
    return `${String(Math.floor(minutes / 60)).padStart(2, '0')}° ${String(minutes % 60).padStart(2, '0')}′ ${value < 0 ? negative : positive}`;
  };
  return `${format(lat, 'N', 'S')} · ${format(lon, 'E', 'W')}`;
}
function continentCoordinates(continent) {
  const [x, y, width, height] = CONTINENT_VIEW[continent];
  return formatCoordinates((x + width / 2) / 10 - 180, 90 - (y + height / 2) / 10);
}

function ringPath(ring) { return ring.map((point, index) => { const [x,y] = project(point); return `${index ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; }).join('') + 'Z'; }
function geometryPath(geometry) {
  const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
  return polygons.map(polygon => polygon.map(ringPath).join('')).join('');
}
function featureBounds(feature, focus) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  const visit = value => {
    if (typeof value[0] === 'number') {
      const [lon, lat] = value;
      if (lon < focus[0] || lon > focus[2] || lat < focus[1] || lat > focus[3]) return;
      const [x,y] = project(value);
      minX = Math.min(minX,x); maxX = Math.max(maxX,x);
      minY = Math.min(minY,y); maxY = Math.max(maxY,y);
    }
    else value.forEach(visit);
  };
  visit(feature.geometry.coordinates);
  return [minX,minY,maxX,maxY];
}
function viewForRegion(region) {
  const [x,y,w,h] = frameFeatures(region.ids);
  if(region.key==="caucasus") return [x,y,w,h];
  const width = Math.max(w,250);
  const height = Math.max(h,190);
  return [x+(w-width)/2,y+(h-height)/2,width,height];
}
function animateViewBox(svg, target, onComplete) {
  const current = svg.viewBox.baseVal;
  const start = [current.x,current.y,current.width,current.height];
  if (svg._animation) cancelAnimationFrame(svg._animation);
  svg._animation=null;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || start.every((value,index) => Math.abs(value-target[index]) < .01)) {
    svg.setAttribute('viewBox', target.join(' '));
    onComplete?.();
    return;
  }
  const began = performance.now();
  function frame(now) {
    const progress = Math.min((now-began)/760,1);
    const eased = .5-Math.cos(Math.PI*progress)/2;
    const value = start.map((v,i) => v+(target[i]-v)*eased);
    svg.setAttribute('viewBox',value.join(' '));
    if (progress<1) svg._animation = requestAnimationFrame(frame);
    else { svg._animation = null; onComplete?.(); }
  }
  svg._animation = requestAnimationFrame(frame);
}
function createCapitalMarker(id) {
  const capital = CAPITALS[id];
  const marker = document.createElementNS('http://www.w3.org/2000/svg','g');
  const [x,y] = project(capital.point);
  marker.setAttribute('transform',`translate(${x} ${y})`);
  marker.setAttribute('class','capital-marker');
  marker.setAttribute('role','button');
  marker.setAttribute('aria-label',`${capital.name} — столица страны ${COUNTRIES[id].name}. Открыть страну`);
  marker.setAttribute('aria-hidden','true');
  marker.setAttribute('tabindex','-1');
  marker.dataset.id = id;
  marker.innerHTML = '<circle class="capital-ring"></circle><circle class="capital-dot"></circle><rect class="capital-label-bg"></rect><text class="capital-name"></text>';
  marker.querySelector('.capital-name').textContent = capital.name;
  marker.addEventListener('click',event => { event.stopPropagation(); if (state.region !== null && REGIONS[state.continent][state.region].ids.includes(id)) showCountry(id); });
  marker.addEventListener('mouseenter',() => setHoverCountry(id));
  marker.addEventListener('mouseleave',clearHover);
  marker.addEventListener('focus',() => setHoverCountry(id));
  marker.addEventListener('blur',clearHover);
  return marker;
}
function sizeCapitalMarkers(svg, viewWidth) {
  const rect = svg.getBoundingClientRect();
  const mapRect = rect;
  const unit = Math.max(viewWidth / Math.max(rect.width,1), svg.viewBox.baseVal.height / Math.max(rect.height,1));
  svg.querySelectorAll('.capital-marker').forEach(marker => {
    const capital = CAPITALS[marker.dataset.id];
    const labelPixels = capital.name.length*6.8+20;
    const labelWidth = labelPixels*unit;
    const position = svg.createSVGPoint();
    [position.x,position.y] = project(capital.point);
    const screenX = position.matrixTransform(svg.getScreenCTM()).x;
    let side = capital.side;
    if (side === 'right' && screenX+labelPixels+21 > mapRect.right) side = 'left';
    else if (side === 'left' && screenX-labelPixels-21 < mapRect.left) side = 'right';
    const preferred = side === 'left' ? -labelWidth-13*unit : 13*unit;
    const x = Math.max(mapRect.left+6-screenX,Math.min(preferred/unit,mapRect.right-6-screenX-labelPixels))*unit;
    const shift = (capital.shift || 0)*unit;
    marker.querySelector('.capital-ring').setAttribute('r',11*unit);
    marker.querySelector('.capital-dot').setAttribute('r',4.5*unit);
    const rect = marker.querySelector('.capital-label-bg');
    rect.setAttribute('x',x); rect.setAttribute('y',(-12*unit)+shift);
    rect.setAttribute('width',labelWidth); rect.setAttribute('height',24*unit);
    const text = marker.querySelector('.capital-name');
    text.setAttribute('x',x+10*unit); text.setAttribute('y',4*unit+shift);
    text.setAttribute('font-size',11*unit);
  });
}
function hideCapitals() {
  document.getElementById('capitalLegend').hidden = true;
  [worldMap].forEach(svg => {
    svg.classList.remove('has-capitals');
    svg.querySelectorAll('.capital-marker').forEach(marker => {
      marker.classList.remove('is-visible','is-emphasized');
      marker.setAttribute('aria-hidden','true');
      marker.setAttribute('tabindex','-1');
    });
  });
}
function showCapitals(svg, region, viewWidth) {
  document.getElementById("capitalLegend").hidden = false;
  sizeCapitalMarkers(svg,viewWidth);
  svg.querySelectorAll('.capital-marker').forEach(marker => {
    const visible = region.ids.includes(marker.dataset.id);
    marker.classList.toggle('is-visible',visible);
    marker.style.setProperty('--marker-delay',`${region.ids.indexOf(marker.dataset.id)*75}ms`);
    marker.setAttribute('aria-hidden',String(!visible));
    marker.setAttribute('tabindex',visible ? '0' : '-1');
  });
  // Keep names legible where several capitals share a narrow mobile viewport.
  const area=svg.getBoundingClientRect();
  const occupied=[];
  for(const marker of svg.querySelectorAll('.capital-marker.is-visible')){
    const box=marker.querySelector('rect');
    const label=marker.querySelector('text');
    const y=Number(box.getAttribute('y'));
    const baseline=Number(label.getAttribute('y'));
    const unit=Number(box.getAttribute('height'))/24;
    for(const offset of [0,-27,27,-54,54,-81,81,-108,108,-135,135,-162,162]){
      box.setAttribute('y',y+offset*unit);
      label.setAttribute('y',baseline+offset*unit);
      const b=box.getBoundingClientRect();
      if(b.top>=area.top && b.bottom<=area.bottom && !occupied.some(a=>a.left<b.right && b.left<a.right && a.top<b.bottom && b.top<a.bottom)){
        occupied.push(b);
        break;
      }
    }
  }
  svg.classList.add('has-capitals');
  document.getElementById('capitalLegend').hidden = false;
}
function renderMaps() {
    const svg = worldMap;
    svg.setAttribute('viewBox',WORLD_VIEW.join(' '));
    const fragment = document.createDocumentFragment();
    MAP_DATA.forEach(feature => {
      const path = document.createElementNS('http://www.w3.org/2000/svg','path');
      path.setAttribute('d',geometryPath(feature.geometry));
      path.setAttribute('fill-rule','evenodd');
      path.setAttribute('class','country-path');
      path.dataset.id = feature.id;

      path.addEventListener('click',() => {
        if (state.continent) countryPathClick(feature.id);
        else if (owner.has(feature.id)) chooseContinent(owner.get(feature.id));
      });
      path.addEventListener('mouseenter',event => countryPathEnter(event,feature.id));
      path.addEventListener('mousemove',moveTooltip);
      path.addEventListener('mouseleave',() => { tooltip.hidden = true; clearHover(); });
      fragment.append(path);
    });
    svg.append(fragment);
    const capitalLayer = document.createElementNS('http://www.w3.org/2000/svg','g');
    capitalLayer.setAttribute('class','capital-layer');
    const ids = Object.values(REGIONS).flatMap(regions => regions.flatMap(region => region.ids));
    ids.forEach(id => capitalLayer.append(createCapitalMarker(id)));
    svg.append(capitalLayer);
}
function setIntro(section,eyebrow,title,description,instruction) {
  document.getElementById('sectionNo').textContent = section;
  document.getElementById('eyebrow').textContent = eyebrow;
  document.getElementById('headline').innerHTML = title;
  document.getElementById('introDescription').textContent = description;
  document.getElementById('instruction').textContent = instruction;
  const content = document.querySelector('.intro-content');
  content.classList.remove('is-changing');
  void content.offsetWidth;
  content.classList.add('is-changing');
}
function updateMapClasses() {
  const region = state.region === null ? null : REGIONS[state.continent][state.region];
  const allTargets = state.continent ? REGIONS[state.continent].flatMap(item => item.ids) : [];
  document.querySelectorAll('.country-path').forEach(path => {
    const id = path.dataset.id;
    const isTarget = region ? region.ids.includes(id) : allTargets.includes(id);
    path.classList.toggle('is-target',isTarget);
    path.classList.toggle('is-dimmed',Boolean(state.continent) && !isTarget);
    path.classList.toggle('is-selected',state.country === id);
    path.classList.toggle('is-hovered',(state.hoverRegion !== null && REGIONS[state.continent][state.hoverRegion].ids.includes(id)) || state.hoverCountry === id);
    path.style.cursor = isTarget || (!state.continent && owner.has(id)) ? 'pointer' : 'default';
    if (isTarget) {
      path.setAttribute('tabindex','0');
      path.setAttribute('role','button');
      path.setAttribute('aria-label',COUNTRIES[id].name);
    }
    else {
      path.removeAttribute('aria-label');
      path.removeAttribute('tabindex');
      path.removeAttribute('role');
    }
  });
  document.querySelectorAll('.capital-marker').forEach(marker => {
    marker.classList.toggle('is-emphasized',state.hoverCountry === marker.dataset.id || state.country === marker.dataset.id);
  });
}
const artsakhViewer=document.getElementById('artsakhViewer');
const heritageLabel=document.getElementById('heritageLabel');
heritageLabel.onclick=openHistory;

function openHistory() {
  artsakhViewer.showModal();
  resetArtsakhView();
  remember();
}

artsakhViewer.onclose=()=>{
  if(!restoring && history.state?.heritage && !artsakhViewer.open) history.back();
};
const artsakhImage=document.getElementById('artsakhMap');
let artsakhZoom=1,artsakhX=0,artsakhY=0,artsakhPointer=null;

function updateArtsakhView() {
  const width = artsakhViewport.clientWidth;
  const height = artsakhViewport.clientHeight;

  const imageWidth = artsakhImage.naturalWidth;
  const imageHeight = artsakhImage.naturalHeight;

  if (!width || !height || !imageWidth || !imageHeight) return;

  const fit = Math.min(
    width / imageWidth,
    height / imageHeight
  );

  const scaledWidth = imageWidth * fit * artsakhZoom;
  const scaledHeight = imageHeight * fit * artsakhZoom;

  const maxX = Math.max(0, (scaledWidth - width) / 2);
  const maxY = Math.max(0, (scaledHeight - height) / 2);

  artsakhX = Math.max(-maxX, Math.min(maxX, artsakhX));
  artsakhY = Math.max(-maxY, Math.min(maxY, artsakhY));

  artsakhImage.style.transform =
    `translate(${artsakhX}px, ${artsakhY}px) scale(${artsakhZoom})`;
}

function resetArtsakhView(){artsakhZoom=1;artsakhX=0;artsakhY=0;updateArtsakhView()}
document.getElementById('artsakhZoomIn').onclick=()=>{artsakhZoom=Math.min(3,artsakhZoom*1.25);updateArtsakhView()};
document.getElementById('artsakhZoomOut').onclick=()=>{artsakhZoom=Math.max(1,artsakhZoom/1.25);if(artsakhZoom===1){artsakhX=0;artsakhY=0}updateArtsakhView()};
document.getElementById('artsakhReset').onclick=resetArtsakhView;
document.getElementById('artsakhClose').onclick=()=>artsakhViewer.close();
const artsakhViewport=document.getElementById('artsakhViewport');

const artsakhResizeObserver = new ResizeObserver(() => {
  updateArtsakhView();
});

artsakhResizeObserver.observe(artsakhViewport);

artsakhViewport.onpointerdown = event => {
  if (artsakhZoom <= 1 || (event.pointerType === 'mouse' && event.button !== 0)) return;

  artsakhPointer = [
    event.pointerId,
    event.clientX,
    event.clientY,
    artsakhX,
    artsakhY
  ];

  artsakhViewport.setPointerCapture(event.pointerId);
};

artsakhViewport.onpointermove = event => {
  if (!artsakhPointer || event.pointerId !== artsakhPointer[0]) return;

  artsakhX += event.clientX - artsakhPointer[1];
  artsakhY += event.clientY - artsakhPointer[2];

  artsakhPointer[1] = event.clientX;
  artsakhPointer[2] = event.clientY;

  updateArtsakhView();
};

artsakhViewport.onpointerup=()=>artsakhPointer=null;
artsakhViewport.onpointercancel=()=>artsakhPointer=null;
artsakhViewport.onkeydown=event=>{const step=event.shiftKey?60:25;const moves={ArrowLeft:[step,0],ArrowRight:[-step,0],ArrowUp:[0,step],ArrowDown:[0,-step]};if(moves[event.key]){event.preventDefault();artsakhX+=moves[event.key][0];artsakhY+=moves[event.key][1];updateArtsakhView()}};
function renderList() {
  selectionList.replaceChildren();
  window.scrollTo({top:0,behavior:"instant"});
  const region = state.region === null ? null : REGIONS[state.continent][state.region];
  const items = region ? region.ids.map(id => ({ name: COUNTRIES[id].name, id })) : REGIONS[state.continent];
  const totalCountries = region ? region.ids.length : new Set(items.flatMap(item => item.ids)).size;
  const countryWord = totalCountries % 100 >= 11 && totalCountries % 100 <= 14 ? 'СТРАН'
    : totalCountries % 10 === 1 ? 'СТРАНА'
    : totalCountries % 10 >= 2 && totalCountries % 10 <= 4 ? 'СТРАНЫ' : 'СТРАН';
  document.getElementById('selectionCount').textContent = region
    ? `${String(totalCountries).padStart(2,'0')} ${countryWord} · СТОЛИЦЫ НА КАРТЕ`
    : `${String(items.length).padStart(2,'0')} РЕГ. · ${totalCountries} ${countryWord}`;
  items.forEach((item,index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `selection-item ${region ? 'is-country' : 'is-region'}`;
    button.style.setProperty('--item-delay',`${index*45}ms`);
    function span(type,text,parent=button){
      const node=document.createElement('span');
      node.className='selection-'+type;
      node.textContent=text;
      parent.append(node);
      return node;
    }
    span('index',String(index+1).padStart(2,'0'));
    const label=span('label','');
    span('name',item.name,label);
    if(region) span('subline',item.id==='USA'?'Вашингтон · America on Paper':CAPITALS[item.id].name,label);
    else span('meta',String(item.ids.length).padStart(2,'0'));
    span('arrow','→');
    button.addEventListener('click',() => region ? showCountry(item.id) : chooseRegion(index));
    if (!region) {
      button.addEventListener('mouseenter',() => setHoverRegion(index));
      button.addEventListener('mouseleave',clearHover);
      button.addEventListener('focus',() => setHoverRegion(index));
      button.addEventListener('blur',clearHover);
    } else {
      button.addEventListener('mouseenter',() => setHoverCountry(item.id));
      button.addEventListener('mouseleave',clearHover);
      button.addEventListener('focus',() => setHoverCountry(item.id));
      button.addEventListener('blur',clearHover);
    }
    selectionList.append(button);
  });
  const caucasus=region?.key==='caucasus';
  worldMap.classList.toggle('caucasus',caucasus);
  heritageLabel.hidden=!caucasus;
  if(caucasus){
    const link=document.createElement('button');
    link.className='heritage-link';
    link.textContent='Арцах (Нагорный Карабах) · история и культура';
    link.onclick=openHistory;
    selectionList.append(link);
  }
}
function setHoverRegion(index) {
  state.hoverRegion = index;
  state.hoverCountry = null;
  updateMapClasses();
  selectionList.querySelectorAll('.selection-item').forEach((button,i) => button.classList.toggle('is-active',i===index));
}
function setHoverCountry(id) {
  if (state.region === null) return;
  state.hoverCountry = id;
  updateMapClasses();
  const ids = REGIONS[state.continent][state.region].ids;
  selectionList.querySelectorAll('.selection-item').forEach((button,index) => button.classList.toggle('is-active',ids[index]===id));
}
function clearHover() {
  state.hoverRegion = null;
  state.hoverCountry = null;
  updateMapClasses();
  selectionList.querySelectorAll('.selection-item').forEach(button => button.classList.remove('is-active'));
}
function chooseContinent(continent) {
  hideCapitals();
  tooltip.hidden = true;
  state.hoverRegion = null;
  state.continent = continent;
  state.region = null;
  state.country = null;
  state.hoverCountry = null;
  app.dataset.continent = continent;
  app.dataset.step = 'region';
  selection.hidden = false;
  document.getElementById('mapOverlayTop').hidden = false;
  document.getElementById('mapScale').hidden = false;
  document.getElementById('mapHint').hidden = false;
  document.getElementById('mapStatus').textContent = names[continent].toUpperCase();
  document.getElementById('mapCoords').textContent = continentCoordinates(continent);
  document.getElementById('selectionLabel').textContent = 'ВЫБЕРИТЕ РЕГИОН';
  document.getElementById('mapHint').textContent = 'Выберите выделенный регион';
  setIntro('02 / РЕГИОН','НАЧИНАЕМ ПУТЕШЕСТВИЕ',names[continent]+'.<br><em>Ближе к деталям.</em>','Отметьте регион на карте или выберите его из списка.','ВЫБЕРИТЕ РЕГИОН');
  animateViewBox(worldMap,CONTINENT_VIEW[continent]);
  renderList();
  updateMapClasses();
  remember();
}
function chooseRegion(index) {
  tooltip.hidden = true;
  hideCapitals();
  state.region = index;
  state.country = null;
  state.hoverRegion = null;
  state.hoverCountry = null;
  const region = REGIONS[state.continent][index];
  app.dataset.step = 'country';
  document.getElementById('selectionLabel').textContent = 'ВЫБЕРИТЕ СТРАНУ';
  document.getElementById('mapStatus').textContent = region.name.toLocaleUpperCase('ru');
  const [west, south, east, north] = REGION_FOCUS[region.key];
  document.getElementById('mapCoords').textContent = formatCoordinates((west + east) / 2, (south + north) / 2);
  document.getElementById('mapHint').textContent = 'Выберите страну или её столицу';
  setIntro('03 / СТРАНА',region.name.toLocaleUpperCase('ru'),'Выберите<br><em>страну.</em>','Нажмите на её контур или название, чтобы открыть короткую историю и пейзаж.','ВЫБЕРИТЕ СТРАНУ');
  renderList();
  updateMapClasses();
  remember();
  const svg = worldMap;
  const target = viewForRegion(region);
  animateViewBox(svg,target,() => {
    if (state.region === index && state.continent) showCapitals(svg,region,target[2]);
  });
}
function countryPathClick(id) {
  if (!state.continent) return;
  if (state.region === null) {
    const index = REGIONS[state.continent].findIndex(region => region.ids.includes(id));
    if (index !== -1) chooseRegion(index);
  } else if (REGIONS[state.continent][state.region].ids.includes(id)) showCountry(id);
}
function countryPathEnter(event,id) {
  if (!state.continent) return;
  const index = REGIONS[state.continent].findIndex(region => region.ids.includes(id));
  if (index === -1 || (state.region !== null && state.region !== index)) return;
  if (state.region === null) setHoverRegion(index);
  else setHoverCountry(id);
  tooltip.textContent = state.region === null ? REGIONS[state.continent][index].name : COUNTRIES[id].name;
  tooltip.hidden = false;
  moveTooltip(event);
}
function moveTooltip(event) {
  if (tooltip.hidden) return;
  const rect = document.querySelector('.map-area').getBoundingClientRect();
  tooltip.style.left = `${event.clientX-rect.left+15}px`;
  tooltip.style.top = `${event.clientY-rect.top-20}px`;
}
function showCountry(id) {
  if (id==='USA') {
    if (!detail.hidden) closeDetail(true);
    openPaper();
    return;
  }
  tooltip.hidden=true;
  const wasOpen = !detail.hidden && !detail.classList.contains('is-closing');
  if (detailCloseTimer) clearTimeout(detailCloseTimer);
  detailCloseTimer = null;
  detail.classList.remove('is-closing');
  state.country = id;
  hideCapitals();
  animateViewBox(worldMap,frameFeatures([id]));
  const country = COUNTRIES[id];
  const region = REGIONS[state.continent][state.region];
  document.getElementById('detailName').textContent = country.name;
  document.getElementById('detailRegion').textContent = `${region.name.toLocaleUpperCase('ru')} / ${names[state.continent].toUpperCase()}`;
  document.getElementById('detailSummary').textContent = country.summary;
  document.getElementById('detailFact').textContent = country.fact;
  document.getElementById('detailCapital').textContent = `СТОЛИЦА / ${country.capital || CAPITALS[id]?.name || '—'}`;
  document.getElementById('detailNumber').textContent = String(region.ids.indexOf(id)+1).padStart(2,'0');
  const media=document.getElementById('detailMedia');
  const detailPhotoLink = document.getElementById('photoLink');
  detailPhotoLink.hidden = !PHOTO_SOURCE[id];
  if (PHOTO_SOURCE[id]) detailPhotoLink.href = `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(PHOTO_SOURCE[id]).replaceAll('%20','_')}`;
  media.classList.remove("arrived");
  media.style.backgroundImage = 'linear-gradient(145deg,#72877e,#30453f)';
  const photo = new Image();
  photo.onload = () => { if (state.country !== id) return; media.classList.add("arrived"); media.style.backgroundImage = `url("photos/${country.photo}")`; };
  photo.src = `photos/${country.photo}`;
  const flag = document.getElementById('detailFlag');
  const flagFallback = document.getElementById('flagFallback');
  flag.style.visibility="hidden";
  flag.onload=()=>flag.style.visibility="visible";
  flag.hidden = false;
  flagFallback.hidden = true;
  flag.alt = `Флаг: ${country.name}`;
  flag.onerror = () => {
    if (state.country !== id) return;
    flag.hidden = true;
    flagFallback.textContent = FLAG_CODE[id] ? String.fromCodePoint(...FLAG_CODE[id].toUpperCase().split('').map(char => 127397 + char.charCodeAt(0))) : '⚑';
    flagFallback.hidden = false;
  };
  flag.src = `photos/flags/${FLAG_CODE[id] || ''}.png`;
  const coat = document.getElementById('detailCoat');
  const coatFallback = document.getElementById('coatFallback');
  const coatLabel = document.getElementById('coatLabel');
  coatLabel.textContent = country.emblemLabel || 'ГЕРБ';
  coatFallback.textContent = country.emblemLabel ? 'Эмблема недоступна' : 'Герб недоступен';
  coat.style.visibility="hidden";
  coat.hidden = false;
  coatFallback.hidden = true;
  coat.alt = `${country.emblemLabel || 'Герб'}: ${country.name}`;
  coat.onerror = () => { if (state.country === id) { coat.hidden = true; coatFallback.hidden = false; } };
  coat.src = `photos/coats/${id.toLowerCase()}.png`;
  coat.onload = () => { coat.style.visibility="visible"; if (state.country === id) coatFallback.hidden = true; };
  app.inert = true;
  detail.hidden = false;
  for (const pane of detail.querySelectorAll('.detail-card, .detail-content, .detail-media')) pane.scrollTop = 0;
  detail.classList.remove('is-refreshing');
  if (wasOpen) { void detail.offsetWidth; detail.classList.add('is-refreshing'); }
  document.body.style.overflow = 'hidden';
  document.getElementById('detailClose').focus();
  updateMapClasses();
  remember();
}
function closeDetail(immediate=false) {
  if (detail.hidden || (immediate!==true && detail.classList.contains('is-closing'))) return;
  clearTimeout(detailCloseTimer);
  detail.classList.add('is-closing');
  document.body.style.overflow = '';
  state.country = null;
  const region=REGIONS[state.continent][state.region];
  const target=viewForRegion(region);
  animateViewBox(worldMap,target,()=>showCapitals(worldMap,region,target[2]));
  updateMapClasses();
  if (immediate!==true) remember();
  const finish = () => {
    detail.hidden = true;
    app.inert = false;
    detail.classList.remove('is-closing','is-refreshing');
    detailCloseTimer = null;
    selectionList.querySelector('.selection-item')?.focus({preventScroll:true});
  };
  if (immediate===true || window.matchMedia('(prefers-reduced-motion: reduce)').matches) finish();
  else detailCloseTimer = window.setTimeout(finish,300);
}
function goBack() {
  tooltip.hidden = true;
  if (!detail.hidden) { closeDetail(); return; }
  if (state.region !== null) {
    hideCapitals();
    state.region = null;
    state.hoverCountry = null;
    app.dataset.step = 'region';
    document.getElementById('mapStatus').textContent = names[state.continent].toUpperCase();
    document.getElementById('mapCoords').textContent = continentCoordinates(state.continent);
    document.getElementById('selectionLabel').textContent = 'ВЫБЕРИТЕ РЕГИОН';
    document.getElementById('mapHint').textContent = 'Наведите на выделенную страну, чтобы увидеть регион';
    setIntro('02 / РЕГИОН','НАЧИНАЕМ ПУТЕШЕСТВИЕ',names[state.continent]+'.<br><em>Ближе к деталям.</em>','Отметьте регион на карте или выберите его из списка.','ВЫБЕРИТЕ РЕГИОН');
    animateViewBox(worldMap,CONTINENT_VIEW[state.continent]);
    renderList();
    updateMapClasses();
    remember();
    return;
  }
  state.continent = null;
  state.hoverRegion = null;
  state.hoverCountry = null;
  hideCapitals();
  worldMap.classList.remove('caucasus');
  heritageLabel.hidden=true;
  delete app.dataset.continent;
  app.dataset.step = 'continent';
  animateViewBox(worldMap,WORLD_VIEW);
  selection.hidden = true;
  document.getElementById('mapOverlayTop').hidden = true;
  document.getElementById('mapScale').hidden = true;
  document.getElementById('mapHint').hidden = true;
  setIntro('01 / НАПРАВЛЕНИЕ','ОТКРОЙ СВОЙ МАРШРУТ','У каждого места<br><em>своя история.</em>','Начните с карты. Выберите континент, затем регион и страну, чтобы оказаться немного ближе к её миру.','ВЫБЕРИТЕ КОНТИНЕНТ НА КАРТЕ');
  updateMapClasses();
  remember();
}

renderMaps();
new ResizeObserver(() => {
  if (worldMap.classList.contains('has-capitals') && state.region!==null)
    showCapitals(worldMap,REGIONS[state.continent][state.region],worldMap.viewBox.baseVal.width);
}).observe(worldMap);
updateMapClasses();
document.getElementById('metricContinents').textContent = String(Object.keys(REGIONS).length).padStart(2,'0');
document.getElementById('metricRegions').textContent = String(Object.values(REGIONS).flat().length).padStart(2,'0');
document.getElementById('metricCountries').textContent = String(new Set(Object.values(REGIONS).flatMap(regions => regions.flatMap(region => region.ids))).size).padStart(2,'0');
document.querySelectorAll('[data-continent]').forEach(button => button.addEventListener('click',() => chooseContinent(button.dataset.continent)));
document.getElementById('backButton').addEventListener('click',goBack);
document.getElementById('homeButton').addEventListener('click',() => { if (!detail.hidden) closeDetail(); if (state.continent) { state.region = null; goBack(); } });
document.getElementById('detailClose').addEventListener('click',closeDetail);
document.getElementById('detailBackdrop').addEventListener('click',closeDetail);
document.getElementById('nextCountry').addEventListener('click',() => { const ids = REGIONS[state.continent][state.region].ids; showCountry(ids[(ids.indexOf(state.country)+1)%ids.length]); });
document.addEventListener('keydown',event => {
  if (artsakhViewer.open || document.querySelector('#paper').open) return;
  if (event.key === 'Tab' && !detail.hidden) {
    const controls = [...detail.querySelectorAll('button, a[href]')].filter(node => !node.hidden && node.getClientRects().length);
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
  if (event.key === 'Escape') { if (!detail.hidden) closeDetail(); else if (state.continent) goBack(); }
  if ((event.key === 'Enter' || event.key === ' ') && event.target.classList?.contains('country-path')) { event.preventDefault(); countryPathClick(event.target.dataset.id); }
  if ((event.key === 'Enter' || event.key === ' ') && event.target.classList?.contains('capital-marker')) { event.preventDefault(); event.target.dispatchEvent(new MouseEvent('click',{bubbles:true})); }
});
