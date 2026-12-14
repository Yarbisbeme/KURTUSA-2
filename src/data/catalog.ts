export type Stage = 'All' | 'Puppy' | 'Young dog' | 'Adult' | 'Handling';

export interface NavItem {
  label: string;
  href: string;
  index: string;
}

export interface TrustItem {
  title: string;
  subtitle: string;
}

export interface NeedItem {
  t: string;
  d: string;
  img?: string;
  photo?: string;
  lvl: number;
  go?: string;
}

export interface DemanetItem {
  name: string;
  price: string;
  href: string;
}

export interface Product {
  id: string;
  name: string;
  stage: Exclude<Stage, 'All'>;
  price: number | null;
  from?: boolean;
  img: string;
  tag?: string;
}

export interface CartItem extends Product {
  price: number;
  qty: number;
}

export interface ImpactStep {
  tc: string;
  headingLines: string[];
  copy: string;
  hasCta?: boolean;
}

export interface AssuranceItem {
  n: string;
  description: string;
}

export const PRODUCT_ASSET_BASE = '/assets/products/';
export const IMPACT_FRAME_COUNT = 91;

export function getImpactFrameSrc(index: number): string {
  return `/assets/seq/f${String(index + 1).padStart(3, '0')}.webp`;
}

export function formatMoney(n: number): string {
  return '$' + n.toLocaleString('en-US');
}

export const NAV_LINKS: NavItem[] = [
  { label: 'Bite suits', href: '#demanet', index: '01' },
  { label: 'Sleeves', href: '#needs', index: '02' },
  { label: 'Bite developers', href: '#shop', index: '03' },
  { label: 'Leads & lines', href: '#shop', index: '04' },
  { label: 'K9 vests', href: '#vest', index: '05' },
  { label: 'Custom shop', href: '#custom', index: '06' },
];

export const TRUST_ITEMS: TrustItem[] = [
  { title: 'Since 2003', subtitle: 'Making K9 gear in the USA' },
  { title: 'Handmade', subtitle: 'Hand-selected materials' },
  { title: 'Veteran-owned', subtitle: "Built by people who've served" },
  { title: 'Trusted by units', subtitle: 'Military & police K9' },
];

export const BAND_ITEMS: string[] = [
  'Handmade in San Antonio, TX',
  'Veteran-owned',
  'Since 2003',
  'Built to be bitten',
];

export const IMPACT_STEPS: ImpactStep[] = [
  {
    tc: '00:00.0 — Approach',
    headingLines: ['The dog commits.'],
    copy: "Full speed, full grip, no hesitation. That's the dog you're training — and the moment your gear has to be ready for.",
  },
  {
    tc: '00:01.2 — Contact',
    headingLines: ['Teeth meet the suit.', 'Not the arm.'],
    copy: 'Bite-resistant shell and padding take the grip where the decoy is most exposed.',
  },
  {
    tc: '00:02.6 — Load',
    headingLines: ['The suit carries the force.'],
    copy: 'The decoy keeps moving, keeps working the dog, keeps control of the session.',
  },
  {
    tc: '00:04.4 — Outcome',
    headingLines: ['Session over.', 'Nobody hurt.'],
    copy: "That's what you're really buying.",
    hasCta: true,
  },
];

export const IMPACT_STATES: ReadonlyArray<readonly [string, string]> = [
  ['Exposed', '#FF6A4D'],
  ['Contact', '#F2C318'],
  ['Protected', '#F2C318'],
  ['Protected', '#F2C318'],
];

export const IMPACT_MARKS: readonly number[] = [0, 0.24, 0.52, 0.84];

export const NEEDS: NeedItem[] = [
  {
    t: 'Puppy & young dog',
    d: 'Soft sleeves, tugs and pillows to build a full, confident grip.',
    img: 'e9650b9f',
    lvl: 1,
  },
  {
    t: 'Adult bite work',
    d: 'Hard sleeves and plastic covers for full-power bites on the arm.',
    img: '5493341e',
    lvl: 2,
  },
  {
    t: 'Full-body decoy',
    d: 'Demanet suits and bite pants when the dog can target anywhere.',
    photo: 'photos/d2ed3df7.webp',
    lvl: 3,
    go: '#demanet',
  },
  {
    t: 'Handling & control',
    d: 'Leather and Biothane leads and lines that hold when it counts.',
    img: '6b740385',
    lvl: 0,
  },
];

export const DEMANET_LINEUP: DemanetItem[] = [
  { name: 'PSA Demanet Suit', price: '$1,695', href: '#' },
  { name: 'Demanet Kimono Suit', price: '$1,495–$1,615', href: '#' },
  { name: 'Competition & Semi-Competition', price: 'See options', href: '#' },
  { name: 'Demanet Bite Pants', price: 'See options', href: '#' },
];

export const STAGES: Stage[] = ['All', 'Puppy', 'Young dog', 'Adult', 'Handling'];

export const PRODUCTS: Product[] = [
  { id: 'tug2', name: 'Two-Handle Jute Tug', stage: 'Puppy', price: 18, img: '4bde9286', tag: 'Bestseller' },
  { id: 'tug1', name: 'Jute Tug, Single Handle', stage: 'Puppy', price: null, img: 'c53885bd' },
  { id: 'pil1', name: 'Bite Pillow, Three Handles', stage: 'Puppy', price: null, img: 'fc2d4c59' },
  { id: 'pil2', name: 'Bite Pillow, Red', stage: 'Young dog', price: null, img: '437a2d42' },
  { id: 'slv1', name: 'Young Dog Sleeve', stage: 'Young dog', price: null, img: 'e9650b9f' },
  { id: 'dev1', name: 'Jute Bite Developer', stage: 'Young dog', price: null, img: 'd1c7ac54' },
  { id: 'wed1', name: 'Jute Bite Wedge', stage: 'Young dog', price: null, img: '916b1279' },
  { id: 'cov1', name: 'Sleeve with Plastic Forearm Cover', stage: 'Adult', price: 65, from: true, img: '023716e7', tag: 'Cover from $65' },
  { id: 'cov2', name: 'Hard Sleeve, Black Cover', stage: 'Adult', price: null, img: '5493341e' },
  { id: 'ld1', name: 'Braided Leather Lead', stage: 'Handling', price: null, img: '6b740385' },
  { id: 'ld2', name: 'Biothane Lead', stage: 'Handling', price: null, img: 'dab6bbef' },
  { id: 'ln1', name: 'Leather Tracking Line', stage: 'Handling', price: null, img: 'd1f59286' },
];

export const ASSURANCE_ITEMS: AssuranceItem[] = [
  {
    n: '2003',
    description: 'Over two decades making K9 equipment and selling Demanet bite suits.',
  },
  {
    n: 'USA',
    description: 'Cut and sewn by hand in San Antonio, Texas, with hand-selected materials.',
  },
  {
    n: 'Vet-owned',
    description: 'A veteran-owned business. Several designs patent-pending.',
  },
  {
    n: 'Direct',
    description: 'Talk to the workshop, not a call center: 252 509-4211.',
  },
];
