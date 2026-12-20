import type { LanguageCode, TranslationKey } from '@/data/translations';
import { localizeWithUk, pickLocalized } from '@/data/localize';
import type { Localized } from '@/data/localize';
import { getProducts } from '@/data/products';

export type FishId =
  | 'pike'
  | 'perch'
  | 'zander'
  | 'carp'
  | 'trout'
  | 'catfish'
  | 'bream'
  | 'crucian'
  | 'roach'
  | 'tench'
  | 'chub'
  | 'asp'
  | 'burbot';
export type KitId = 'pike-start' | 'perch-light' | 'carp-calm' | 'feeder-start' | 'storm-weather';
export type WaterType = 'reservoir' | 'river' | 'lake' | 'estuary';

export type Fish = {
  id: FishId;
  name: string;
  hint: string;
};

export type KitItem = {
  productId: string;
  quantity: number;
};

export type Kit = {
  id: KitId;
  name: string;
  description: string;
  baitTip: string;
  /** Empty means the kit fits every fish (weather / comfort kit). */
  fishIds: FishId[];
  items: KitItem[];
  price: number;
};

export type WaterWeather = {
  temperature: number;
  pressure: number;
  windSpeed: number;
  precipitation: number;
  cloudCover: number;
  weatherCode: number;
};

export type Waterbody = {
  id: string;
  name: string;
  region: string;
  type: WaterType;
  lat: number;
  lng: number;
  description: string;
  fishIds: FishId[];
  kitId: KitId;
  fallbackWeather: WaterWeather;
};

export const fishIds: FishId[] = [
  'pike',
  'perch',
  'zander',
  'carp',
  'trout',
  'catfish',
  'bream',
  'crucian',
  'roach',
  'tench',
  'chub',
  'asp',
  'burbot',
];

type FishContent = {
  name: string;
  hint: string;
};

type FishTranslation = { en: FishContent } & Partial<Record<LanguageCode, FishContent>>;

