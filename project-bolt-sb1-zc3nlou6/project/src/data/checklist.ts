import { getFishName, isRainyWeather } from '@/data/fishing';
import type { FishId, KitId, Waterbody } from '@/data/fishing';
import type { LanguageCode } from '@/data/translations';

export type ChecklistWeather = {
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  /** Mean sea-level pressure in hPa. */
  pressure: number;
  windSpeed: number;
  precipitation: number;
  precipProb: number;
};

export type ChecklistGroup = 'documents' | 'comfort' | 'tackle' | 'safety';

export type ChecklistItem = {
  id: string;
  label: string;
  hint: string;
  group: ChecklistGroup;
  productId?: string;
};

export type FishingChecklist = {
  kitId: KitId;
  items: ChecklistItem[];
};

const GROUP_ORDER: ChecklistGroup[] = ['documents', 'comfort', 'tackle', 'safety'];

const PREDATOR_FISH: FishId[] = ['pike', 'perch', 'zander', 'trout', 'chub', 'asp'];
const BOTTOM_FISH: FishId[] = ['carp', 'catfish', 'bream', 'crucian', 'roach', 'tench', 'burbot'];
const BIG_FISH: FishId[] = ['pike', 'carp', 'catfish', 'asp', 'tench'];

/**
 * Builds a fishing checklist for a waterbody and a day of weather.
 * Gear depends on the fish living in the waterbody; comfort and tactics follow
 * rain, wind, temperature and pressure from the forecast.
 */
