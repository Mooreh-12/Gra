// ─────────────────────────────────────────────────────────────
//  ŁAPA W ŁAPĘ — dane świata i ekonomii
// ─────────────────────────────────────────────────────────────

export const WORLD = {
  bound: 55,
  roadHalf: 4.2,
  sidewalkOuter: 7.4,
  houseFrontZ: 12.85,
  houseCenterZ: 16.4,
  parkGateX: -17.5,
  parkGateHalf: 2.7,
  start: { x: -17.5, z: 6.55, heading: Math.PI },
};

export const BREEDS = [
  { id: 'labrador', name: 'Labrador', size: 0.84, length: 1.0, girth: 1.06, leg: 0.98, ear: 'floppy', earSize: 1.0, tail: 'straight', coat: '#c48a4a', coat2: '#d9a96c', accent: '#ecd0a0', muzzle: '#e4c08d', nose: '#241a14', fluffy: 0.25, saddle: false, mask: false, socks: false, flat: false, tug: 0.8 },
  { id: 'golden', name: 'Golden Retriever', size: 0.9, length: 1.02, girth: 1.06, leg: 0.98, ear: 'floppy', earSize: 1.05, tail: 'feather', coat: '#d5a25e', coat2: '#e6bd82', accent: '#f3dcb2', muzzle: '#efd3a2', nose: '#2a1d16', fluffy: 0.85, saddle: false, mask: false, socks: false, flat: false, tug: 0.72 },
  { id: 'owczarek', name: 'Owczarek niemiecki', size: 1.0, length: 1.04, girth: 1.04, leg: 1.05, ear: 'pointy', earSize: 1.0, tail: 'saber', coat: '#a77440', coat2: '#4c3423', accent: '#d8b17c', muzzle: '#30241d', nose: '#17120f', fluffy: 0.45, saddle: true, mask: false, socks: false, flat: false, tug: 1.02 },
  { id: 'husky', name: 'Husky', size: 0.9, length: 1.0, girth: 1.0, leg: 1.02, ear: 'pointy', earSize: 0.9, tail: 'curl', coat: '#707b87', coat2: '#3d454e', accent: '#f2efe8', muzzle: '#f6f3ed', nose: '#1a1716', fluffy: 0.85, saddle: true, mask: true, socks: true, flat: false, tug: 1.25 },
  { id: 'border', name: 'Border Collie', size: 0.84, length: 1.0, girth: 0.95, leg: 1.02, ear: 'semi', earSize: 0.85, tail: 'feather', coat: '#25272a', coat2: '#151719', accent: '#f1eee6', muzzle: '#f4f1eb', nose: '#141212', fluffy: 0.65, saddle: false, mask: true, socks: true, flat: false, tug: 1.18 },
  { id: 'beagle', name: 'Beagle', size: 0.7, length: 1.04, girth: 1.02, leg: 0.84, ear: 'floppy', earSize: 1.25, tail: 'saber', coat: '#b5763c', coat2: '#392a20', accent: '#f2ede2', muzzle: '#f6f1e7', nose: '#211915', fluffy: 0.2, saddle: true, mask: false, socks: true, flat: false, tug: 1.0 },
  { id: 'corgi', name: 'Corgi', size: 0.66, length: 1.12, girth: 1.14, leg: 0.66, ear: 'pointy', earSize: 1.25, tail: 'pom', coat: '#d08a42', coat2: '#ebd7b8', accent: '#f8f1e4', muzzle: '#faf4e9', nose: '#201916', fluffy: 0.6, saddle: false, mask: false, socks: false, flat: false, tug: 0.8 },
  { id: 'jamnik', name: 'Jamnik', size: 0.62, length: 1.38, girth: 0.9, leg: 0.6, ear: 'floppy', earSize: 1.3, tail: 'straight', coat: '#70452d', coat2: '#523120', accent: '#b98254', muzzle: '#a56e44', nose: '#1d1511', fluffy: 0.15, saddle: false, mask: false, socks: false, flat: false, tug: 0.65 },
  { id: 'pudel', name: 'Pudel miniaturowy', size: 0.72, length: 0.96, girth: 0.9, leg: 1.02, ear: 'floppy', earSize: 1.15, tail: 'pom', coat: '#e6d8c4', coat2: '#d2bfa8', accent: '#faf5ec', muzzle: '#f2e7d7', nose: '#231c19', fluffy: 1.0, saddle: false, mask: false, socks: false, flat: false, tug: 0.72 },
  { id: 'buldog', name: 'Buldog francuski', size: 0.7, length: 0.9, girth: 1.24, leg: 0.82, ear: 'bat', earSize: 1.15, tail: 'pom', coat: '#c9a17a', coat2: '#e4cfb4', accent: '#f4e9d8', muzzle: '#3d3531', nose: '#171312', fluffy: 0.15, saddle: false, mask: true, socks: false, flat: true, tug: 0.45 },
  { id: 'shih', name: 'Shih tzu', size: 0.62, length: 0.92, girth: 1.04, leg: 0.78, ear: 'floppy', earSize: 1.12, tail: 'pom', coat: '#eee6d8', coat2: '#d3c3ab', accent: '#fffdf8', muzzle: '#e3d6c3', nose: '#211a18', fluffy: 1.0, saddle: false, mask: false, socks: false, flat: true, tug: 0.42 },
  { id: 'chocolate', name: 'Labrador czekoladowy', size: 0.84, length: 1.0, girth: 1.06, leg: 0.98, ear: 'floppy', earSize: 1.0, tail: 'straight', coat: '#5f3c29', coat2: '#7c5238', accent: '#b38259', muzzle: '#ae7d54', nose: '#150f0d', fluffy: 0.25, saddle: false, mask: false, socks: false, flat: false, tug: 0.82 },
];

