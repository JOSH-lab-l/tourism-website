export interface TourExperience {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  imageUrl: string | null;
  imageAlt: string;
  objectPosition?: string;
  inquiryMessage: string;
  /** Visual variant for editorial layout balance */
  featured?: boolean;
  /** Phase 2 extension placeholder (no confirmed prices/schedules in Phase 1) */
  futurePricingNote?: string;
}

export const tourExperiences: TourExperience[] = [
  {
    id: 'wildlife-safaris',
    index: '01',
    title: 'Wildlife Safaris',
    subtitle: 'Savannahs, rivers, and golden-hour game drives',
    description:
      'Follow quiet dirt tracks through iconic grasslands and river corridors at sunrise and dusk, observing elephants, giraffes, plains game, and birdlife in their natural habitats.',
    highlights: ['Flexible pacing', 'Guided game drives', 'Boat safari pairings'],
    imageUrl: '/src/assets/images/dest_queen_elizabeth_1797915045157.jpg',
    imageAlt: 'Elephants grazing peacefully by the water during a golden-hour wildlife safari',
    inquiryMessage:
      'Hello KTH Tours, I would like to learn more about Wildlife Safaris and custom itinerary options.',
    featured: true,
    futurePricingNote: 'Tailored upon inquiry',
  },
  {
    id: 'gorilla-trekking',
    index: '02',
    title: 'Gorilla Trekking',
    subtitle: 'Unhurried forest encounters in ancient highlands',
    description:
      'Step into mist-filled montane rainforests alongside knowledgeable trackers for a respectful, once-in-a-lifetime encounter with wild mountain gorillas beneath towering canopies.',
    highlights: ['Permit planning guidance', 'Forest preparation tips', 'Peaceful lodge pairings'],
    imageUrl: '/src/assets/images/dest_bwindi_gorilla_1797915045084.jpg',
    imageAlt: 'Mountain gorilla resting peacefully amid ferns inside a misty rainforest',
    inquiryMessage:
      'Hello KTH Tours, I am interested in Gorilla Trekking and would appreciate planning information.',
    featured: true,
    futurePricingNote: 'Tailored upon inquiry',
  },
  {
    id: 'cultural-experiences',
    index: '03',
    title: 'Cultural Experiences',
    subtitle: 'Shared stories, craft, and living heritage',
    description:
      'Move beyond landscapes to spend meaningful time with welcoming local communities—discovering traditional music, culinary heritage, craftsmanship, and everyday stories along your route.',
    highlights: ['Respectful community visits', 'Local craft & storytelling', 'Curated pace'],
    imageUrl: null,
    imageAlt: 'Editorial illustration celebrating African geometric woven heritage patterns',
    inquiryMessage:
      'Hello KTH Tours, I would like to inquire about Cultural Experiences that can be included in a trip.',
    futurePricingNote: 'Tailored upon inquiry',
  },
  {
    id: 'nature-adventure',
    index: '04',
    title: 'Nature & Adventure',
    subtitle: 'Canyons, waterfalls, and crater-lake trails',
    description:
      'For travelers who love moving on foot or water, combine thundering waterfall viewpoints, ridge hikes, forest birding, and scenic boat journeys across dramatic East African terrain.',
    highlights: ['Waterfall viewpoints', 'Guided nature walks', 'Birding excursions'],
    imageUrl: '/src/assets/images/dest_murchison_falls_1797915045658.jpg',
    imageAlt: 'Thundering waterfall plunging through a narrow rocky canyon surrounded by emerald forest',
    inquiryMessage:
      'Hello KTH Tours, I would like to explore Nature and Adventure tour possibilities.',
    futurePricingNote: 'Tailored upon inquiry',
  },
  {
    id: 'scenic-getaways',
    index: '05',
    title: 'Scenic Getaways',
    subtitle: 'Still lakes, misty mornings, and quiet restoration',
    description:
      'Slow down along tranquil highland lakes and terraced valleys. Ideal as a restful close to a longer safari or a standalone retreat framed by soft morning light and calm water.',
    highlights: ['Highland lake retreats', 'Canoe & viewpoint outings', 'Unhurried itineraries'],
    imageUrl: '/src/assets/images/dest_lake_bunyonyi_1797915048554.jpg',
    imageAlt: 'Calm highland lake reflecting terraced green hills and morning mist',
    inquiryMessage:
      'Hello KTH Tours, I would like to inquire about Scenic Getaways across East Africa.',
    futurePricingNote: 'Tailored upon inquiry',
  },
];
