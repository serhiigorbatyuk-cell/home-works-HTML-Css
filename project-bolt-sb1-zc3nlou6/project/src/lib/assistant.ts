import type { LanguageCode, TranslationKey } from '@/data/translations';
import {
  fishIds,
  getKit,
  getKits,
  getPrimaryKitForFish,
  getWaterbodies,
} from '@/data/fishing';
import type { FishId, Kit, KitId, Waterbody } from '@/data/fishing';
import { currency } from '@/lib/ui';

export type AssistantReply = {
  text: string;
  kitIds: KitId[];
  waterId?: string;
};

export const assistantQuickPrompts: TranslationKey[] = [
  'assistantQuickPike',
  'assistantQuickCarp',
  'assistantQuickWind',
  'assistantQuickRod',
];

const rainStems = ['rain', 'дожд', 'дощ', 'deszcz', 'regen', 'pluie', 'pluv', 'lluv', 'piog', 'ploa', 'yagmur', 'yagis', 'dest', 'prsi'];
const windStems = ['wind', 'вітер', 'вітр', 'віт', 'wiatr', 'wiat', 'vent', 'viento', 'vento', 'vant', 'ruzgar', 'firtina', 'storm', 'шторм', 'бурев', 'burz', 'orag', 'stormy', 'ветер', 'буря', 'ветр'];

const fishStems: Record<FishId, string[]> = {
  pike: ['pike', 'щук', 'szczup', 'hecht', 'brochet', 'lucio', 'luccio', 'stiuc', 'turna', 'stik', 'stika', 'shchuka'],
  perch: ['perch', 'окун', 'okon', 'barsch', 'perca', 'persico', 'biban', 'levrek', 'okoun'],
  zander: ['zander', 'sandacz', 'судак', 'sandre', 'lucioperc', 'salau', 'sudak', 'candat'],
  carp: ['carp', 'короп', 'karp', 'karpfen', 'carpe', 'carpa', 'crap', 'sazan', 'kapr'],
  trout: ['trout', 'форел', 'pstrag', 'forell', 'truite', 'trucha', 'trota', 'pastrav', 'alabal', 'pstruh'],
  catfish: ['catfish', 'сом', 'wels', 'silur', 'somn', 'yayin', 'sumec', 'sum'],
  bream: ['bream', 'лящ', 'лещ', 'leszcz', 'brasse', 'brachsen', 'platica'],
  crucian: ['crucian', 'карас', 'karas', 'karausche', 'carassin', 'carassio'],
  roach: ['roach', 'плотв', 'ploc', 'rotauge', 'gardon', 'rutil'],
  tench: ['tench', 'линь', 'линя', 'линю', 'линем', 'лині', 'tanche', 'tinca', 'tenca'],
  chub: ['chub', 'головень', 'головн', 'голавл', 'klen', 'chevesn', 'dobel', 'gobio'],
  asp: ['asp', 'жерех', 'шереспер', 'bolen', 'rapfen', 'aspe'],
  burbot: ['burbot', 'минь', 'миня', 'минем', 'миню', 'мині', 'mietus', 'quappe', 'lota'],
};

const waterAliases: Record<string, string[]> = {
  'kyiv-reservoir': ['kyiv', 'kiev', 'київ', 'киев', 'kyivske', 'київське'],
  'kaniv-reservoir': ['kaniv', 'канів', 'канев', 'канівське'],
  'dnipro-rzhyshchiv': ['rzhyshchiv', 'ржищів', 'ржищев', 'rzhyshch'],
  'dnister-zalishchyky': ['zalishchyky', 'заліщики', 'залищики', 'dnister', 'дністер', 'dniester', 'dniestr'],
  'lake-svityaz': ['svityaz', 'світяз', 'svitiaz', 'світязь'],
  'southern-bug': ['bug', 'буг', 'pivdennyi', 'південний'],
  'siverskyi-donets': ['donets', 'донець', 'siverskyi', 'сіверський', 'sviatohirsk', 'святогірськ'],
  'dnipro-buh-estuary': ['estuary', 'лиман', 'liman', 'dnipro-buh', 'бузький', 'dnipro-bug'],
};

