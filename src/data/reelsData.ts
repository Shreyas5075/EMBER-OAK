import { ReelItem } from '../types';

export const REELS_DATA: ReelItem[] = [
  {
    id: 'reel-old-fashioned',
    title: 'Smoked Old Fashioned Pour',
    subtitle: 'Bar Craft • Cedar & Oak Smoke',
    duration: '0:14',
    views: '48.2k',
    likes: '4.1k',
    image: 'images/reel-old-fashioned.jpg',
    credit: 'Shot on-site by Shreyas Ghag',
    cameraSpec: '35mm f/1.4 • 120fps Bar Slow-Mo',
    caption:
      'Small-batch rye stirred over crystal-clear hand-cut ice, finished with curling Liverpool oak smoke and flamed blood orange peel.',
    courseLink: 'Signature Cocktails',
    featuredMenuItemId: 'sc-1',
  },
  {
    id: 'reel-ribeye-sear',
    title: '28-Day Ribeye Sear',
    subtitle: 'Hearth Kitchen • Live Oak Embers',
    duration: '0:19',
    views: '72.9k',
    likes: '6.8k',
    image: 'images/reel-ribeye-sear.jpg',
    credit: 'Shot on-site by Shreyas Ghag',
    cameraSpec: '50mm Macro • Open Hearth Flame Grade',
    caption:
      'Hereford bone-in ribeye kissed by 420°C English oak flames, basted tableside with roasted garlic & rosemary brown butter.',
    courseLink: 'Wood-Fired Mains',
    featuredMenuItemId: 'wm-1',
  },
  {
    id: 'reel-friday-vibe',
    title: 'Friday Night Vibe',
    subtitle: 'Bold Street Dining Room • 21:00',
    duration: '0:24',
    views: '61.4k',
    likes: '5.3k',
    image: 'images/reel-friday-vibe.jpg',
    credit: 'Shot on-site by Shreyas Ghag',
    cameraSpec: '24mm Anamorphic • Candlelight ISO',
    caption:
      'Warm Victorian brickwork, amber coupes clinking, blistered sourdough hitting the table — Friday evenings in Liverpool L1.',
    courseLink: 'Small Plates',
    featuredMenuItemId: 'sp-1',
  },
  {
    id: 'reel-tiramisu-finish',
    title: 'Tiramisu Table Finish',
    subtitle: 'Pastry Pass • Dark Cocoa & Espresso',
    duration: '0:16',
    views: '53.7k',
    likes: '4.9k',
    image: 'images/reel-tiramisu-finish.jpg',
    credit: 'Shot on-site by Shreyas Ghag',
    cameraSpec: '85mm Portrait • Chiaroscuro Key Light',
    caption:
      'Hand-whipped mascarpone layered over Bold Street roast espresso sponge, finished with single-origin dark chocolate shards.',
    courseLink: 'Weekend Brunch',
    featuredMenuItemId: 'wb-5',
  },
];

export const PRIVATE_DINING_SPACES = [
  {
    id: 'oak-cellar',
    name: 'The Oak Cellar',
    capacity: '12–20 guests',
    minGuests: 12,
    maxGuests: 20,
    description:
      'Candlelit exposed Victorian brick vault with dedicated sommelier service and private doorway onto Bold Street.',
  },
  {
    id: 'mezzanine-hearth',
    name: 'Mezzanine Hearth Table',
    capacity: '16–28 guests',
    minGuests: 16,
    maxGuests: 28,
    description:
      'Elevated oak gallery overlooking the open wood-fired kitchen and cocktail bar with bespoke vinyl curation.',
  },
  {
    id: 'full-buyout',
    name: 'Full Bistro & Cocktail Bar Buyout',
    capacity: '28–40 guests',
    minGuests: 28,
    maxGuests: 40,
    description:
      'Exclusive hire of the entire venue including the main dining room, hearth bar, and private welcome reception.',
  },
];

export const PRIVATE_MENU_TIERS = [
  {
    id: 'sharing-spritz',
    name: 'Sharing Plates & Welcome Spritz',
    pricePerPerson: 48,
    includes: 'Welcome cocktail + 5 wood-fired sharing plates + seasonal sides',
  },
  {
    id: 'three-course-feast',
    name: '3-Course Wood-Fired Feast',
    pricePerPerson: 62,
    includes: 'Artisan sourdough + 3-course seasonal menu + coffee & petit fours',
  },
  {
    id: 'tasting-pairing',
    name: "Chef's Tasting & Cocktail Pairing",
    pricePerPerson: 86,
    includes: '5-course hearth tasting menu + paired signature cocktails & wines',
  },
];
