export type DestinationRegion = 'Uganda' | 'Tanzania' | 'Kenya';

export interface Destination {
  id: string;
  slug: string;
  name: string;
  region: DestinationRegion;
  landscape: string;
  shortDescription: string;
  editorialOverview: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  /** Optional focal point tweak when reusing wide landscape compositions */
  objectPosition?: string;
  inquiryMessage: string;
  /** Phase 2 extension placeholder */
  futureBookingReady?: {
    supportsCustomItinerary: boolean;
  };
}

export const destinations: Destination[] = [
  {
    id: 'bwindi',
    slug: 'bwindi-impenetrable-forest',
    name: 'Bwindi Impenetrable Forest',
    region: 'Uganda',
    landscape: 'Ancient montane rainforest',
    shortDescription:
      'Mist-draped ridges and dense emerald canopy known for peaceful mountain gorilla encounters and rich forest biodiversity.',
    editorialOverview:
      'Set along the edge of the Albertine Rift, Bwindi Impenetrable Forest is one of East Africa’s oldest and most biologically diverse rainforests. Guided forest walks wind through tangled ferns, moss-clad valleys, and mountain ridges toward unforgettable primate and birdwatching encounters.',
    highlights: [
      'Guided mountain gorilla trekking experiences',
      'Forest nature walks and birding trails',
      'Highland panoramas and community encounters',
    ],
    imageUrl: '/src/assets/images/dest_bwindi_gorilla_1797915045084.jpg',
    imageAlt:
      'A wild mountain gorilla resting calmly among dense green ferns inside misty Bwindi Impenetrable Forest',
    inquiryMessage:
      'Hello KTH Tours, I would like to inquire about planning a journey to Bwindi Impenetrable Forest.',
    futureBookingReady: { supportsCustomItinerary: true },
  },
  {
    id: 'queen-elizabeth',
    slug: 'queen-elizabeth-national-park',
    name: 'Queen Elizabeth National Park',
    region: 'Uganda',
    landscape: 'Savannah & crater lakes',
    shortDescription:
      'Sweeping plains, volcanic crater lakes, and the tranquil Kazinga Channel frequented by elephants, hippos, and prolific birdlife.',
    editorialOverview:
      'Stretching between Lake Edward and Lake George with views toward the Rwenzori foothills, Queen Elizabeth National Park brings together remarkably varied habitats. Afternoon boat excursions along the Kazinga Channel pair effortlessly with sunrise game drives across golden savannah tracks.',
    highlights: [
      'Scenic boat cruises along the Kazinga Channel',
      'Classic savannah game drives in diverse habitats',
      'Volcanic crater lake viewpoints and birding',
    ],
    imageUrl: '/src/assets/images/dest_queen_elizabeth_1797915045157.jpg',
    imageAlt:
      'A herd of African elephants walking peacefully beside the reflective waters of the Kazinga Channel in Queen Elizabeth National Park at golden hour',
    inquiryMessage:
      'Hello KTH Tours, I would like to inquire about wildlife safari options in Queen Elizabeth National Park.',
    futureBookingReady: { supportsCustomItinerary: true },
  },
  {
    id: 'murchison-falls',
    slug: 'murchison-falls-national-park',
    name: 'Murchison Falls National Park',
    region: 'Uganda',
    landscape: 'River gorge & woodland plains',
    shortDescription:
      'Where the Victoria Nile plunges powerfully through a narrow rocky cleft into lush riverbanks alive with savannah wildlife.',
    editorialOverview:
      'Named for the dramatic waterfall where the Nile compresses through a narrow rock gorge before cascading into a misty pool below, Murchison Falls National Park blends raw river scenery with expansive northern plains. Visitors enjoy both top-of-the-falls viewpoints and gentle river safaris.',
    highlights: [
      'Top-of-the-falls canyon viewpoint trails',
      'Nile river boat excursions toward the base',
      'Open-plains game drives across borassus palm savannah',
    ],
    imageUrl: '/src/assets/images/dest_murchison_falls_1797915045658.jpg',
    imageAlt:
      'Powerful white water rushing through a narrow rocky gorge at Murchison Falls surrounded by lush green riverbanks and mist',
    inquiryMessage:
      'Hello KTH Tours, I would like to inquire about visiting Murchison Falls National Park.',
    futureBookingReady: { supportsCustomItinerary: true },
  },
  {
    id: 'lake-bunyonyi',
    slug: 'lake-bunyonyi',
    name: 'Lake Bunyonyi',
    region: 'Uganda',
    landscape: 'Terraced highland lake',
    shortDescription:
      'A calm, island-dotted volcanic lake framed by green terraced hills—ideal for quiet rest, canoeing, and morning mist over the water.',
    editorialOverview:
      'Tucked in Uganda’s southwestern highlands, Lake Bunyonyi offers a peaceful contrast to forest treks and long game drives. Morning fog drifts slowly between twenty-nine terraced islands while traditional dugout canoes trace the calm shoreline—making it a serene place to pause and unwind.',
    highlights: [
      'Tranquil canoe excursions around hillside islands',
      'Sunrise ridge walks and panoramic viewpoints',
      'Restorative stays after gorilla trekking',
    ],
    imageUrl: '/src/assets/images/dest_lake_bunyonyi_1797915048554.jpg',
    imageAlt:
      'Mirror-calm sunrise waters of Lake Bunyonyi reflecting terraced green hills as a wooden dugout canoe glides through soft morning mist',
    inquiryMessage:
      'Hello KTH Tours, I would like to inquire about a scenic getaway to Lake Bunyonyi.',
    futureBookingReady: { supportsCustomItinerary: true },
  },
  {
    id: 'serengeti',
    slug: 'serengeti-national-park',
    name: 'Serengeti National Park',
    region: 'Tanzania',
    landscape: 'Endless golden plains',
    shortDescription:
      'Iconic horizons of swaying grass, granite kopjes, and wide-open skies celebrated for timeless East African wildlife viewing.',
    editorialOverview:
      'Few landscapes capture the imagination like the Serengeti. Rolling grassland unfolds beneath dramatic skies, punctuated by weathered granite kopjes and flat-topped acacias. From tranquil sunrise drives to observing migratory herds moving across the plains, the sense of scale is extraordinary.',
    highlights: [
      'Expansive golden-hour game drives',
      'Granite kopje outcrops and sweeping viewpoints',
      'Seasonal wildlife movement across open plains',
    ],
    imageUrl: '/src/assets/images/dest_serengeti_plains_1797915046604.jpg',
    imageAlt:
      'Herds of zebras and wildebeest moving across sunlit golden grasslands beside rocky kopjes in Serengeti National Park',
    inquiryMessage:
      'Hello KTH Tours, I would like to inquire about exploring Serengeti National Park.',
    futureBookingReady: { supportsCustomItinerary: true },
  },
  {
    id: 'maasai-mara',
    slug: 'maasai-mara',
    name: 'Maasai Mara',
    region: 'Kenya',
    landscape: 'Golden savannah & riverine woods',
    shortDescription:
      'Sunlit rolling savannah framed by acacia silhouettes, distant escarpments, and remarkable opportunities for classic game viewing.',
    editorialOverview:
      'Set in southwestern Kenya, the Maasai Mara National Reserve blends sweeping open plains with winding river corridors and distant highland rims. Golden mornings bring crisp light over acacia trees and grazing herds, inviting unhurried wildlife photography and warm hospitality.',
    highlights: [
      'Sunrise and late-afternoon game drives',
      'Open savannah landscapes ideal for photography',
      'Optional community visits to learn local traditions',
    ],
    imageUrl: '/src/assets/images/hero_savannah_sunrise_1797915044585.jpg',
    imageAlt:
      'Silhouettes of giraffes and acacia trees walking across sunlit golden savannah grasses beneath misty highland ridges in Maasai Mara',
    objectPosition: 'center 58%',
    inquiryMessage:
      'Hello KTH Tours, I would like to inquire about planning a safari in the Maasai Mara.',
    futureBookingReady: { supportsCustomItinerary: true },
  },
];