export const DOG_NAMES = [
  'Burek', 'Łatek', 'Luna', 'Bella', 'Figa', 'Tosia', 'Rocky', 'Bruno', 'Fifi', 'Oreo',
  'Kropka', 'Maksio', 'Daisy', 'Nala', 'Gucio', 'Lola', 'Milo', 'Szarik', 'Reksio', 'Piorun',
  'Czekolada', 'Puszek', 'Mokka', 'Frytka', 'Bąbel', 'Saba', 'Kubuś', 'Pestka', 'Rudi', 'Węgielek',
];

// Odmiana imion psów w komunikatach (biernik + rodzaj gramatyczny)
export const DOG_FORMS = {
  Burek: { acc: 'Burka', g: 'm' },
  Łatek: { acc: 'Łatka', g: 'm' },
  Luna: { acc: 'Lunę', g: 'f' },
  Bella: { acc: 'Bellę', g: 'f' },
  Figa: { acc: 'Figę', g: 'f' },
  Tosia: { acc: 'Tosię', g: 'f' },
  Rocky: { acc: "Rocky'ego", g: 'm' },
  Bruno: { acc: 'Bruna', g: 'm' },
  Fifi: { acc: 'Fifi', g: 'f' },
  Oreo: { acc: 'Oreo', g: 'm' },
  Kropka: { acc: 'Kropkę', g: 'f' },
  Maksio: { acc: 'Maksia', g: 'm' },
  Daisy: { acc: 'Daisy', g: 'f' },
  Nala: { acc: 'Nalę', g: 'f' },
  Gucio: { acc: 'Gucia', g: 'm' },
  Lola: { acc: 'Lolę', g: 'f' },
  Milo: { acc: 'Milo', g: 'm' },
  Szarik: { acc: 'Szarika', g: 'm' },
  Reksio: { acc: 'Reksia', g: 'm' },
  Piorun: { acc: 'Pioruna', g: 'm' },
  Czekolada: { acc: 'Czekoladę', g: 'f' },
  Puszek: { acc: 'Puszka', g: 'm' },
  Mokka: { acc: 'Mokkę', g: 'f' },
  Frytka: { acc: 'Frytkę', g: 'f' },
  Bąbel: { acc: 'Bąbla', g: 'm' },
  Saba: { acc: 'Sabę', g: 'f' },
  Kubuś: { acc: 'Kubusia', g: 'm' },
  Pestka: { acc: 'Pestkę', g: 'f' },
  Rudi: { acc: 'Rudiego', g: 'm' },
  Węgielek: { acc: 'Węgielka', g: 'm' },
};

export function dogAcc(name) {
  return DOG_FORMS[name]?.acc ?? name;
}

export function dogPast(name, masculine, feminine) {
  return DOG_FORMS[name]?.g === 'f' ? feminine : masculine;
}

export const TEMPERAMENTS = [
  { label: 'Spokojny', desc: 'Lubi równy krok i spokojne otoczenie.', tug: 0.82, poop: 1.0 },
  { label: 'Ciekawski', desc: 'Węszy w każdą stronę i sprawdza każdy krzak.', tug: 1.14, poop: 1.05 },
  { label: 'Energiczny', desc: 'Rwie do przodu, więc trzymaj smycz pewnie.', tug: 1.3, poop: 0.95 },
  { label: 'Pieszczoch', desc: 'Trzyma się blisko nogi i szuka głaskania.', tug: 0.72, poop: 1.1 },
  { label: 'Wędrowiec', desc: 'Co chwilę zmienia kierunek, jakby miał plan.', tug: 1.2, poop: 1.0 },
  { label: 'Nieśmiały', desc: 'Potrzebuje spokojnego tempa i łagodnego głosu.', tug: 0.68, poop: 1.15 },
];

