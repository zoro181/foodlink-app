export const RESTAURANTS = [
  {
    id: 'mama-lea',
    name: 'Chez Mama Léa',
    cuisine: 'Local' as const,
    tagline: 'Cuisine congolaise modernisée',
    neighborhood: 'Bacongo',
    rating: 4.8,
    reviews: 312,
    eta: '18–24 min',
    distance: '1,2 km',
    deliveryFee: 800,
    photo: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80',
    open: true,
  },
  {
    id: 'comptoir',
    name: 'Le Comptoir',
    cuisine: 'Street' as const,
    tagline: 'Smash burgers · tacos · poulet braisé',
    neighborhood: 'Centre-ville',
    rating: 4.6,
    reviews: 198,
    eta: '22–30 min',
    distance: '2,4 km',
    deliveryFee: 1000,
    photo: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&q=80',
    open: true,
  },
  {
    id: 'wok-lin',
    name: 'Wok & Lin',
    cuisine: 'International' as const,
    tagline: 'Nouilles fraîches · dim sum',
    neighborhood: 'Mpila',
    rating: 4.7,
    reviews: 89,
    eta: '20–28 min',
    distance: '3,1 km',
    deliveryFee: 1200,
    photo: 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=1200&q=80',
    open: true,
  },
  {
    id: 'racines',
    name: 'Racines',
    cuisine: 'Fusion' as const,
    tagline: 'Saka-saka revisité · gambas braisées',
    neighborhood: 'Poto-Poto',
    rating: 4.9,
    reviews: 156,
    eta: '25–35 min',
    distance: '2,8 km',
    deliveryFee: 1000,
    photo: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&q=80',
    open: false,
  },
];

export const DISHES: Record<string, Dish[]> = {
  'mama-lea': [
    { id: 'd1', name: 'Mwambé au poulet', desc: 'Poulet sauce arachide, foufou de manioc', price: 3500, section: 'Plats signature', photo: 'https://images.unsplash.com/photo-1604908554007-9f0871090e76?w=900&q=80', tag: 'Signature' },
    { id: 'd2', name: 'Saka-saka & poisson fumé', desc: 'Feuilles de manioc pilées, maquereau fumé', price: 3200, section: 'Plats signature', photo: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=900&q=80' },
    { id: 'd3', name: 'Poulet braisé entier', desc: '½ poulet mariné 24 h, frites de manioc', price: 5800, section: 'À partager', photo: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=900&q=80' },
    { id: 'd4', name: 'Maboké de tilapia', desc: 'Tilapia en feuille de bananier, riz parfumé', price: 4200, section: 'Plats signature', photo: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=900&q=80', tag: 'Nouveau' },
  ],
  'comptoir': [
    { id: 'b1', name: 'Smash burger maison', desc: 'Double smash, cheddar, pickles maison', price: 2800, section: 'Burgers', photo: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=80' },
    { id: 'b2', name: 'Tacos poulet braisé', desc: '3 tacos, avocat, pico de gallo', price: 2400, section: 'Tacos', photo: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=900&q=80' },
  ],
  'wok-lin': [
    { id: 'w1', name: 'Ramen tonkotsu', desc: 'Bouillon de porc 18 h, œuf mollet, nori', price: 3800, section: 'Nouilles', photo: 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=900&q=80' },
    { id: 'w2', name: 'Dim sum (6 pièces)', desc: 'Har gow · siu mai · char siu bao', price: 2600, section: 'Dim sum', photo: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=900&q=80' },
  ],
  'racines': [
    { id: 'r1', name: 'Saka-saka revisité', desc: 'Émulsion de manioc, huile de palme dorée', price: 4500, section: 'Signature', photo: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&q=80', tag: 'Chef' },
  ],
};

export const LOYALTY_TIERS = [
  { id: 'mosaka',  label: 'Mosaka',  lingala: 'Mosaka',  min: 0,     max: 4999,  color: '#8A7F70' },
  { id: 'moninga', label: 'Moninga', lingala: 'Moninga', min: 5000,  max: 14999, color: '#D4A04C' },
  { id: 'bolingo', label: 'Bolingo', lingala: 'Bolingo', min: 15000, max: 39999, color: '#C2552E' },
  { id: 'ngolo',   label: 'Ngolo',   lingala: 'Ngolo',   min: 40000, max: Infinity, color: '#4D9577' },
];

export type Restaurant = typeof RESTAURANTS[0];
export type Dish = {
  id: string;
  name: string;
  desc: string;
  price: number;
  section: string;
  photo: string;
  tag?: string;
};

export type BasketItem = {
  restoId: string;
  restoName: string;
  dish: Dish;
  qty: number;
};