const fishContent: Record<FishId, FishTranslation> = {
  pike: {
    en: { name: 'Pike', hint: 'Active predator in reeds and near the bank — best at dawn and in cool weather.' },
    uk: { name: 'Щука', hint: 'Активний хижак у очереті та біля берега — найкраще на світанку й у прохолоду.' },
    pl: { name: 'Szczupak', hint: 'Aktywny drapieżnik w trzcinach i przy brzegu — najlepiej o świcie i w chłodniejsze dni.' },
    de: { name: 'Hecht', hint: 'Aktiver Räuber in Schilf und Ufernähe — am besten im Morgengrauen und bei kühlem Wetter.' },
    fr: { name: 'Brochet', hint: 'Prédateur actif dans les roseaux et près des berges — idéal à l’aube et par temps frais.' },
    es: { name: 'Lucio', hint: 'Depredador activo entre juncos y cerca de la orilla: mejor al amanecer y con frío.' },
    it: { name: 'Luccio', hint: 'Predatore attivo tra i canneti e vicino alla riva: meglio all’alba e con il fresco.' },
    ro: { name: 'Știucă', hint: 'Prădător activ printre stuf și lângă mal — cel mai bine în zori și pe vreme răcoroasă.' },
    tr: { name: 'Turna', hint: 'Sazlıklarda ve kıyıya yakın aktif bir avcı — en iyisi şafakta ve serin havada.' },
    cs: { name: 'Štika', hint: 'Aktivní predátor v rákosí a u břehu — nejlépe za úsvitu a v chladnějším počasí.' },
  },
  perch: {
    en: { name: 'Perch', hint: 'Small but eager — a great first fish for beginner spinning.' },
    uk: { name: 'Окунь', hint: 'Невеликий, але жадібний — чудова перша риба для новачка зі спінінгом.' },
    pl: { name: 'Okoń', hint: 'Niewielki, ale chętny — świetna pierwsza ryba dla początkującego spinningisty.' },
    de: { name: 'Barsch', hint: 'Klein, aber bissfreudig — der ideale erste Fisch für Einsteiger am Spinnfischen.' },
    fr: { name: 'Perche', hint: 'Petite mais vorace — le premier poisson idéal pour débuter au lancer.' },
    es: { name: 'Perca', hint: 'Pequeña pero voraz: el primer pez ideal para empezar con el spinning.' },
    it: { name: 'Persico', hint: 'Piccolo ma vorace: il primo pesce ideale per iniziare con lo spinning.' },
    ro: { name: 'Biban', hint: 'Mic, dar lacom — prima captură ideală pentru începători la spinning.' },
    tr: { name: 'Levrek', hint: 'Küçük ama iştahlı — yeni başlayanlar için spin avında harika bir ilk balık.' },
    cs: { name: 'Okoun', hint: 'Malý, ale dravý — skvělá první ryba pro začátečníky se spiningem.' },
  },
  zander: {
    en: { name: 'Zander', hint: 'Likes deep edges, current and cloudy days; best at dusk.' },
    uk: { name: 'Судак', hint: 'Любить глибокі бровки, течію та похмурі дні; найкраще на сутінках.' },
    pl: { name: 'Sandacz', hint: 'Lubi głębokie krawędzie, nurt i pochmurne dni; najlepiej o zmierzchu.' },
    de: { name: 'Zander', hint: 'Mag tiefe Kanten, Strömung und trübe Tage; am besten in der Dämmerung.' },
    fr: { name: 'Sandre', hint: 'Aime les cassures profondes, le courant et les jours couverts ; surtout au crépuscule.' },
    es: { name: 'Lucioperca', hint: 'Prefiere bordes profundos, corriente y días nublados; mejor al anochecer.' },
    it: { name: 'Lucioperca', hint: 'Ama i fondali profondi, la corrente e le giornate nuvolose; meglio al crepuscolo.' },
    ro: { name: 'Șalău', hint: 'Preferă pragurile adânci, curentul și zilele înnorate; cel mai bine la amurg.' },
    tr: { name: 'Sudak', hint: 'Derin kenarları, akıntıyı ve kapalı günleri sever; en iyisi alacakaranlıkta.' },
    cs: { name: 'Candát', hint: 'Má rád hluboké hrany, proud a zatažené dny; nejlépe za soumraku.' },
  },
  carp: {
    en: { name: 'Carp', hint: 'Warm, calm water and patience; a strong fighter on float or feeder.' },
    uk: { name: 'Короп', hint: 'Тепла спокійна вода й терпіння; сильний боєць на поплавок чи фідер.' },
    pl: { name: 'Karp', hint: 'Ciepła, spokojna woda i cierpliwość; silny zawodnik na spławik lub feeder.' },
    de: { name: 'Karpfen', hint: 'Warmes, ruhiges Wasser und Geduld; ein starker Kämpfer an Pose oder Feeder.' },
    fr: { name: 'Carpe', hint: 'Eau chaude, calme et patience ; un combattant solide à la flotte ou au feeder.' },
    es: { name: 'Carpa', hint: 'Agua cálida, calma y paciencia; un luchador fuerte con flotador o feeder.' },
    it: { name: 'Carpa', hint: 'Acqua calda, calma e pazienza; un combattente forte a galleggiante o feeder.' },
    ro: { name: 'Crap', hint: 'Apă caldă, liniștită și răbdare; un luptător puternic la plută sau feeder.' },
    tr: { name: 'Sazan', hint: 'Ilık, durgun su ve sabır; şamandıra veya feeder ile güçlü bir savaşçı.' },
    cs: { name: 'Kapr', hint: 'Teplá klidná voda a trpělivost; silný bojovník na plavanou nebo feeder.' },
  },
  trout: {
    en: { name: 'Trout', hint: 'Cold, clear and oxygen-rich streams; light tackle and careful handling.' },
    uk: { name: 'Форель', hint: 'Холодні чисті потоки з киснем; легкі снасті й дбайливе поводження.' },
    pl: { name: 'Pstrąg', hint: 'Zimne, czyste i tlenione strumienie; lekkie zestawy i ostrożne obchodzenie się z rybą.' },
    de: { name: 'Forelle', hint: 'Kalte, klare, sauerstoffreiche Bäche; leichtes Gerät und sorgsamer Umgang.' },
    fr: { name: 'Truite', hint: 'Ruisseaux froids, clairs et bien oxygénés ; matériel léger et manipulation délicate.' },
    es: { name: 'Trucha', hint: 'Arroyos fríos, claros y oxigenados; equipo ligero y manejo cuidadoso.' },
    it: { name: 'Trota', hint: 'Torrenti freddi, limpidi e ossigenati; attrezzatura leggera e manipolazione delicata.' },
    ro: { name: 'Păstrăv', hint: 'Pâraie reci, limpezi și bogate în oxigen; echipament ușor și manipulare atentă.' },
    tr: { name: 'Alabalık', hint: 'Soğuk, berrak ve oksijenli dereler; hafif takım ve özenli tutuş.' },
    cs: { name: 'Pstruh', hint: 'Studené, čisté a okysličené potoky; lehká výbava a šetrné zacházení.' },
  },
  catfish: {
    en: { name: 'Catfish', hint: 'Warm evenings and deep pools; needs heavy gear and a strong line.' },
    uk: { name: 'Сом', hint: 'Теплі вечори й глибокі ями; потрібні міцні снасті та сильна ліска.' },
    pl: { name: 'Sum', hint: 'Ciepłe wieczory i głębokie doły; wymaga mocnego sprzętu i wytrzymałej żyłki.' },
    de: { name: 'Wels', hint: 'Warme Abende und tiefe Löcher; braucht kräftiges Gerät und eine starke Schnur.' },
    fr: { name: 'Silure', hint: 'Soirées chaudes et fosses profondes ; il faut du matériel solide et un fil résistant.' },
    es: { name: 'Siluro', hint: 'Tardes cálidas y pozas profundas; necesita equipo resistente y una línea fuerte.' },
    it: { name: 'Siluro', hint: 'Sere calde e buche profonde; servono attrezzatura robusta e una lenza forte.' },
    ro: { name: 'Somn', hint: 'Seri calde și gropi adânci; are nevoie de echipament robust și fir rezistent.' },
    tr: { name: 'Yayın', hint: 'Sıcak akşamlar ve derin çukurlar; sağlam takım ve güçlü misina gerekir.' },
    cs: { name: 'Sumec', hint: 'Teplé večery a hluboké tůně; chce to pevnou výbavu a silný vlasec.' },
  },
  bream: {
    en: { name: 'Bream', hint: 'Bottom feeder with a cautious bite — feeder or float with groundbait works best in calm water.' },
    uk: { name: 'Лящ', hint: 'Донна риба з обережною поклівкою — найкраще фідер або поплавок із прикормкою на спокійній воді.' },
  },
  crucian: {
    en: { name: 'Crucian carp', hint: 'Lives in warm ponds and quiet bays; a float rig with a small hook and corn or worm is hard to beat.' },
    uk: { name: 'Карась', hint: 'Мешкає в теплих ставках і тихих затоках; поплавкова снасть із дрібним гачком на кукурудзу чи черв’яка — поза конкуренцією.' },
  },
  roach: {
    en: { name: 'Roach', hint: 'Lively fish that bites all season; try a light float rig with maggots or bread crumb close to the bank.' },
    uk: { name: 'Плотва', hint: 'Жвава риба, що клює весь сезон; спробуйте легку поплавкову снасть на опариша чи хлібний м’якуш біля берега.' },
  },
  tench: {
    en: { name: 'Tench', hint: 'Strong fighter in warm, weedy water; fish feeder or float at dawn near lily pads.' },
    uk: { name: 'Лин', hint: 'Сильний боєць у теплій воді з водоростями; ловіть фідером чи поплавком на світанку біля латаття.' },
  },
  chub: {
    en: { name: 'Chub', hint: 'Loves current and overhanging branches; light spinning with a small wobbler or spinner works on clear rivers.' },
    uk: { name: 'Головень', hint: 'Любить течію та навислі над водою гілки; на чистих річках працює легкий спінінг із дрібним воблером чи блешнею.' },
  },
  asp: {
    en: { name: 'Asp', hint: 'Fast predator of open water and currents; chase it with a minnow or spinner at dawn and dusk.' },
    uk: { name: 'Жерех', hint: 'Швидкий хижак відкритої води та течій; ловіть на мінноу чи блешню на світанку та сутінках.' },
  },
  burbot: {
    en: { name: 'Burbot', hint: 'Nocturnal bottom predator in cold rivers and lakes; fish jig or feeder with a piece of fish or worm at night.' },
    uk: { name: 'Минь', hint: 'Нічний донний хижак холодних річок і озер; ловіть на джиг або фідер із шматочком риби чи черв’яком уночі.' },
  },
};