export const NEIGHBORS = [
  { id: 0, name: 'Pani Kowalska', short: 'Pani Kowalska', gen: 'Pani Kowalskiej', houseNo: '2', x: -44, doorOffset: -1.25, wallColor: '#f2dfc6', roof: 'clay', doorColor: '#2e6a60', shutterColor: '#3c6b60', fenceColor: '#f4eee2' },
  { id: 1, name: 'Pan Marek', short: 'Pan Marek', gen: 'Pana Marka', houseNo: '4', x: -28, doorOffset: 1.25, wallColor: '#efd9be', roof: 'grey', doorColor: '#7b3b2d', shutterColor: '#70463a', fenceColor: '#e9e2d4' },
  { id: 2, name: 'Rodzina Nowaków', short: 'Pani Nowak', gen: 'Pani Nowak', houseNo: '6', x: -12, doorOffset: -1.25, wallColor: '#f1e1c8', roof: 'clay', doorColor: '#274f6b', shutterColor: '#365a70', fenceColor: '#f5efe5' },
  { id: 3, name: 'Pani Basia', short: 'Pani Basia', gen: 'Pani Basi', houseNo: '8', x: 4, doorOffset: 1.25, wallColor: '#d5dfc8', roof: 'grey', doorColor: '#8a4b2f', shutterColor: '#516a4a', fenceColor: '#f0eadf' },
  { id: 4, name: 'Pan Tomek', short: 'Pan Tomek', gen: 'Pana Tomka', houseNo: '10', x: 20, doorOffset: -1.25, wallColor: '#efd3c2', roof: 'clay', doorColor: '#38624b', shutterColor: '#6d4a3a', fenceColor: '#f3ede2' },
  { id: 5, name: 'Pani Ola', short: 'Pani Ola', gen: 'Pani Oli', houseNo: '12', x: 36, doorOffset: 1.25, wallColor: '#d6e0e3', roof: 'grey', doorColor: '#b1672f', shutterColor: '#3f5e74', fenceColor: '#f6f1e7' },
  { id: 6, name: 'Pan Jacek', short: 'Pan Jacek', gen: 'Pana Jacka', houseNo: '14', x: 51, doorOffset: -1.25, wallColor: '#f3e7d0', roof: 'clay', doorColor: '#5b3a5e', shutterColor: '#5e4a69', fenceColor: '#f1ebde' },
];

export const POIS = [
  { id: 'fontanna', name: 'Fontanna', area: 'Plac Fontanny', x: -33.0, z: -34.0, radius: 8.2, markerY: 0.1, icon: 'fontanna' },
  { id: 'staw', name: 'Staw Łabędzi', area: 'Staw Łabędzi', x: -39.6, z: -21.0, radius: 4.6, markerY: 0.1, icon: 'staw' },
  { id: 'plac', name: 'Plac Zabaw', area: 'Plac Zabaw', x: -19.1, z: -45.1, radius: 5.6, markerY: 0.1, icon: 'plac' },
  { id: 'wybieg', name: 'Psi Wybieg', area: 'Psi Wybieg', x: -46.2, z: -45.0, radius: 5.8, markerY: 0.1, icon: 'wybieg' },
];

export const UPGRADES = [
  {
    id: 'shoes', name: 'Buty biegowe', icon: '👟', tag: 'TEMPO',
    desc: 'Lżejszy krok i szybsze tempo spaceru.',
    effect: '+11% prędkości', costs: [70, 160, 300, 480], color: '#e39a31',
  },
  {
    id: 'capacity', name: 'Dodatkowa smycz', icon: '🦮', tag: 'PAKIET',
    desc: 'Zabieraj na spacer o jednego psa więcej.',
    effect: '+1 pies w pakiecie', costs: [120, 290], color: '#258078',
  },
  {
    id: 'treats', name: 'Smaczki trenera', icon: '🦴', tag: 'OPANOWANIE',
    desc: 'Psy mniej ciągną w różne strony i wolniej tracisz tempo.',
    effect: '−18% ciągnięcia', costs: [60, 150, 280], color: '#c46345',
  },
  {
    id: 'bags', name: 'Worek na odpady', icon: '🧤', tag: 'NAPIWKI',
    desc: 'Większy zasięg sprzątania i wyższy napiwek za każdą kupę.',
    effect: '+2 zł napiwku, +0,25 m zasięgu', costs: [50, 130, 250], color: '#748646',
  },
  {
    id: 'marketing', name: 'Wizytówki u sąsiadów', icon: '📣', tag: 'STAWKA',
    desc: 'Sąsiedzi płacą więcej za każde zlecenie.',
    effect: '+12% wynagrodzenia', costs: [90, 210, 380], color: '#84599e',
  },
];

export const UPGRADE_DEFAULTS = { shoes: 0, capacity: 0, treats: 0, bags: 0, marketing: 0 };

export const economy = {
  startCash: 30,
  speedBase: 4.15,
  maxAds: 4,
  packBonusPerDog: 0.15,
  packSlowPerDog: 0.14,
  incidentPenalty: 0.08,
  baseTip: 3,
  bagsTip: 2,
  bagsRadius: 0.25,
};

export function formatPln(value) {
  return `${Math.round(value)} zł`;
}

export function packLabel(count) {
  if (count === 1) return '1 pies';
  if (count >= 2 && count <= 4) return `${count} psy`;
  return `${count} psów`;
}
