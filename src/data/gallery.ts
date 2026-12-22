export type GalleryCategory = 'All' | 'Wildlife' | 'Landscapes' | 'Highlands';

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  imageUrl: string;
  imageAlt: string;
  objectPosition?: string;
  /** Controls masonry/bento span on desktop */
  span?: 'wide' | 'tall' | 'standard';
}

export const galleryCategories: GalleryCategory[] = ['All', 'Wildlife', 'Landscapes', 'Highlands'];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-sunrise-giraffes',
    title: 'Dawn on the Savannah',
    location: 'East African Plains',
    category: 'Landscapes',
    caption: 'Giraffes cross sunlit golden grass beneath acacia silhouettes and misty highland ridges.',
    imageUrl: '/src/assets/images/hero_savannah_sunrise_1797915044585.jpg',
    imageAlt: 'Giraffes walking across sunlit savannah grasses beneath acacia trees at sunrise',
    span: 'wide',
  },
  {
    id: 'gal-bwindi-mist',
    title: 'Quiet Forest Encounter',
    location: 'Bwindi Impenetrable Forest',
    category: 'Wildlife',
    caption: 'A mountain gorilla rests calmly amid dense emerald ferns in cool morning forest light.',
    imageUrl: '/src/assets/images/dest_bwindi_gorilla_1797915045084.jpg',
    imageAlt: 'Wild mountain gorilla sitting peacefully among ferns in Bwindi Impenetrable Forest',
    span: 'standard',
  },
  {
    id: 'gal-kazinga-elephants',
    title: 'Evening at the Channel',
    location: 'Queen Elizabeth National Park',
    category: 'Wildlife',
    caption: 'Elephants gather peacefully along calm reflective waters during late afternoon golden light.',
    imageUrl: '/src/assets/images/dest_queen_elizabeth_1797915045157.jpg',
    imageAlt: 'Herd of elephants walking along the Kazinga Channel shoreline at sunset',
    span: 'standard',
  },
  {
    id: 'gal-murchison-gorge',
    title: 'Force of the Nile',
    location: 'Murchison Falls National Park',
    category: 'Landscapes',
    caption: 'White water surges through a narrow rock gorge as mist catches a delicate morning rainbow.',
    imageUrl: '/src/assets/images/dest_murchison_falls_1797915045658.jpg',
    imageAlt: 'Murchison Falls cascading through a narrow dark rocky canyon with mist and rainbow',
    span: 'standard',
  },
  {
    id: 'gal-bunyonyi-canoe',
    title: 'Stillness at First Light',
    location: 'Lake Bunyonyi',
    category: 'Highlands',
    caption: 'A wooden dugout canoe glides quietly across mirror water framed by mist and terraced ridges.',
    imageUrl: '/src/assets/images/dest_lake_bunyonyi_1797915048554.jpg',
    imageAlt: 'Traditional dugout canoe paddling on calm Lake Bunyonyi at sunrise beneath terraced hills',
    span: 'standard',
  },
  {
    id: 'gal-serengeti-horizon',
    title: 'Across Endless Plains',
    location: 'Serengeti National Park',
    category: 'Highlands',
    caption: 'Herds move gracefully past granite kopjes under dramatic cumulus clouds at golden hour.',
    imageUrl: '/src/assets/images/dest_serengeti_plains_1797915046604.jpg',
    imageAlt: 'Zebras and wildebeest traveling across golden Serengeti plains beside granite kopjes',
    span: 'wide',
  },
];