type KitContent = { name: string; description: string; baitTip: string };

type KitBase = {
  id: KitId;
  fishIds: FishId[];
  items: KitItem[];
  content: { en: KitContent } & Partial<Record<LanguageCode, KitContent>>;
};

const kitBases: KitBase[] = [
  {
    id: 'pike-start',
    fishIds: ['pike', 'zander', 'asp'],
    items: [
      { productId: 'river-pro-240', quantity: 1 },
      { productId: 'reel-aurora-2500', quantity: 1 },
      { productId: 'braid-force-015', quantity: 1 },
      { productId: 'minnow-70', quantity: 1 },
    ],
    content: {
      en: {
        name: 'Pike Start Kit',
        description: 'Everything a beginner needs for pike and zander: rod, reel, braid and a proven minnow lure.',
        baitTip: 'Cast the 7 cm minnow along reed edges and drop-offs, retrieve slowly with short pauses.',
      },
      uk: {
        name: 'Набір «Щука Старт»',
        description: 'Усе, що потрібно новачку для щуки та судака: вудилище, котушка, плетінка й перевірений воблер.',
        baitTip: 'Кидайте 7-см мінноу вздовж очерету та бровок, ведіть повільно з короткими паузами.',
      },
      pl: {
        name: 'Zestaw Szczupak Start',
        description: 'Wszystko, czego potrzebuje początkujący na szczupaka i sandacza: wędka, kołowrotek, plecionka i sprawdzony wobler.',
        baitTip: 'Prowadź 7-centymetrowego minnowa wzdłuż trzcin i krawędzi, powoli, z krótkimi pauzami.',
      },
      de: {
        name: 'Hecht-Start-Set',
        description: 'Alles für Einsteiger auf Hecht und Zander: Rute, Rolle, Geflecht und ein bewährter Wobbler.',
        baitTip: 'Führe den 7-cm-Minnow langsam mit kurzen Pausen an Schilfkanten und Kanten entlang.',
      },
      fr: {
        name: 'Kit Brochet Débutant',
        description: 'Tout ce qu’il faut pour débuter la pêche du brochet et du sandre : canne, moulinet, tresse et un leurre éprouvé.',
        baitTip: 'Lancez le minnow de 7 cm le long des roseaux et des cassures, ramenez lentement avec de courtes pauses.',
      },
      es: {
        name: 'Kit Lucio Inicial',
        description: 'Todo lo que necesita un principiante para lucio y lucioperca: caña, carrete, trenzado y un señuelo probado.',
        baitTip: 'Lanza el minnow de 7 cm junto a juncos y bordes, recoge despacio con pausas cortas.',
      },
      it: {
        name: 'Kit Luccio Base',
        description: 'Tutto ciò che serve a un principiante per luccio e lucioperca: canna, mulinello, treccia ed esca collaudata.',
        baitTip: 'Lancia il minnow da 7 cm lungo i canneti e i salti di fondo, recupera lento con brevi pause.',
      },
      ro: {
        name: 'Kit Știucă Începător',
        description: 'Tot ce are nevoie un începător pentru știucă și șalău: lansetă, mulinetă, fir împletit și o nălucă dovedită.',
        baitTip: 'Lansează minnow-ul de 7 cm de-a lungul stufului și pragurilor, recuperează lent cu pauze scurte.',
      },
      tr: {
        name: 'Turna Başlangıç Seti',
        description: 'Turna ve sudak için yeni başlayanın ihtiyacı olan her şey: kamış, makine, örgü misina ve kanıtlanmış bir yem.',
        baitTip: '7 cm minnow’u sazlık kenarları ve derinlik geçişleri boyunca atın, kısa duraklamalarla yavaş çekin.',
      },
      cs: {
        name: 'Sada Štika Start',
        description: 'Vše, co začátečník potřebuje na štiku a candáta: prut, naviják, pletenka a osvědčená nástraha.',
        baitTip: 'Házej 7cm minnow podél rákosí a hran, veď ho pomalu s krátkými pauzami.',
      },
    },
  },
  {
    id: 'perch-light',
    fishIds: ['perch', 'trout', 'chub'],
    items: [
      { productId: 'river-pro-240', quantity: 1 },
      { productId: 'reel-aurora-2500', quantity: 1 },
      { productId: 'line-clear-025', quantity: 1 },
      { productId: 'minnow-70', quantity: 1 },
    ],
    content: {
      en: {
        name: 'Perch Light Kit',
        description: 'A light, forgiving setup for perch and trout: sensitive rod, smooth reel, clear line and a small lure.',
        baitTip: 'Twitch the minnow near snags and reeds; the 0.25 mm line keeps small lures lively.',
      },
      uk: {
        name: 'Набір «Окунь Легкий»',
        description: 'Легкі й прощальні снасті для окуня та форелі: чутливе вудилище, плавна котушка, прозора ліска й маленька приманка.',
        baitTip: 'Твічте мінноу біля корчів і очерету; ліска 0,25 мм зберігає гру маленьких приманок.',
      },
      pl: {
        name: 'Zestaw Okoń Light',
        description: 'Lekki, wybaczający błędy zestaw na okonia i pstrąga: czuła wędka, płynny kołowrotek, żyłka i mała przynęta.',
        baitTip: 'Twitchuj minnowa przy zaczepach i trzcinach; żyłka 0,25 mm utrzymuje żywą pracę małych przynęt.',
      },
      de: {
        name: 'Barsch-Leicht-Set',
        description: 'Leichtes, fehlerverzeihendes Gerät für Barsch und Forelle: sensible Rute, laufruhige Rolle, klare Schnur und kleiner Köder.',
        baitTip: 'Twitche den Minnow an Hindernissen und Schilf; die 0,25-mm-Schnur hält kleine Köder lebendig.',
      },
      fr: {
        name: 'Kit Perche Léger',
        description: 'Un montage léger et indulgent pour la perche et la truite : canne sensible, moulinet doux, fil clair et petit leurre.',
        baitTip: 'Twitchez le minnow près des branches et des roseaux ; le fil de 0,25 mm garde les petits leurres vifs.',
      },
      es: {
        name: 'Kit Perca Ligero',
        description: 'Equipo ligero y indulgente para perca y trucha: caña sensible, carrete suave, línea clara y señuelo pequeño.',
        baitTip: 'Trabaja el minnow con tirones cerca de ramas y juncos; la línea de 0,25 mm mantiene vivos los señuelos pequeños.',
      },
      it: {
        name: 'Kit Persico Light',
        description: 'Attrezzatura leggera e perdonante per persico e trota: canna sensibile, mulinello fluido, lenza chiara ed esca piccola.',
        baitTip: 'Twitcha il minnow vicino a rami e canneti; la lenza da 0,25 mm mantiene vivaci le esche piccole.',
      },
      ro: {
        name: 'Kit Biban Light',
        description: 'Echipament ușor și iertător pentru biban și păstrăv: lansetă sensibilă, mulinetă fluină, fir transparent și nălucă mică.',
        baitTip: 'Twitch-uiește minnow-ul lângă crengi și stuf; firul de 0,25 mm păstrează nălucile mici vii.',
      },
      tr: {
        name: 'Levrek Hafif Set',
        description: 'Levrek ve alabalık için hafif, bağışlayıcı bir takım: hassas kamış, akıcı makine, şeffaf misina ve küçük yem.',
        baitTip: 'Minnow’u dal ve sazlık kenarlarında twitchleyin; 0,25 mm misina küçük yemleri canlı tutar.',
      },
      cs: {
        name: 'Sada Okoun Light',
        description: 'Lehká a vstřícná sestava na okouna a pstruha: citlivý prut, hladký naviják, čirý vlasec a malá nástraha.',
        baitTip: 'Twitchuj minnow u překážek a rákosí; vlasec 0,25 mm udrží malé nástrahy živé.',
      },
    },
  },
  {
    id: 'carp-calm',
    fishIds: ['carp', 'catfish', 'burbot'],
    items: [
      { productId: 'river-pro-240', quantity: 1 },
      { productId: 'reel-aurora-2500', quantity: 1 },
      { productId: 'line-clear-025', quantity: 1 },
    ],
    content: {
      en: {
        name: 'Carp Calm Kit',
        description: 'A patient setup for carp and catfish in still water: rod, reel and a clear line that stays invisible in calm ponds.',
        baitTip: 'Fish calm bays at dawn with corn, boilies or worms; keep the bait in one spot and stay quiet.',
      },
      uk: {
        name: 'Набір «Короп Спокій»',
        description: 'Спокійні снасті для коропа й сома на стоячій воді: вудилище, котушка та прозора ліска, непомітна в тихому ставку.',
        baitTip: 'Ловіть у тихих затоках на світанку на кукурудзу, бойли чи черв’яка; тримайте приманку в одній точці й не шуміть.',
      },
      pl: {
        name: 'Zestaw Karp Spokój',
        description: 'Cierpliwy zestaw na karpia i suma na stojącej wodzie: wędka, kołowrotek i przezroczysta żyłka niewidoczna w spokojnym stawie.',
        baitTip: 'Łów w cichych zatokach o świcie na kukurydzę, kulki lub robaki; trzymaj przynętę w jednym miejscu i zachowaj ciszę.',
      },
      de: {
        name: 'Karpfen-Ruhe-Set',
        description: 'Ein geduldiges Set für Karpfen und Wels im Stillwasser: Rute, Rolle und eine klare Schnur, die im ruhigen Teich unsichtbar bleibt.',
        baitTip: 'Befische ruhige Buchten im Morgengrauen mit Mais, Boilies oder Würmern; halte den Köder an einem Platz und bleib leise.',
      },
      fr: {
        name: 'Kit Carpe Tranquille',
        description: 'Un montage patient pour la carpe et le silure en eau calme : canne, moulinet et un fil clair invisible dans les étangs tranquilles.',
        baitTip: 'Pêchez les baies calmes à l’aube avec maïs, bouillettes ou vers ; gardez l’appât au même endroit et restez discret.',
      },
      es: {
        name: 'Kit Carpa Calma',
        description: 'Equipo paciente para carpa y siluro en agua tranquila: caña, carrete y una línea transparente invisible en estanques calmados.',
        baitTip: 'Pesca bahías tranquilas al amanecer con maíz, boilies o gusanos; mantén el cebo en un punto y guarda silencio.',
      },
      it: {
        name: 'Kit Carpa Calma',
        description: 'Attrezzatura paziente per carpa e siluro in acqua ferma: canna, mulinello e lenza chiara invisibile negli stagni tranquilli.',
        baitTip: 'Pesca baie tranquille all’alba con mais, boilies o vermi; tieni l’esca in un punto e resta silenzioso.',
      },
      ro: {
        name: 'Kit Crap Liniște',
        description: 'Echipament răbdător pentru crap și somn în apă stătătoare: lansetă, mulinetă și fir transparent, invizibil în iazurile liniștite.',
        baitTip: 'Pescuiește golfurile liniștite în zori cu porumb, boilies sau râme; ține nada într-un singur loc și fă liniște.',
      },
      tr: {
        name: 'Sazan Sakin Set',
        description: 'Durgun suda sazan ve yayın için sabırlı bir takım: kamış, makine ve sakin göletlerde görünmeyen şeffaf misina.',
        baitTip: 'Şafakta sakin koyları mısır, boilie veya solucanla avlayın; yemi tek noktada tutun ve sessiz kalın.',
      },
      cs: {
        name: 'Sada Kapr Klid',
        description: 'Trpělivá sestava na kapra a sumce ve stojaté vodě: prut, naviják a čirý vlasec, který v klidném rybníce není vidět.',
        baitTip: 'Rybář klidné zátoky za úsvitu na kukuřici, boilies nebo žížaly; drž nástrahu na jednom místě a buď potichu.',
      },
    },
  },
  {
    id: 'feeder-start',
    fishIds: ['bream', 'crucian', 'roach', 'tench'],
    items: [
      { productId: 'feeder-master-360', quantity: 1 },
      { productId: 'feeder-reel-4000', quantity: 1 },
      { productId: 'line-clear-025', quantity: 1 },
      { productId: 'fluoro-leader-025', quantity: 1 },
    ],
    content: {
      en: {
        name: 'Feeder Start Kit',
        description: 'A calm-water setup for bream, crucian, roach and tench: feeder rod, matching reel, clear line and a fluorocarbon leader.',
        baitTip: 'Mix groundbait with corn or maggots, cast to the same spot every time and watch the quiver tip.',
      },
      uk: {
        name: 'Набір «Фідер Старт»',
        description: 'Снасті для спокійної води під ляща, карася, плотву й лина: фідерне вудилище, відповідна котушка, прозора ліска та флюорокарбоновий поводок.',
        baitTip: 'Змішайте прикормку з кукурудзою чи опаришем, закидайте в одну точку й стежте за вершинкою.',
      },
    },
  },
  {
    id: 'storm-weather',
    fishIds: [],
    items: [
      { productId: 'storm-jacket', quantity: 1 },
      { productId: 'waterproof-bag', quantity: 1 },
    ],
    content: {
      en: {
        name: 'Storm Weather Kit',
        description: 'Stay dry and keep essentials safe when wind and rain roll in: a waterproof shell and a 20 L dry bag.',
        baitTip: 'In rain and wind fish brighter lures, try sheltered bays and keep phone and documents in the dry bag.',
      },
      uk: {
        name: 'Набір «Негода»',
        description: 'Залишайтеся сухими й бережіть речі, коли насувається вітер із дощем: водозахисна куртка та гермомішок на 20 л.',
        baitTip: 'У дощ і вітер беріть яскравіші приманки, обловлюйте затишні затоки, а телефон і документи тримайте в гермомішку.',
      },
      pl: {
        name: 'Zestaw Niepogoda',
        description: 'Pozostań suchy i chroń rzeczy, gdy nadchodzi wiatr z deszczem: wodoodporna kurtka i wodoszczelny worek 20 l.',
        baitTip: 'W deszczu i wietrze używaj jaśniejszych przynęt, obławiaj osłonięte zatoki, a telefon i dokumenty trzymaj w worku.',
      },
      de: {
        name: 'Sturmwetter-Set',
        description: 'Bleib trocken und schütze deine Sachen bei Wind und Regen: wasserfeste Jacke und ein 20-l-Trockenbeutel.',
        baitTip: 'Bei Regen und Wind hellere Köder führen, geschützte Buchten befischen und Handy sowie Papiere im Trockenbeutel halten.',
      },
      fr: {
        name: 'Kit Mauvais Temps',
        description: 'Restez au sec et protégez l’essentiel quand le vent et la pluie arrivent : veste imperméable et sac étanche de 20 l.',
        baitTip: 'Sous la pluie et le vent, utilisez des leurres plus clairs, prospectez les baies abritées et gardez téléphone et papiers au sec.',
      },
      es: {
        name: 'Kit Mal Tiempo',
        description: 'Mantente seco y protege lo esencial cuando llegan viento y lluvia: chaqueta impermeable y bolsa estanca de 20 l.',
        baitTip: 'Con lluvia y viento usa señuelos más claros, prueba bahías resguardadas y guarda móvil y documentos en la bolsa estanca.',
      },
      it: {
        name: 'Kit Maltempo',
        description: 'Resta asciutto e proteggi l’essenziale quando arrivano vento e pioggia: giacca impermeabile e sacca stagna da 20 l.',
        baitTip: 'Con pioggia e vento usa esche più chiare, prova baie riparate e tieni telefono e documenti nella sacca stagna.',
      },
      ro: {
        name: 'Kit Vreme Rea',
        description: 'Rămâi uscat și protejează lucrurile esențiale când vin vântul și ploaia: jachetă impermeabilă și geantă etanșă de 20 l.',
        baitTip: 'Pe ploaie și vânt folosește năluci mai deschise, încearcă golfurile adăpostite și ține telefonul și actele în geanta etanșă.',
      },
      tr: {
        name: 'Fırtına Havası Seti',
        description: 'Rüzgâr ve yağmur bastırınca kuru kalın ve önemli eşyalarınızı koruyun: su geçirmez ceket ve 20 l kuru çanta.',
        baitTip: 'Yağmur ve rüzgârda daha parlak yemler kullanın, korunaklı koyları deneyin; telefon ve belgeleri kuru çantada tutun.',
      },
      cs: {
        name: 'Sada Nepříznivé Počasí',
        description: 'Zůstaň v suchu a ochraň důležité věci, když přijdou vítr a déšť: nepromokavá bunda a suchý vak 20 l.',
        baitTip: 'V dešti a větru ber světlejší nástrahy, prohledej chráněné zátoky a telefon s doklady nech v suchém vaku.',
      },
    },
  },
];

