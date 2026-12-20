import type { FishId } from '@/data/fishing';

export type Review = {
  id: string;
  productId: string;
  author: string;
  location: string;
  date: string;
  rating: number;
  text: string;
  verifiedPurchase: boolean;
  /** Customer catch photo — user-generated content, kept in its original language. */
  photo?: string;
  catchFish?: FishId;
  catchWeight?: string;
};

const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;

/* Reviews are customer-generated content: names, dates and wording stay in the
   language the angler wrote them in on purpose, they are not translated. */
const reviews: Review[] = [
  {
    id: 'rev-rod-1',
    productId: 'river-pro-240',
    author: 'Андрій К.',
    location: 'Київське водосховище',
    date: '2026-06-14',
    rating: 5,
    text: 'Взяв як перше вудилище — за сезон витягнув кількох щук. Чутливе, легке, і з мінноу 7 см працює чудово. Для новачка саме те.',
    verifiedPurchase: true,
    photo: pexels(17213802),
    catchFish: 'pike',
    catchWeight: '3,4 кг',
  },
  {
    id: 'rev-rod-2',
    productId: 'river-pro-240',
    author: 'Marek W.',
    location: 'Rzeka Dniepr',
    date: '2026-07-02',
    rating: 5,
    text: 'Kupiłem pod sandacza i nie żałuję. Test 5–28 g realnie obsługuje i małe gumy, i wobler 7 cm. Sandacz 2,1 kg po pierwszym rzucie z brzegu.',
    verifiedPurchase: true,
    photo: pexels(8878986),
    catchFish: 'zander',
    catchWeight: '2,1 кг',
  },
  {
    id: 'rev-lite-1',
    productId: 'river-lite-210',
    author: 'Тарас Б.',
    location: 'Південний Буг, Вінниця',
    date: '2026-07-18',
    rating: 5,
    text: 'Брав під окуня на мікроджиг: чуйка на покльовку з першого разу, а вага майже не відчувається. Окунь 480 г дав задоволення.',
    verifiedPurchase: true,
    photo: pexels(13615163),
    catchFish: 'perch',
    catchWeight: '480 г',
  },
  {
    id: 'rev-lite-2',
    productId: 'river-lite-210',
    author: 'Jonas K.',
    location: 'Donau, Ulm',
    date: '2026-09-05',
    rating: 4,
    text: 'Leichte Rute, die auch kleine Wobbler sauber beschleunigt. Für Forellen am Bach top, bei starkem Wind wird sie etwas nervös.',
    verifiedPurchase: false,
  },
  {
    id: 'rev-aero-1',
    productId: 'aero-2000',
    author: 'Максим Л.',
    location: 'Дніпро, Київ',
    date: '2026-08-22',
    rating: 5,
    text: 'Легка, тиха й дуже плавна. Судак 1,9 кг на 0,20 шнурі — фрикціон спрацював ідеально, жодного сходу.',
    verifiedPurchase: true,
    photo: pexels(37477174),
    catchFish: 'zander',
    catchWeight: '1,9 кг',
  },
  {
    id: 'rev-aero-2',
    productId: 'aero-2000',
    author: 'Nadia R.',
    location: 'Dnister, Halych',
    date: '2026-06-30',
    rating: 4,
    text: 'Great balance on a 2.10 m rod and the drag is smooth for perch and trout. Would love a spare spool in the box.',
    verifiedPurchase: true,
  },
  {
    id: 'rev-reel-1',
    productId: 'reel-aurora-2500',
    author: 'Daniel S.',
    location: 'Elbe, Hamburg',
    date: '2026-05-21',
    rating: 5,
    text: 'Smooth drag and zero wobble out of the box. I paired it with the River Pro and landed my first proper pike on the second trip.',
    verifiedPurchase: true,
    photo: pexels(15212632),
    catchFish: 'pike',
    catchWeight: '4,0 кг',
  },
  {
    id: 'rev-reel-2',
    productId: 'reel-aurora-2500',
    author: 'Олена М.',
    location: 'Озеро Світязь',
    date: '2026-08-09',
    rating: 4,
    text: 'Котушка рівно кладе ліску, шумів майже немає. Знімаю одну зірочку лише за те, що хотілося б другу шпулю в комплекті.',
    verifiedPurchase: true,
  },
  {
    id: 'rev-lure-1',
    productId: 'minnow-70',
    author: 'Оксана Р.',
    location: 'Дніпро, Ржищів',
    date: '2026-06-28',
    rating: 5,
    text: 'Окуні на 7-см мінноу просто лютують! Гра стабільна навіть на дуже повільній проводці, а гаки тримають рибу без сходів.',
    verifiedPurchase: true,
    photo: pexels(12796774),
    catchFish: 'perch',
    catchWeight: '640 г',
  },
  {
    id: 'rev-lure-2',
    productId: 'minnow-70',
    author: 'Jakub P.',
    location: 'Jezioro Świteź',
    date: '2026-09-12',
    rating: 5,
    text: 'Szczupak 78 cm na pierwszym wyjeździe z tym woblerem. Lotny, dobrze trzyma się w nurcie i nieźle znosi zaczepy w trzcinach.',
    verifiedPurchase: true,
    photo: pexels(7805770),
    catchFish: 'pike',
    catchWeight: '5,2 кг',
  },
  {
    id: 'rev-braid-1',
    productId: 'braid-force-015',
    author: 'Sven B.',
    location: 'Isar, München',
    date: '2026-04-19',
    rating: 5,
    text: 'Kein Schnurbruch, kein Ausfransen nach zwei Monaten. Auf Forelle am klaren Bach extrem direkt und trotzdem leise durch die Ringe.',
    verifiedPurchase: true,
    photo: pexels(11250845),
    catchFish: 'trout',
    catchWeight: '48 см',
  },
  {
    id: 'rev-braid-2',
    productId: 'braid-force-015',
    author: 'Marco F.',
    location: 'Lago di Bolsena',
    date: '2026-07-25',
    rating: 5,
    text: 'Uso la 0,15 per il luccio e per la carpa: zero memoria, trazione reale e nodi che tengono. Dopo dieci uscite sembra nuova.',
    verifiedPurchase: true,
    photo: pexels(5537773),
    catchFish: 'carp',
    catchWeight: '6,8 кг',
  },
  {
    id: 'rev-jacket-1',
    productId: 'storm-jacket',
    author: 'Ігор Д.',
    location: 'Канівське водосховище',
    date: '2026-10-03',
    rating: 5,
    text: 'Потрапив під зливу на човні — сухий навіть під курткою з флісом. Дихає, не парить, а капюшон тримається на вітрі.',
    verifiedPurchase: true,
    photo: pexels(5538276),
    catchFish: 'carp',
    catchWeight: '7,5 кг',
  },
  {
    id: 'rev-jacket-2',
    productId: 'storm-jacket',
    author: 'Petr H.',
    location: 'Vltava, Český Krumlov',
    date: '2026-11-08',
    rating: 5,
    text: 'Vzal jsem ji na led i na podzimní déšť. Foukalo a mrzlo, ale uvnitř sucho. Kapsy na rukách hřejí a telefon se vejde do náprsní kapsy.',
    verifiedPurchase: true,
    photo: pexels(6830985),
    catchFish: 'perch',
    catchWeight: '320 г',
  },
  {
    id: 'rev-line-1',
    productId: 'line-clear-025',
    author: 'Mihai P.',
    location: 'Lacul Svitiaz',
    date: '2026-05-30',
    rating: 5,
    text: 'Firul este într-adevăr invizibil în apă și foarte moale. Am scos un crap frumos la feeder, fără nicio rupere la nod.',
    verifiedPurchase: true,
    photo: pexels(5538270),
    catchFish: 'carp',
    catchWeight: '5,6 кг',
  },
  {
    id: 'rev-line-2',
    productId: 'line-clear-025',
    author: 'Lucía G.',
    location: 'Río Tormes, Salamanca',
    date: '2026-03-16',
    rating: 4,
    text: 'Muy buena para trucha en agua clara: lanza suave y apenas se ve. Le doy cuatro estrellas porque en la piedra aguanta justa.',
    verifiedPurchase: true,
    photo: pexels(30309832),
    catchFish: 'trout',
    catchWeight: '42 см',
  },
  {
    id: 'rev-bag-1',
    productId: 'waterproof-bag',
    author: 'Kaan A.',
    location: 'Karadeniz kıyısı',
    date: '2026-08-17',
    rating: 5,
    text: 'Teknemde dalgalar içeri girdi ama telefon ve belgeler kupkuru kaldı. 20 litre, kamera ve yedek kıyafet için tam kıvamında.',
    verifiedPurchase: true,
    photo: pexels(37409269),
    catchFish: 'perch',
    catchWeight: '410 г',
  },
  {
    id: 'rev-bag-2',
    productId: 'waterproof-bag',
    author: 'Tomasz K.',
    location: 'Bug, Wyszków',
    date: '2026-09-28',
    rating: 4,
    text: 'Solidny worek z grubego PVC, zapięcie rolkowe trzyma wodę na deszczu. Przydałaby się tylko szersza taśma na ramię.',
    verifiedPurchase: false,
  },
];

export function getProductReviews(productId: string): Review[] {
  return reviews.filter((review) => review.productId === productId);
}

export function getAllReviews(): Review[] {
  return reviews;
}