const budgetStems = ['budget', 'бюджет', 'бюдж', 'budzet', 'presupuesto', 'butce', 'rozp'];
const deliveryStems = ['delivery', 'shipping', 'достав', 'dostaw', 'versand', 'liefer', 'livrais', 'envio', 'spedi', 'livrar', 'kargo', 'doruc'];
const paymentStems = ['pay', 'payment', 'card', 'cash', 'оплат', 'плат', 'płat', 'zahl', 'paiement', 'pago', 'pagamento', 'plata', 'ödeme', 'odeme', 'platb'];
const returnStems = ['return', 'refund', 'exchange', 'поверн', 'обмін', 'zwrot', 'wymian', 'rücks', 'umtausch', 'retour', 'rembours', 'devol', 'cambio', 'resi', 'rimbors', 'returnare', 'iade', 'vrac', 'vrác'];
const rodStems = ['rod', 'вудилищ', 'вудк', 'вудоч', 'wędk', 'wedk', 'rute', 'canne', 'caña', 'cana', 'canna', 'lanset', 'kamış', 'kamis', 'prut'];
const choiceStems = ['first', 'перш', 'pierwsz', 'erste', 'ersten', 'premi', 'prima', 'ilk', 'prvn', 'prvni', 'choose', 'choice', 'обрат', 'выбрат', 'вибрат', 'wyb', 'wahl', 'chois', 'eleg', 'scegl', 'alege', 'seç', 'sec', 'vybr', 'how', 'як', 'jak', 'wie', 'comment', 'como', 'come', 'cum', 'nasil', 'beginner', 'новачк', 'poczatk', 'anfang', 'debut', 'princip', 'incep', 'başlang', 'baslang', 'zacatecn'];

/** Lowercase, strip diacritics and split into word tokens (Latin + Cyrillic). */
function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .replace(/ł/g, 'l')
    .replace(/ß/g, 'ss')
    .replace(/đ/g, 'd')
    .split(/[^a-z0-9а-яёі]+/)
    .filter(Boolean);
}

function has(tokens: string[], stems: string[]): boolean {
  return tokens.some((token) =>
    stems.some((stem) => {
      if (!token.startsWith(stem)) return false;
      // "sum" (catfish in PL/CS) must not match "summer".
      if (stem === 'sum' && token.startsWith('summ')) return false;
      return true;
    }),
  );
}

function detectFish(tokens: string[]): FishId | undefined {
  for (const token of tokens) {
    for (const id of fishIds) {
      if (has([token], fishStems[id])) return id;
    }
  }
  return undefined;
}

function detectWater(tokens: string[], waterbodies: Waterbody[]): Waterbody | undefined {
  return waterbodies.find((water) => {
    const aliases = waterAliases[water.id] ?? [];
    return tokens.some((token) => aliases.some((alias) => token === alias || token.startsWith(alias)));
  });
}

function detectBudget(raw: string, tokens: string[]): number | undefined {
  const mentionsMoney = /₴|грн|uah|budget|бюджет|бюдж|budżet|presupuesto|bütçe/i.test(raw) || has(tokens, budgetStems);
  if (!mentionsMoney) return undefined;
  const normalized = raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const match = normalized.match(/\d[\d\s.,]*/);
  if (!match) return undefined;
  const digits = match[0].replace(/[^\d]/g, '');
  if (!digits) return undefined;
  const value = Number(digits);
  return value >= 300 && value <= 200000 ? value : undefined;
}

function detectFaq(tokens: string[]): TranslationKey | undefined {
  if (has(tokens, deliveryStems)) return 'aiDeliveryAnswer';
  if (has(tokens, paymentStems)) return 'aiPaymentAnswer';
  if (has(tokens, returnStems)) return 'aiReturnAnswer';
  return undefined;
}

/**
 * Rule-based local assistant: understands fish, waterbodies, weather, budget
 * and beginner FAQ intents in the active language. No network or API key needed.
 */
