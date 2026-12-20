import type { FishId } from '@/data/fishing';
import type { LanguageCode } from '@/data/translations';
import { localizeEnUk, pickLocalized } from '@/data/localize';
import type { Localized } from '@/data/localize';

export type WaterClarity = 'clear' | 'turbid';
export type LureWeather = 'calm' | 'cloudy' | 'rain';
export type LureDepth = 'shallow' | 'deep';

export type LureConditions = {
  fishId: FishId;
  clarity: WaterClarity;
  weather: LureWeather;
  depth: LureDepth;
};

export type LureSuggestion = {
  id: string;
  name: string;
  type: string;
  color: string;
  size: string;
  retrieve: string;
  why: string;
  productId?: string;
};

export type LureRecommendation = {
  primary: LureSuggestion;
  alternative: LureSuggestion;
};

type ScoreMap = Record<FishId, number>;

type LureStyle = {
  id: string;
  name: Localized;
  type: Localized;
  size: Localized;
  retrieve: Localized;
  why: Localized;
  fish: ScoreMap;
  clarity: Record<WaterClarity, number>;
  weather: Record<LureWeather, number>;
  depth: Record<LureDepth, number>;
  productId?: string;
  /** Baits use flavour/attractant instead of lure colour. */
  baitColor?: Localized;
};

const score = (
  pike: number,
  perch: number,
  zander: number,
  carp: number,
  trout: number,
  catfish: number,
  bream: number,
  crucian: number,
  roach: number,
  tench: number,
  chub: number,
  asp: number,
  burbot: number,
): ScoreMap => ({
  pike,
  perch,
  zander,
  carp,
  trout,
  catfish,
  bream,
  crucian,
  roach,
  tench,
  chub,
  asp,
  burbot,
});

const styles: LureStyle[] = [
  {
    id: 'minnow',
    productId: 'minnow-70',
    name: localizeEnUk('Minnow wobbler', 'Воблер-мінноу'),
    type: localizeEnUk('Suspending minnow', 'Суспендер-мінноу'),
    size: localizeEnUk('60–90 mm', '60–90 мм'),
    retrieve: localizeEnUk(
      'Slow retrieve with short pauses and light twitches near reeds and drop-offs.',
      'Повільна проводка з короткими паузами й легкими потягуваннями біля очерету та бровок.',
    ),
    why: localizeEnUk(
      'Lively wobbling action imitates a small fish and provokes predators in clear water at any depth.',
      'Жива гра імітує дрібну рибку й провокує хижака в прозорій воді на будь-якій глибині.',
    ),
    fish: score(5, 4, 4, 0, 3, 1, 0, 0, 0.5, 0, 2, 3, 0.5),
    clarity: { clear: 1.2, turbid: 0.3 },
    weather: { calm: 1, cloudy: 0.5, rain: 0.1 },
    depth: { shallow: 1, deep: 0.2 },
  },
  {
    id: 'spinner',
    name: localizeEnUk('Spinner', 'Обертальна блешня'),
    type: localizeEnUk('Inline spinner', 'Обертальна блешня'),
    size: localizeEnUk('No. 2–3', '№2–3'),
    retrieve: localizeEnUk(
      'Steady retrieve just above the grass and along the bank; let it flutter on the pause.',
      'Рівномірна проводка над травою та вздовж берега; на паузі дайте приманці планерувати.',
    ),
    why: localizeEnUk(
      'Vibration and a rotating blade attract perch and trout even in choppy or cloudy water.',
      'Вібрація й обертання пелюстки приваблюють окуня та форель навіть на хвилі чи в похмуру погоду.',
    ),
    fish: score(3.5, 5, 2, 0, 5, 1, 0, 0, 1, 0, 2.5, 2.5, 0.5),
    clarity: { clear: 1, turbid: 0.6 },
    weather: { calm: 0.5, cloudy: 0.3, rain: 1.3 },
    depth: { shallow: 0.9, deep: 0.1 },
  },
  {
    id: 'jig',
    name: localizeEnUk('Jig lure', 'Джигова приманка'),
    type: localizeEnUk('Silicone on a jig head', 'Силікон на джиг-головці'),
    size: localizeEnUk('2–4 in / 5–14 g', '2–4 дюйми / 5–14 г'),
    retrieve: localizeEnUk(
      'Two short lifts, then let the lure sink on a tight line; step it along the bottom.',
      'Два короткі підриви, потім вільне падіння на натягнутій лісі; ведіть ступінкою по дну.',
    ),
    why: localizeEnUk(
      'Works deep and in current, where zander, pike, catfish and burbot wait for an easy meal.',
      'Працює на глибині та на течії, де судак, щука, сом і минь чекають на легку здобич.',
    ),
    fish: score(4, 2.5, 5, 1, 1.5, 4, 1, 0.5, 0.5, 1, 1, 2, 4.2),
    clarity: { clear: 0.2, turbid: 1.3 },
    weather: { calm: 0, cloudy: 0.9, rain: 1 },
    depth: { shallow: 0, deep: 1.4 },
  },
  {
    id: 'crank',
    name: localizeEnUk('Crankbait', 'Воблер-кренк'),
    type: localizeEnUk('Diving crankbait', 'Заглиблюваний кренк'),
    size: localizeEnUk('50–70 mm', '50–70 мм'),
    retrieve: localizeEnUk(
      'Active retrieve with occasional stops, bumping the bottom or grass edge.',
      'Активна проводка з короткими зупинками, торкаючись дна або краю трави.',
    ),
    why: localizeEnUk(
      'A wide wobble and rattling sound stir up cloudy water and hungry predators.',
      'Широка гра й звук брязкальця розворушують хижака в каламутній воді.',
    ),
    fish: score(4, 3.5, 3, 0.5, 1.5, 0.5, 0.5, 0, 0.5, 0, 1, 1.5, 1.5),
    clarity: { clear: 0.4, turbid: 1.1 },
    weather: { calm: 0, cloudy: 1.1, rain: 0.9 },
    depth: { shallow: 1.1, deep: 0.2 },
  },
  {
    id: 'float',
    name: localizeEnUk('Float rig with natural bait', 'Поплавкова снасть із наживкою'),
    type: localizeEnUk('Float / pole rig', 'Поплавок / махова вудка'),
    size: localizeEnUk('Hook No. 8–12', 'Гачок №8–12'),
    retrieve: localizeEnUk(
      'Cast to the chosen spot and keep the bait still; feed a handful of groundbait around it.',
      'Закиньте в обране місце й тримайте приманку нерухомо; підсипте трохи прикормки навколо.',
    ),
    why: localizeEnUk(
      'Carp, bream, crucian and wary fish in calm shallows prefer a slowly presented natural bait.',
      'Короп, лящ, карась і обережна риба на спокійному мілководді віддають перевагу повільно поданій наживці.',
    ),
    fish: score(0.5, 2, 1, 5, 2, 2.5, 4.5, 5, 5, 4, 3.5, 1, 1.5),
    clarity: { clear: 0.7, turbid: 0.4 },
    weather: { calm: 1.1, cloudy: 0.4, rain: 0.2 },
    depth: { shallow: 1, deep: 0 },
    baitColor: localizeEnUk(
      'Sweet corn, bread crumb or a red worm',
      'Кукурудза, хлібний м’якуш або черв’як',
    ),
  },
  {
    id: 'feeder',
    name: localizeEnUk('Feeder rig with bottom bait', 'Фідерна снасть із донною наживкою'),
    type: localizeEnUk('Feeder / method feeder', 'Фідер / методний фідер'),
    size: localizeEnUk('Hook No. 6–10, 30–60 g feeder', 'Гачок №6–10, годівниця 30–60 г'),
    retrieve: localizeEnUk(
      'Cast to the same point after each bite and keep a tight line; refresh the groundbait every 15–20 minutes.',
      'Після кожної поклівки закидайте в ту саму точку й тримайте лісу натягнутою; оновлюйте прикормку кожні 15–20 хвилин.',
    ),
    why: localizeEnUk(
      'Scent and a settled bait pile hold carp, bream, crucian and catfish in deep or windy swims.',
      'Запах і стабільна пляма прикормки утримують коропа, ляща, карася й сома на глибині та на вітрі.',
    ),
    fish: score(0.5, 1, 1, 5, 1, 5, 5, 4.5, 3.5, 5, 3, 0.5, 4),
    clarity: { clear: 0.4, turbid: 1.1 },
    weather: { calm: 0.5, cloudy: 0.6, rain: 1.1 },
    depth: { shallow: 0.1, deep: 1.1 },
    baitColor: localizeEnUk(
      'Boilies, pellets or a bunch of worms with attractant',
      'Бойли, пелетс або пучок черв’яків з атрактантом',
    ),
  },
];

