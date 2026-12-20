import type { LanguageCode } from '@/data/translations';

export type BrandId = 'hookline' | 'stormline' | 'aquabait';
export type BrandKind = 'own' | 'partner';
export type BrandIcon = 'fish' | 'wind' | 'waves';

type BrandContent = {
  tagline: string;
  description: string;
};

type BrandBase = {
  id: BrandId;
  name: string;
  kind: BrandKind;
  icon: BrandIcon;
  content: Record<LanguageCode, BrandContent>;
};

const brandBases: BrandBase[] = [
  {
    id: 'hookline',
    name: 'Hook & Line',
    kind: 'own',
    icon: 'fish',
    content: {
      en: {
        tagline: 'Rods, reels and lines tuned for real water',
        description: 'Our flagship own brand: River Pro rods, Aurora reels and Force lines, designed with experienced anglers and tested on lakes and rivers.',
      },
      uk: {
        tagline: 'Вудилища, котушки й ліски, налаштовані під реальну воду',
        description: 'Наша флагманська власна марка: вудилища River Pro, котушки Aurora та ліски Force, створені з досвідченими рибалками й перевірені на озерах і річках.',
      },
      pl: {
        tagline: 'Wędki, kołowrotki i żyłki stworzone na prawdziwą wodę',
        description: 'Nasza flagowa marka własna: wędki River Pro, kołowrotki Aurora i żyłki Force, tworzone z doświadczonymi wędkarzami i testowane na jeziorach i rzekach.',
      },
      de: {
        tagline: 'Ruten, Rollen und Schnüre für echtes Wasser',
        description: 'Unsere wichtigste Eigenmarke: River-Pro-Ruten, Aurora-Rollen und Force-Schnüre, entwickelt mit erfahrenen Anglerinnen und Anglern und an Seen und Flüssen getestet.',
      },
      fr: {
        tagline: 'Cannes, moulinets et fils pensés pour l’eau réelle',
        description: 'Notre marque propre phare : cannes River Pro, moulinets Aurora et fils Force, conçus avec des pêcheurs expérimentés et testés en lacs et rivières.',
      },
      es: {
        tagline: 'Cañas, carretes y líneas afinados para el agua real',
        description: 'Nuestra marca propia principal: cañas River Pro, carretes Aurora y líneas Force, diseñados con pescadores expertos y probados en lagos y ríos.',
      },
      it: {
        tagline: 'Canne, mulinelli e lenze tarati sulla vera acqua',
        description: 'Il nostro marchio proprietario di punta: canne River Pro, mulinelli Aurora e lenze Force, progettati con pescatori esperti e testati su laghi e fiumi.',
      },
      ro: {
        tagline: 'Lansete, mulinete și fire reglate pentru apa reală',
        description: 'Marca noastră proprie principală: lansete River Pro, mulinete Aurora și fire Force, create împreună cu pescari experimentați și testate pe lacuri și râuri.',
      },
      tr: {
        tagline: 'Gerçek su için ayarlanmış kamış, makine ve misinalar',
        description: 'Amiral gemisi kendi markamız: River Pro kamışlar, Aurora makineler ve Force misinalar; deneyimli balıkçılarla tasarlandı, göl ve nehirlerde test edildi.',
      },
      cs: {
        tagline: 'Pruty, navijáky a vlasce laděné na skutečnou vodu',
        description: 'Naše vlajková vlastní značka: pruty River Pro, navijáky Aurora a vlasce Force, navržené se zkušenými rybáři a testované na jezerech a řekách.',
      },
    },
  },
  {
    id: 'stormline',
    name: 'Stormline',
    kind: 'own',
    icon: 'wind',
    content: {
      en: {
        tagline: 'All-weather gear for long days on the bank',
        description: 'Our own outdoor label: Storm Shell jackets, Dry Bag 20L and the Stormline Pro drop — protection from rain, spray and mud.',
      },
      uk: {
        tagline: 'Всепогодне спорядження для довгих днів на березі',
        description: 'Наша власна марка одягу й аксесуарів: куртки Storm Shell, Dry Bag 20L і нова серія Stormline Pro — захист від дощу, бризок і бруду.',
      },
      pl: {
        tagline: 'Sprzęt na każdą pogodę na długie dni nad wodą',
        description: 'Nasza własna marka odzieży i akcesoriów: kurtki Storm Shell, Dry Bag 20L i nowa seria Stormline Pro — ochrona przed deszczem, bryzgami i błotem.',
      },
      de: {
        tagline: 'Ganzjahres-Ausrüstung für lange Tage am Wasser',
        description: 'Unsere eigene Outdoor-Marke: Storm-Shell-Jacken, Dry Bag 20L und die neue Stormline-Pro-Serie — Schutz vor Regen, Gischt und Schlamm.',
      },
      fr: {
        tagline: 'Équipement tous temps pour de longues journées au bord de l’eau',
        description: 'Notre marque outdoor : vestes Storm Shell, Dry Bag 20L et la nouvelle série Stormline Pro — une protection contre la pluie, les embruns et la boue.',
      },
      es: {
        tagline: 'Equipo para todo clima para largos días junto al agua',
        description: 'Nuestra marca propia de exterior: chaquetas Storm Shell, Dry Bag 20L y la nueva serie Stormline Pro: protección contra lluvia, salpicaduras y barro.',
      },
      it: {
        tagline: 'Attrezzatura per ogni tempo per lunghe giornate sulla riva',
        description: 'Il nostro marchio outdoor: giacche Storm Shell, Dry Bag 20L e la nuova serie Stormline Pro — protezione da pioggia, schizzi e fango.',
      },
      ro: {
        tagline: 'Echipament pentru orice vreme pentru zile lungi pe mal',
        description: 'Marca noastră proprie de exterior: jachete Storm Shell, Dry Bag 20L și noua serie Stormline Pro — protecție împotriva ploii, stropilor și noroiului.',
      },
      tr: {
        tagline: 'Kıyıda uzun günler için her hava koşuluna uygun ekipman',
        description: 'Kendi dış mekân markamız: Storm Shell ceketler, Dry Bag 20L ve yeni Stormline Pro serisi — yağmur, serpinti ve çamura karşı koruma.',
      },
      cs: {
        tagline: 'Výbava do každého počasí na dlouhé dny u vody',
        description: 'Naše vlastní outdoorová značka: bundy Storm Shell, Dry Bag 20L a nová řada Stormline Pro — ochrana před deštěm, vodní tříští a blátem.',
      },
    },
  },
  {
    id: 'aquabait',
    name: 'Aqua Bait',
    kind: 'partner',
    icon: 'waves',
    content: {
      en: {
        tagline: 'Lures and monofilament lines for everyday fishing',
        description: 'Partner brand: proven lures and monofilament lines that pair perfectly with Hook & Line rods and reels.',
      },
      uk: {
        tagline: 'Приманки та монофільні ліски для щоденної риболовлі',
        description: 'Бренд-партнер: перевірені приманки й монофільні ліски, що ідеально поєднуються з вудилищами та котушками Hook & Line.',
      },
      pl: {
        tagline: 'Przynęty i żyłki monofilamentowe na codzienne łowienie',
        description: 'Marka partnerska: sprawdzone przynęty i żyłki monofilamentowe, które idealnie łączą się z wędkami i kołowrotkami Hook & Line.',
      },
      de: {
        tagline: 'Köder und monofile Schnüre fürs tägliche Angeln',
        description: 'Partner marka: bewährte Köder und monofile Schnüre, die perfekt zu Hook-&-Line-Ruten und -Rollen passen.',
      },
      fr: {
        tagline: 'Leurres et fils monofilaments pour la pêche quotidienne',
        description: 'Marque partenaire : leurres et fils monofilaments éprouvés, parfaits avec les cannes et moulinets Hook & Line.',
      },
      es: {
        tagline: 'Señuelos y líneas de monofilamento para la pesca diaria',
        description: 'Marca asociada: señuelos y líneas de monofilamento probados que combinan a la perfección con cañas y carretes Hook & Line.',
      },
      it: {
        tagline: 'Esche e lenze monofilamento per la pesca quotidiana',
        description: 'Marchio partner: esche e lenze monofilamento collaudate, perfette con canne e mulinelli Hook & Line.',
      },
      ro: {
        tagline: 'Năluci și fire monofilament pentru pescuitul zilnic',
        description: 'Brand partener: năluci și fire monofilament dovedite, care se potrivesc perfect cu lansetele și mulinetele Hook & Line.',
      },
      tr: {
        tagline: 'Günlük balıkçılık için yemler ve misinalar',
        description: 'İş ortağı marka: Hook & Line kamış ve makineleriyle mükemmel uyum sağlayan kanıtlanmış yemler ve misinalar.',
      },
      cs: {
        tagline: 'Nástrahy a monofilní vlasce pro každodenní rybaření',
        description: 'Partnerská značka: osvědčené nástrahy a monofilní vlasce, které dokonale ladí s pruty a navijáky Hook & Line.',
      },
    },
  },
];

export type Brand = {
  id: BrandId;
  name: string;
  kind: BrandKind;
  icon: BrandIcon;
  tagline: string;
  description: string;
};

export const brandIds: BrandId[] = brandBases.map((brand) => brand.id);

export function getBrandName(id: BrandId): string {
  return brandBases.find((brand) => brand.id === id)?.name ?? id;
}

export function getBrand(id: BrandId, language: LanguageCode): Brand {
  const base = brandBases.find((brand) => brand.id === id) ?? brandBases[0];
  const content = base.content[language] ?? base.content.en;
  return {
    id: base.id,
    name: base.name,
    kind: base.kind,
    icon: base.icon,
    tagline: content.tagline,
    description: content.description,
  };
}

export function getBrands(language: LanguageCode): Brand[] {
  return brandBases.map((base) => getBrand(base.id, language));
}