export function getAssistantReply(raw: string, language: LanguageCode, t: (key: TranslationKey) => string): AssistantReply {
  const tokens = tokenize(raw);
  const allKits = getKits(language).slice().sort((a, b) => a.price - b.price);
  const cheapest = allKits[0];
  const fish = detectFish(tokens);
  const water = detectWater(tokens, getWaterbodies(language));
  const rough = has(tokens, rainStems) || has(tokens, windStems);
  const budget = detectBudget(raw, tokens);
  const wantsRod = has(tokens, rodStems) && has(tokens, choiceStems);
  const faqKey = detectFaq(tokens);

  const affordable = budget === undefined ? allKits : allKits.filter((kit) => kit.price <= budget);
  const budgetLine = (kit: Kit) => ` ${t('aiBudgetTip')} ${currency(kit.price)}.`;

  // 1. Gear selection: fish / waterbody / weather / explicit budget.
  if (fish || water || rough || budget !== undefined) {
    const preferred = fish
      ? getKit(getPrimaryKitForFish(fish), language)
      : water
        ? getKit(water.kitId, language)
        : undefined;

    let chosen: Kit;
    let overBudget = false;

    if (budget !== undefined && affordable.length === 0) {
      // Nothing fits the budget — say so honestly, but still show the kit that matches the fish/water.
      chosen = preferred ?? cheapest;
      overBudget = true;
    } else if (preferred) {
      if (budget === undefined || preferred.price <= budget) {
        chosen = preferred;
      } else {
        overBudget = true;
        const matchingFishAlt = affordable.find((kit) => (fish ? kit.fishIds.includes(fish) : false));
        chosen = matchingFishAlt ?? affordable[0] ?? cheapest;
      }
    } else if (budget !== undefined) {
      chosen = affordable[affordable.length - 1] ?? cheapest;
    } else {
      chosen = getKit('storm-weather', language);
    }

    const outKits: KitId[] = [chosen.id];
    if (rough && chosen.id !== 'storm-weather') outKits.push('storm-weather');

    let text: string;
    if (budget !== undefined && affordable.length === 0) {
      // The budget is below the cheapest ready kit: lead with an honest budget tip.
      text = `${t('aiBudgetTip')} ${t('readyKits')} — ${currency(cheapest.price)}. ${t('aiKitIntro')} ${chosen.name}. ${chosen.description}`;
    } else if (water && preferred && chosen.id === preferred.id) {
      text = `${water.name} (${water.region}). ${t('aiWaterIntro')} ${chosen.name}. ${chosen.description}`;
    } else if (!preferred) {
      // Weather-only request: explain the weather, then offer the weather kit.
      text = `${t('aiWeatherAnswer')} ${t('aiKitIntro')} ${chosen.name}. ${chosen.description}`;
    } else {
      text = `${t('aiKitIntro')} ${chosen.name}. ${chosen.description}`;
    }

    if (budget !== undefined && !overBudget) text += budgetLine(chosen);
    else if (overBudget && affordable.length > 0) text += budgetLine(chosen);
    if (rough) text += ` ${t('aiWeatherAnswer')}`;

    return { text, kitIds: outKits, waterId: water?.id };
  }

  // 2. Beginner rod question.
  if (wantsRod) {
    const candidates: KitId[] = ['perch-light', 'pike-start'];
    const fitting = budget === undefined
      ? candidates
      : candidates.filter((id) => getKit(id, language).price <= budget);
    const chosenIds: KitId[] = fitting.length
      ? fitting
      : [affordable[0]?.id ?? cheapest.id];
    let text = t('aiRodAnswer');
    if (budget !== undefined) {
      text += budgetLine(getKit(chosenIds[0], language));
    }
    return { text, kitIds: chosenIds };
  }

  // 3. Beginner FAQ (delivery, payment, returns).
  if (faqKey) return { text: t(faqKey), kitIds: [] };

  // 4. Could not understand the request — ask for fish / water / weather.
  return { text: t('aiClarify'), kitIds: [] };
}