const colors: Record<'natural' | 'accent' | 'bright', Localized> = {
  natural: localizeEnUk('Natural: silver, white or transparent', 'Натуральний: срібло, білий або прозорий'),
  accent: localizeEnUk('Natural with a bright accent: gold, perch or avocado', 'Натуральний із яскравим акцентом: золото, окунь або авокадо'),
  bright: localizeEnUk('Bright provoking colour: chartreuse, firetiger or orange', 'Яскравий провокаційний колір: салатовий, firetiger або помаранчевий'),
};

function colorFor(clarity: WaterClarity, weather: LureWeather): Localized {
  if (clarity === 'turbid' || weather === 'rain') return colors.bright;
  if (clarity === 'clear' && weather === 'calm') return colors.natural;
  return colors.accent;
}

export function getLureRecommendation(
  conditions: LureConditions,
  language: LanguageCode,
): LureRecommendation {
  const { fishId, clarity, weather, depth } = conditions;
  const color = colorFor(clarity, weather);

  const ranked = styles
    .map((style) => ({
      style,
      total:
        style.fish[fishId] +
        style.clarity[clarity] +
        style.weather[weather] +
        style.depth[depth],
    }))
    .sort((a, b) => b.total - a.total);

  const toSuggestion = (style: LureStyle): LureSuggestion => ({
    id: style.id,
    name: pickLocalized(style.name, language),
    type: pickLocalized(style.type, language),
    color: style.baitColor ? pickLocalized(style.baitColor, language) : pickLocalized(color, language),
    size: pickLocalized(style.size, language),
    retrieve: pickLocalized(style.retrieve, language),
    why: pickLocalized(style.why, language),
    productId: style.productId,
  });

  return {
    primary: toSuggestion(ranked[0].style),
    alternative: toSuggestion(ranked[1].style),
  };
}