export const kitIds: KitId[] = kitBases.map((kit) => kit.id);

export function getFish(language: LanguageCode): Fish[] {
  return fishIds.map((id) => ({
    id,
    name: fishContent[id][language]?.name ?? fishContent[id].en.name,
    hint: fishContent[id][language]?.hint ?? fishContent[id].en.hint,
  }));
}

export function getFishName(id: FishId, language: LanguageCode): string {
  return fishContent[id]?.[language]?.name ?? fishContent[id]?.en.name ?? id;
}

export function getFishHint(id: FishId, language: LanguageCode): string {
  return fishContent[id]?.[language]?.hint ?? fishContent[id]?.en.hint ?? '';
}

function kitPrice(items: KitItem[]): number {
  const catalog = getProducts('en');
  return items.reduce((sum, item) => {
    const product = catalog.find((entry) => entry.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

export function getKits(language: LanguageCode): Kit[] {
  return kitBases.map((kit) => {
    const content = kit.content[language] ?? kit.content.en;
    return {
      id: kit.id,
      name: content.name,
      description: content.description,
      baitTip: content.baitTip,
      fishIds: kit.fishIds,
      items: kit.items,
      price: kitPrice(kit.items),
    };
  });
}

export function getKit(id: KitId, language: LanguageCode): Kit {
  const kits = getKits(language);
  return kits.find((kit) => kit.id === id) ?? kits[0];
}

export function kitFitsFish(kit: Kit, fishId: FishId | 'all'): boolean {
  return fishId === 'all' || kit.fishIds.length === 0 || kit.fishIds.includes(fishId);
}

export function getPrimaryKitForFish(fishId: FishId | 'all'): KitId {
  if (fishId === 'perch' || fishId === 'trout' || fishId === 'chub') return 'perch-light';
  if (fishId === 'carp' || fishId === 'catfish' || fishId === 'burbot') return 'carp-calm';
  if (fishId === 'bream' || fishId === 'crucian' || fishId === 'roach' || fishId === 'tench') {
    return 'feeder-start';
  }
  return 'pike-start';
}

export function isRainyWeather(code: number): boolean {
  return (code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95;
}

export function weatherKey(code: number): TranslationKey {
  if (code === 0 || code === 1) return 'wmoClear';
  if (code === 2 || code === 3) return 'wmoCloudy';
  if (code === 45 || code === 48) return 'wmoFog';
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'wmoRain';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'wmoSnow';
  if (code >= 95) return 'wmoStorm';
  return 'wmoCloudy';
}

/** 1–10 bite activity estimate from pressure, wind, rain and temperature. */
export function activityScore(weather: WaterWeather, pressureTrend: number): number {
  let score = 6;
  const drift = Math.abs(pressureTrend);
  if (drift <= 1) score += 1.2;
  else if (drift <= 2) score += 0.3;
  else if (drift >= 4) score -= 1.8;
  else score -= 0.8;

  if (weather.pressure >= 1008 && weather.pressure <= 1024) score += 0.8;
  else if (weather.pressure < 1000 || weather.pressure > 1032) score -= 1;

  if (weather.windSpeed >= 3 && weather.windSpeed <= 9) score += 1;
  else if (weather.windSpeed > 22) score -= 2.6;
  else if (weather.windSpeed > 14) score -= 1.2;

  if (weather.precipitation > 4) score -= 1.6;
  else if (weather.precipitation > 1) score -= 0.6;
  else if (weather.precipitation === 0) score += 0.4;

  if (weather.temperature >= 10 && weather.temperature <= 22) score += 1;
  else if (weather.temperature < 2 || weather.temperature > 30) score -= 1.4;

  if (weather.weatherCode >= 95) score -= 1.2;
  else if (weather.weatherCode >= 71 && weather.weatherCode <= 77) score -= 0.8;

  return Math.max(1, Math.min(10, Math.round(score)));
}

type WaterBodyBase = {
  id: string;
  type: WaterType;
  lat: number;
  lng: number;
  fishIds: FishId[];
  kitId: KitId;
  fallbackWeather: WaterWeather;
  name: Localized;
  region: Localized;
  description: Localized;
};

const waterbodyBases: WaterBodyBase[] = [
  {
    id: 'kyiv-reservoir',
    type: 'reservoir',
    lat: 50.77,
    lng: 30.47,
    fishIds: ['pike', 'perch', 'zander', 'catfish', 'bream', 'roach', 'asp'],
    kitId: 'pike-start',
    fallbackWeather: { temperature: 14, pressure: 1012, windSpeed: 13, precipitation: 0, cloudCover: 45, weatherCode: 2 },
    name: localizeWithUk('Kyiv Reservoir', 'Київське водосховище'),
    region: localizeWithUk('Kyiv region', 'Київська область'),
    description: localizeWithUk(
      'The largest reservoir near Kyiv: wide water, lots of flooded snags and a strong pike and zander population.',
      'Найбільше водосховище біля Києва: широка вода, багато затоплених корчів, сильна популяція щуки та судака.',
    ),
  },
  {
    id: 'kaniv-reservoir',
    type: 'reservoir',
    lat: 49.75,
    lng: 31.47,
    fishIds: ['pike', 'zander', 'perch', 'carp', 'bream', 'roach', 'asp'],
    kitId: 'pike-start',
    fallbackWeather: { temperature: 16, pressure: 1015, windSpeed: 10, precipitation: 0, cloudCover: 35, weatherCode: 1 },
    name: localizeWithUk('Kaniv Reservoir', 'Канівське водосховище'),
    region: localizeWithUk('Cherkasy region', 'Черкаська область'),
    description: localizeWithUk(
      'Calm open water with gentle drop-offs — comfortable for a first boat trip and classic spinning for pike and zander.',
      'Спокійна відкрита вода з плавними бровками — зручно для першого виходу на човні та класичного спінінгу на щуку й судака.',
    ),
  },
  {
    id: 'dnipro-rzhyshchiv',
    type: 'river',
    lat: 49.95,
    lng: 31.1,
    fishIds: ['pike', 'perch', 'zander', 'catfish', 'chub', 'asp', 'bream'],
    kitId: 'perch-light',
    fallbackWeather: { temperature: 15, pressure: 1013, windSpeed: 12, precipitation: 0.4, cloudCover: 50, weatherCode: 2 },
    name: localizeWithUk('Dnipro River — Rzhyshchiv', 'Дніпро — Ржищів'),
    region: localizeWithUk('Kyiv region', 'Київська область'),
    description: localizeWithUk(
      'A scenic stretch below the Kaniv dam: current, sandy spits and deep bends where perch and pike hold all season.',
      'Мальовнича ділянка нижче Канівської дамби: течія, піщані коси й глибокі повороти, де окунь і щука тримаються весь сезон.',
    ),
  },
  {
    id: 'dnister-zalishchyky',
    type: 'river',
    lat: 48.7,
    lng: 25.75,
    fishIds: ['trout', 'perch', 'pike', 'zander', 'chub', 'roach', 'burbot'],
    kitId: 'perch-light',
    fallbackWeather: { temperature: 12, pressure: 1018, windSpeed: 7, precipitation: 0.2, cloudCover: 55, weatherCode: 3 },
    name: localizeWithUk('Dnister River — Zalishchyky', 'Дністер — Заліщики'),
    region: localizeWithUk('Ternopil region', 'Тернопільська область'),
    description: localizeWithUk(
      'Clear, cool water in a deep canyon bend: the best beginner-friendly place for trout and light spinning.',
      'Чиста прохолодна вода в глибокому каньйоні: найкраще місце для новачка, щоб спробувати форель і легкий спінінг.',
    ),
  },
  {
    id: 'lake-svityaz',
    type: 'lake',
    lat: 51.48,
    lng: 23.85,
    fishIds: ['carp', 'perch', 'pike', 'catfish', 'bream', 'crucian', 'roach', 'tench'],
    kitId: 'carp-calm',
    fallbackWeather: { temperature: 15, pressure: 1013, windSpeed: 9, precipitation: 0, cloudCover: 40, weatherCode: 2 },
    name: localizeWithUk('Lake Svityaz', 'Озеро Світязь'),
    region: localizeWithUk('Volyn region', 'Волинська область'),
    description: localizeWithUk(
      'Crystal-clear, deep lake with calm reed bays — perfect for a quiet float or feeder session for carp and perch.',
      'Кришталево чисте глибоке озеро з тихими очеретяними затоками — ідеально для спокійної поплавкової чи фідерної ловлі коропа й окуня.',
    ),
  },
  {
    id: 'southern-bug',
    type: 'river',
    lat: 49.1,
    lng: 28.4,
    fishIds: ['carp', 'catfish', 'zander', 'bream', 'crucian', 'tench', 'chub'],
    kitId: 'carp-calm',
    fallbackWeather: { temperature: 18, pressure: 1011, windSpeed: 11, precipitation: 0, cloudCover: 30, weatherCode: 1 },
    name: localizeWithUk('Southern Bug River', 'Південний Буг'),
    region: localizeWithUk('Vinnytsia region', 'Вінницька область'),
    description: localizeWithUk(
      'Warm, slow-flowing river with granite outcrops and deep pools — calm-water fishing for carp and evening catfish.',
      'Тепла повільна річка з гранітними скелями та глибокими ямами — спокійна ловля коропа й вечірнього сома.',
    ),
  },
  {
    id: 'siverskyi-donets',
    type: 'river',
    lat: 49.03,
    lng: 37.57,
    fishIds: ['pike', 'perch', 'zander', 'chub', 'asp', 'roach', 'bream'],
    kitId: 'pike-start',
    fallbackWeather: { temperature: 13, pressure: 1016, windSpeed: 8, precipitation: 0, cloudCover: 50, weatherCode: 2 },
    name: localizeWithUk('Siverskyi Donets — Sviatohirsk', 'Сіверський Донець — Святогірськ'),
    region: localizeWithUk('Donetsk region', 'Донецька область'),
    description: localizeWithUk(
      'Picturesque river with chalk hills, fast runs and quiet backwaters: great for a spinning walk along the bank.',
      'Мальовнича річка з крейдяними пагорбами, швидкими перекатами й тихими заводями: чудово для спінінгової прогулянки берегом.',
    ),
  },
  {
    id: 'dnipro-buh-estuary',
    type: 'estuary',
    lat: 46.65,
    lng: 31.75,
    fishIds: ['zander', 'perch', 'pike', 'catfish', 'asp', 'bream', 'roach'],
    kitId: 'pike-start',
    fallbackWeather: { temperature: 17, pressure: 1014, windSpeed: 15, precipitation: 0, cloudCover: 35, weatherCode: 1 },
    name: localizeWithUk('Dnipro-Buh Estuary', 'Дніпро-Бузький лиман'),
    region: localizeWithUk('Mykolaiv region', 'Миколаївська область'),
    description: localizeWithUk(
      'Wide brackish water with steady breeze: fish the sheltered shoreline for zander and perch, and watch the wind.',
      'Широка солонувата вода з рівним вітром: ловіть у затінених берегах судака й окуня та стежте за вітром.',
    ),
  },
];

export function getWaterbodies(language: LanguageCode): Waterbody[] {
  return waterbodyBases.map((base) => ({
    id: base.id,
    name: pickLocalized(base.name, language),
    region: pickLocalized(base.region, language),
    type: base.type,
    lat: base.lat,
    lng: base.lng,
    description: pickLocalized(base.description, language),
    fishIds: base.fishIds,
    kitId: base.kitId,
    fallbackWeather: base.fallbackWeather,
  }));
}

export const googleMapsUrl = (lat: number, lng: number) =>
  `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
