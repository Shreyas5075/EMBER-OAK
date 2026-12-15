import { MenuCourse, MenuItem } from '../types';

export const MENU_COURSES: MenuCourse[] = [
  'Small Plates',
  'Wood-Fired Mains',
  'Signature Cocktails',
  'Weekend Brunch',
];

export const MENU_ITEMS: MenuItem[] = [
  // SMALL PLATES
  {
    id: 'sp-1',
    name: 'Charred Bold St. Sourdough & Bone Marrow Butter',
    course: 'Small Plates',
    description:
      '48-hour fermented sourdough blistered over oak coals, whipped roasted bone marrow & flaky Anglesey sea salt butter.',
    price: 7.5,
    dietary: [],
    chefPick: true,
    woodFired: true,
  },
  {
    id: 'sp-2',
    name: 'Ember-Roasted Heritage Carrots & Whipped Goat Curd',
    course: 'Small Plates',
    description:
      'Lancashire goat curd, toasted hazelnuts, wildflower honey glaze, and crisped sage leaves.',
    price: 9.5,
    dietary: ['Vegetarian', 'Gluten-Free'],
    chefPick: true,
    woodFired: true,
  },
  {
    id: 'sp-3',
    name: 'Hand-Dived Orkney Scallops in the Half Shell',
    course: 'Small Plates',
    description:
      'Seared over birch embers with nduja XO butter, sea aster, and charred Amalfi lemon.',
    price: 15.5,
    dietary: ['Gluten-Free'],
    chefPick: true,
    woodFired: true,
  },
  {
    id: 'sp-4',
    name: 'Burrata Pugliese & Wood-Blistered Figs',
    course: 'Small Plates',
    description:
      'Creamy burrata, aged 12-year Modena balsamic, crushed pistachios, and grilled rosemary focaccia.',
    price: 11.5,
    dietary: ['Vegetarian'],
  },
  {
    id: 'sp-5',
    name: 'Crispy Salt & Szechuan Pepper Octopus',
    course: 'Small Plates',
    description:
      'Char-grilled Spanish tentacle, smoked garlic aioli, pickled fennel, and chili oil.',
    price: 13.5,
    dietary: ['Gluten-Free'],
    woodFired: true,
  },
  {
    id: 'sp-6',
    name: 'Coal-Baked Padron Peppers & Smoked Sea Salt',
    course: 'Small Plates',
    description:
      'Blistered sweet green peppers tossed in cold-pressed rapeseed oil and Merseyside smoked salt.',
    price: 7.0,
    dietary: ['Vegetarian', 'Gluten-Free'],
    woodFired: true,
  },

  // WOOD-FIRED MAINS
  {
    id: 'wm-1',
    name: '28-Day Dry-Aged Hereford Ribeye (340g)',
    course: 'Wood-Fired Mains',
    description:
      'Cooked over aged English oak embers, rested in roasted garlic & thyme butter with charred shallots and watercress.',
    price: 36.0,
    dietary: ['Gluten-Free'],
    chefPick: true,
    woodFired: true,
    pairingNote: 'Pairs with Smoked Oak Old Fashioned',
  },
  {
    id: 'wm-2',
    name: 'Hearth-Roasted Hispi Cabbage & Black Truffle Polenta',
    course: 'Wood-Fired Mains',
    description:
      'Caramelised pointed cabbage basted in miso-mushroom glaze, creamy aged parmesan polenta, and toasted walnuts.',
    price: 21.0,
    dietary: ['Vegetarian', 'Gluten-Free'],
    chefPick: true,
    woodFired: true,
  },
  {
    id: 'wm-3',
    name: 'Wood-Fired Half Spatchcock Cotswold Chicken',
    course: 'Wood-Fired Mains',
    description:
      'Brined in smoked paprika & preserved lemon, crispy skin over live coals, charred corn ribs, and chimichurri.',
    price: 24.5,
    dietary: ['Gluten-Free'],
    woodFired: true,
  },
  {
    id: 'wm-4',
    name: 'Whole Grilled Brixham Sea Bass',
    course: 'Wood-Fired Mains',
    description:
      'Stuffed with fennel fronds and charred citrus, blistered cherry vine tomatoes, caper & brown butter emulsion.',
    price: 29.0,
    dietary: ['Gluten-Free'],
    chefPick: true,
    woodFired: true,
  },
  {
    id: 'wm-5',
    name: 'Wild Hen-of-the-Woods & Confit Shallot Pappardelle',
    course: 'Wood-Fired Mains',
    description:
      'Hand-rolled egg ribbon pasta, roasted maitake mushrooms, aged Berkswell pecorino, and black peppercorn.',
    price: 22.0,
    dietary: ['Vegetarian'],
  },
  {
    id: 'wm-6',
    name: '600g Chateaubriand for Two (Limited Nightly)',
    course: 'Wood-Fired Mains',
    description:
      'Center-cut pasture-fed fillet seared on cast iron, triple-cooked beef dripping chips, green peppercorn jus.',
    price: 74.0,
    dietary: ['Gluten-Free'],
    woodFired: true,
  },

  // SIGNATURE COCKTAILS
  {
    id: 'sc-1',
    name: 'Smoked Oak Old Fashioned',
    course: 'Signature Cocktails',
    description:
      'Small-batch rye & bourbon, burnt demerara syrup, black walnut bitters, finished under a Liverpool oak smoke cloche.',
    price: 13.5,
    dietary: ['Vegetarian', 'Gluten-Free'],
    chefPick: true,
    pairingNote: 'Bar Signature',
  },
  {
    id: 'sc-2',
    name: 'Bold Street Negroni',
    course: 'Signature Cocktails',
    description:
      'Liverpool dry gin, roasted cacao nib Campari, Carpano Antica Formula, charred blood orange wheel.',
    price: 12.5,
    dietary: ['Vegetarian', 'Gluten-Free'],
  },
  {
    id: 'sc-3',
    name: 'Charred Pineapple & Mezcal Paloma',
    course: 'Signature Cocktails',
    description:
      'Espadin mezcal, coal-charred pineapple cordial, pink grapefruit soda, ancho chili & smoked salt rim.',
    price: 13.0,
    dietary: ['Vegetarian', 'Gluten-Free'],
    chefPick: true,
  },
  {
    id: 'sc-4',
    name: 'Velvet Espresso Martini',
    course: 'Signature Cocktails',
    description:
      'Cold-drip Bold Street espresso, salted caramel vodka, toasted tonka bean liqueur, dark cocoa dust.',
    price: 12.5,
    dietary: ['Vegetarian', 'Gluten-Free'],
  },
  {
    id: 'sc-5',
    name: 'Mersey Mist Fig & Thyme Sour',
    course: 'Signature Cocktails',
    description:
      'Single malt whisky, charred fig reduction, fresh lemon juice, lemon thyme botanical foam.',
    price: 13.0,
    dietary: ['Vegetarian', 'Gluten-Free'],
  },
  {
    id: 'sc-6',
    name: 'Zero-Proof Smoked Rosemary Spritz',
    course: 'Signature Cocktails',
    description:
      'Botanical oak distillate, bitter Seville orange aperitif, crisp tonic, torched rosemary sprig (0.0% ABV).',
    price: 8.5,
    dietary: ['Vegetarian', 'Gluten-Free'],
  },

  // WEEKEND BRUNCH
  {
    id: 'wb-1',
    name: 'Wood-Fired Steak & Eggs on Grilled Brioche',
    course: 'Weekend Brunch',
    description:
      'Sliced 28-day seared bavette, two Clarence Court poached eggs, smoked chili hollandaise, crispy shallots.',
    price: 18.5,
    dietary: [],
    chefPick: true,
    woodFired: true,
  },
  {
    id: 'wb-2',
    name: 'Shakshuka from the Hearth',
    course: 'Weekend Brunch',
    description:
      'Charred San Marzano tomato & harissa stew baked in cast iron with free-range eggs, whipped feta & dukkah.',
    price: 14.5,
    dietary: ['Vegetarian', 'Gluten-Free'],
    chefPick: true,
    woodFired: true,
  },
  {
    id: 'wb-3',
    name: 'Truffled Wild Mushrooms & Sourdough',
    course: 'Weekend Brunch',
    description:
      'Oak-roasted chestnut & oyster mushrooms, tarragon crème fraîche, poached duck egg, chives.',
    price: 14.0,
    dietary: ['Vegetarian'],
    woodFired: true,
  },
  {
    id: 'wb-4',
    name: 'Smoked Scottish Salmon & Crispy Rösti',
    course: 'Weekend Brunch',
    description:
      'Coal-charred potato rösti, cured salmon, pickled cucumber ribbons, dill & caper sour cream.',
    price: 15.5,
    dietary: ['Gluten-Free'],
  },
  {
    id: 'wb-5',
    name: 'Caramelised Brioche French Toast',
    course: 'Weekend Brunch',
    description:
      'Espresso-mascarpone whip, salted maple butter, poached Yorkshire rhubarb, roasted pecans.',
    price: 13.0,
    dietary: ['Vegetarian'],
  },
  {
    id: 'wb-6',
    name: 'Blood Orange & Rosemary Mimosa Flight',
    course: 'Weekend Brunch',
    description:
      'Two chilled pours of organic Prosecco with fresh blood orange reduction and torched rosemary.',
    price: 12.0,
    dietary: ['Vegetarian', 'Gluten-Free'],
  },
];