export function getFishingChecklist({
  water,
  weather,
  language,
}: {
  water: Waterbody;
  weather: ChecklistWeather;
  language: LanguageCode;
}): FishingChecklist {
  const l = (en: string, uk: string) => (language === 'uk' ? uk : en);
  const items: ChecklistItem[] = [];
  const add = (item: ChecklistItem) => {
    if (!items.some((entry) => entry.id === item.id)) items.push(item);
  };

  const rainy =
    isRainyWeather(weather.weatherCode) ||
    weather.precipitation > 0.5 ||
    weather.precipProb >= 40;
  const cloudy =
    rainy ||
    (weather.weatherCode >= 2 && weather.weatherCode <= 3) ||
    (weather.weatherCode >= 45 && weather.weatherCode <= 48);
  const sunny = weather.weatherCode === 0 || weather.weatherCode === 1;
  const cold = weather.tempMin <= 5 || weather.tempMax <= 8;
  const freezing = weather.tempMin <= 0;
  const hot = weather.tempMax >= 26;
  const warm = weather.tempMax >= 12;
  const windy = weather.windSpeed >= 16;
  const lowPressure = weather.pressure < 1000;
  const stablePressure = weather.pressure >= 1008 && weather.pressure <= 1024;
  const highPressure = weather.pressure > 1024;

  const waterFish = water.fishIds;
  const predators = waterFish.filter((id) => PREDATOR_FISH.includes(id));
  const bottomFish = waterFish.filter((id) => BOTTOM_FISH.includes(id));
  const bigFish = waterFish.filter((id) => BIG_FISH.includes(id));

  /* Documents — always needed. */
  add({
    id: 'documents',
    group: 'documents',
    label: l('ID and fishing permit', 'Документи та дозвіл на риболовлю'),
    hint: l(
      'Check the current rules for this waterbody, minimum sizes and bag limits.',
      'Перевірте чинні правила для цієї водойми, мінімальні розміри та норми вилову.',
    ),
  });

  /* Comfort — weather and waterbody driven. */
  if (cold) {
    add({
      id: 'warm-clothes',
      group: 'comfort',
      label: l('Warm layers, hat and fingerless gloves', 'Теплий багатошаровий одяг, шапка й рукавички'),
      hint: l(
        'It feels colder on the water than in town — dress in layers.',
        'На воді прохолодніше, ніж у місті, — одягайтеся шарами.',
      ),
    });
  }
  if (cold) {
    add({
      id: 'thermos',
      group: 'comfort',
      label: l('Thermos with hot tea and a snack', 'Термос із гарячим чаєм і перекус'),
      hint: l(
        'Warm drinks keep you focused during long waits between bites.',
        'Гарячий напій допомагає зосередитися під час довгих пауз між поклівками.',
      ),
    });
  } else {
    add({
      id: 'water-snack',
      group: 'comfort',
      label: hot
        ? l('At least 2 litres of water and a light snack', 'Щонайменше 2 л води та легкий перекус')
        : l('1–1.5 litres of water and a snack', '1–1,5 л води та перекус'),
      hint: l(
        'Drink regularly even when the fish are not biting.',
        'Пийте воду регулярно, навіть коли риба не клює.',
      ),
    });
  }
  if (freezing) {
    add({
      id: 'winter-care',
      group: 'comfort',
      label: l('Low-temperature reel care', 'Захист котушки й ліски від обмерзання'),
      hint: l(
        'Keep a spare spool warm, dry the rod after fishing and apply reel oil.',
        'Тримайте запасну шпулю в теплі, витирайте вудилище насухо й змащуйте механізм.',
      ),
    });
  }
  if (rainy) {
    add({
      id: 'rain-gear',
      group: 'comfort',
      label: l('Waterproof jacket and rubber boots', 'Дощовик і гумові чоботи'),
      hint: l(
        'Rain is likely — a membrane jacket and boots keep you fishing longer.',
        'Ймовірний дощ — мембранна куртка й чоботи дозволять рибалити довше.',
      ),
      productId: 'storm-jacket',
    });
    add({
      id: 'rubber-boots',
      group: 'comfort',
      label: l('Tall rubber boots for wet grass and mud', 'Високі гумові чоботи для мокрої трави й багнюки'),
      hint: l(
        'A ribbed sole holds on slippery clay banks, and boots rinse clean in a minute.',
        'Рифлена підошва тримає на слизькому глиняному березі, а чоботи миються за хвилину.',
      ),
      productId: 'storm-boots',
    });
  }
  if (rainy || water.type === 'river' || water.type === 'estuary') {
    add({
      id: 'dry-bag',
      group: 'comfort',
      label: l('Dry bag for phone and documents', 'Водозахисна сумка для телефону й документів'),
      hint: l(
        'Splash, rain or a wet bank should not cost you your phone.',
        'Бризки, дощ чи мокрий берег не повинні зашкодити телефону.',
      ),
      productId: 'waterproof-bag',
    });
  }
  if (windy) {
    add({
      id: 'wind-gear',
      group: 'comfort',
      label: l('Windproof layer and a spare warm hat', 'Вітрозахисний шар і запасна тепла шапка'),
      hint: l(
        `Wind up to ${Math.round(weather.windSpeed)} km/h — fish from a sheltered bank if possible.`,
        `Вітер до ${Math.round(weather.windSpeed)} км/год — за можливості ловіть із затишного берега.`,
      ),
    });
  }
  if (hot) {
    add({
      id: 'sun-gear',
      group: 'comfort',
      label: l('Cap, sunglasses, sunscreen and plenty of water', 'Головний убір, окуляри, сонцезахисний крем і багато води'),
      hint: l(
        'The sun is strong — fish at dawn or dusk and stay in the shade.',
        'Сонце активне — рибальте на світанку чи ввечері й тримайтеся в затінку.',
      ),
    });
  } else if (warm && sunny) {
    add({
      id: 'sun-glasses',
      group: 'comfort',
      label: l('Polarised sunglasses and a cap', 'Поляризаційні окуляри та головний убір'),
      hint: l(
        'Polarised lenses reveal drop-offs and fish in clear water.',
        'Поляризаційні лінзи показують бровки й рибу в прозорій воді.',
      ),
    });
  }
  if (warm) {
    add({
      id: 'insects',
      group: 'comfort',
      label: l('Insect repellent', 'Засіб від комах'),
      hint: l(
        'Mosquitoes can be active near water even on cloudy days.',
        'Комарі біля води активні навіть у похмурі дні.',
      ),
    });
  }

  /* Tackle — fish species and conditions. */
  if (predators.length > 0) {
    const fishNames = predators.map((id) => getFishName(id, language)).join(', ');
    add({
      id: 'predator-tackle',
      group: 'tackle',
      label: l(
        `Spinning rod, reel and lures for: ${fishNames}`,
        `Спінінг, котушка й приманки під рибу: ${fishNames}`,
      ),
      hint: l(
        'Take lures of 2–5 cm, a spare leader and a few spinners or wobblers.',
        'Візьміть приманки 2–5 см, запасний поводок і кілька блешень або воблерів.',
      ),
      productId: 'minnow-70',
    });
    add({
      id: 'leader',
      group: 'tackle',
      label: l('Fluorocarbon or steel leader', 'Поводок із флюорокарбону або сталі'),
      hint: l(
        'Protects the line from pike and zander teeth.',
        'Захищає ліску від зубів щуки й судака.',
      ),
      productId: 'fluoro-leader-025',
    });
  }
  if (bottomFish.length > 0) {
    const fishNames = bottomFish.map((id) => getFishName(id, language)).join(', ');
    add({
      id: 'bottom-tackle',
      group: 'tackle',
      label: l(
        `Feeder or float rig with bait for: ${fishNames}`,
        `Фідер або поплавкова снасть із наживкою під рибу: ${fishNames}`,
      ),
      hint: l(
        'Pack groundbait, corn, worms or boilies and a few spare hooks.',
        'Візьміть прикормку, кукурудзу, черв’яків або бойли та запасні гачки.',
      ),
      productId: 'feeder-master-360',
    });
    add({
      id: 'mono-line',
      group: 'tackle',
      label: l('Fresh monofilament line 0.22–0.25 mm', 'Свіжа монофільна ліска 0,22–0,25 мм'),
      hint: l(
        'A soft line presents bottom baits naturally and is nearly invisible.',
        'М’яка ліска природно подає донну наживку й майже непомітна.',
      ),
      productId: 'line-clear-025',
    });
  }
  if (bigFish.length > 0) {
    add({
      id: 'landing-net',
      group: 'tackle',
      label: l('Landing net with a long handle', 'Підсака з довгою ручкою'),
      hint: l(
        'Helps land a big fish safely and release it if needed.',
        'Допоможе безпечно завести велику рибу в підсаку й відпустити її.',
      ),
    });
  }
  if (lowPressure) {
    add({
      id: 'low-pressure',
      group: 'tackle',
      label: l('Smaller lures and slow retrieves', 'Дрібніші приманки та повільна проводка'),
      hint: l(
        'Low pressure slows the bite — add long pauses and fish deeper edges.',
        'Низький тиск послаблює клювання — додайте довгі паузи й обловлюйте глибші бровки.',
      ),
    });
  } else if (stablePressure) {
    add({
      id: 'stable-pressure',
      group: 'tackle',
      label: l('Active retrieves and larger lures', 'Активна проводка та більші приманки'),
      hint: l(
        'Stable pressure keeps fish active — try different depths and speeds.',
        'Стабільний тиск підтримує активність риби — пробуйте різні горизонти й темп.',
      ),
    });
  } else if (highPressure) {
    add({
      id: 'high-pressure',
      group: 'tackle',
      label: l('Plan fishing for early morning or evening', 'Плануйте ловлю на ранок або вечір'),
      hint: l(
        'High pressure can make fish lazy in the middle of the day.',
        'Високий тиск може зробити рибу млявою в середині дня.',
      ),
    });
  }
  if (cloudy) {
    add({
      id: 'cloudy-lures',
      group: 'tackle',
      label: l('Brighter or contrast-coloured lures', 'Яскравіші або контрастні приманки'),
      hint: l(
        'In cloudy water and low light predators react better to bright colours.',
        'У каламутній воді та за слабкого світла хижак краще реагує на яскраві кольори.',
      ),
    });
  }
  if (water.type === 'river' || water.type === 'estuary') {
    add({
      id: 'current-gear',
      group: 'tackle',
      label: l('Waders and heavier weights for the current', 'Заброди та важчі вантажі для течії'),
      hint: l(
        'Current needs heavier rigs, and a spare spool of line never hurts.',
        'На течії потрібні важчі оснастки, а запасна шпуля з ліскою не завадить.',
      ),
    });
  }

  /* Safety — always present. */
  add({
    id: 'first-aid',
    group: 'safety',
    label: l('First-aid kit, wet wipes and a headlamp', 'Мініаптечка, вологі серветки та налобний ліхтар'),
    hint: l(
      'Hook wounds happen — keep plasters, antiseptic and a light within reach.',
      'Порізи гачком трапляються — тримайте пластир, антисептик і ліхтар під рукою.',
    ),
    productId: 'camp-headlamp-300',
  });
  add({
    id: 'tackle-backup',
    group: 'safety',
    label: l('Spare hooks, swivels and line', 'Запасні гачки, вертлюжки та ліска'),
    hint: l(
      'A two-minute retie beats losing the rest of the day after a break.',
      'Дві хвилини на перев’язку кращі за втрачений день після обриву.',
    ),
  });

  const ordered = [...items].sort(
    (a, b) => GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group),
  );

  return { kitId: water.kitId, items: ordered };
}
