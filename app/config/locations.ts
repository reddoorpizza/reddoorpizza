export type CitySlug =
  | "buninyong"
  | "ballarat"
  | "meredith"
  | "creswick"
  | "beaufort"
  | "elaine";

export interface FAQ {
  question: string;
  answer: string;
}

export interface LocationData {
  name: string;
  heading: string;
  distanceHook: string;
  title: string;
  description: string;
  schemaLocality: string;
  bodyCopy: string;
  premiumHook: string;
  familyEventsCopy: string;
  faqs: FAQ[];
}

export const locationData: Record<CitySlug, LocationData> = {
    buninyong: {
    name: "Buninyong",
    heading: "Authentic Wood-Fired Pizza in Buninyong",
    distanceHook: "Located right in the heart of historic Buninyong.",
    title: "Wood-Fired Pizza in Buninyong",
    description: "Buninyong's wood-fired pizzeria. Featuring imported fior di latte, gluten-free options, a dedicated kids corner, and seating for 100 guests.",
    schemaLocality: "Buninyong",
    bodyCopy: "Red Door Pizza is at 401 Warrenheip St, Buninyong — our home since day one. Every pizza is baked in our traditional wood-fire oven using imported Italian fior di latte, slow-cooked meats from the Buninyong Butcher, and fresh produce from Peaches Fruit Market. Whether you're after a classic Margherita, our popular gluten-free bases, or a 10-hour slow-cooked lamb ragu, each dish is made with care in our kitchen.",
    premiumHook: "We source our slow-cooked meats from the Buninyong Butcher and fresh produce from Peaches Fruit Market, paired with imported Italian fior di latte and locally made il piccolo gelato for dessert.",
    familyEventsCopy: "Our relaxed lounge area is set up for families — a kids corner with a play kitchen, books, and colouring pages keeps the little ones busy while you enjoy your meal. We also host group bookings, work break-ups, and Christmas parties for up to 100 guests in our festoon-lit beer garden.",
    faqs: [
      { question: "Is Red Door Pizza in Buninyong family-friendly?", answer: "Yes. We have a dedicated kids corner with a play kitchen and books, plus a Kids & Teens menu with 10-inch pizzas and chicken nuggets." },
      { question: "Do you offer gluten-free pizza in Buninyong?", answer: "We do. Our gluten-free pizza bases are popular with customers, and we also serve gluten-free spaghetti bolognese." },
      { question: "Can I book a function at Red Door Pizza Buninyong?", answer: "Yes. Our venue holds up to 100 guests across indoor and outdoor areas — suitable for Christmas parties, birthdays, and work events. Enquire via our contact page." }
    ]
  },
  ballarat: {
    name: "Ballarat",
    heading: "Best Wood-Fired Pizza Near Ballarat",
    distanceHook: "Just a 12-minute scenic drive (11km) from the Ballarat CBD.",
    title: "Best Wood-Fired Pizza Near Ballarat | Red Door Pizza",
    description: "Looking for the best wood-fired pizza near Ballarat? Just a 12-minute drive to Buninyong for authentic fior di latte pizza, ham & pineapple, gluten-free options, and family dining.",
    schemaLocality: "Ballarat",
    bodyCopy: "Red Door Pizza is in historic Buninyong, just 12 minutes from the Ballarat CBD — a different pace from the city. Our wood-fired pizzeria serves authentic Italian-style dishes built around imported fior di latte, slow-cooked meats from the Buninyong Butcher, and fresh produce from Peaches Fruit Market. If you're searching for an Italian restaurant near Ballarat that does things differently, our traditional wood-fire oven runs at 400°C, cooking every pizza from scratch with long-fermentation artisan dough. Our menu covers more than pizza — house-made pastas including a 10-hour slow-cooked lamb ragu, gluten-free pizza bases and gluten-free spaghetti bolognese, vegetarian options, and desserts anchored by locally made il piccolo gelato. Families are welcome with a dedicated kids corner featuring a play kitchen, books, and colouring pages, plus a Kids & Teens menu with 10-inch pizzas and chicken nuggets. We also host group bookings, work break-ups, and Christmas parties for up to 100 guests across our indoor lounge and festoon-lit outdoor beer garden. Free parking is available on-site, and our vacuum-sealed take-home pizza bases are stocked at local IGAs across the Ballarat region. Whether you're after a quick Margherita, a shared feast with friends, or a function venue outside the CBD, Red Door Pizza is the Italian restaurant near Ballarat locals recommend.",
    premiumHook: "Our kitchen uses imported Italian fior di latte alongside local produce from Peaches Fruit Market and the Buninyong Butcher. Dessert options include il piccolo gelato, made locally in the Ballarat region.",
    familyEventsCopy: "We offer a dedicated kids play area so parents can relax. Planning a work Christmas party or group event? Our venue hosts up to 100 guests across indoor and outdoor spaces with festoon lighting.",
    faqs: [
      { question: "How far is Red Door Pizza from Ballarat?", answer: "We are 12 minutes by car (11km) from the Ballarat CBD, located in historic Buninyong." },
      { question: "Is Red Door Pizza family-friendly?", answer: "We have a dedicated kids corner with a play kitchen and books, plus a Kids & Teens menu with 10-inch pizzas and chicken nuggets." },
      { question: "Where can I buy Red Door Pizza bases in Ballarat?", answer: "Our vacuum-sealed, wood-fired pizza bases are stocked at local IGAs across the Ballarat region, including Beaufort, Creswick, and Elaine Farmgate." }
    ]
  },
  meredith: {
    name: "Meredith",
    heading: "Wood-Fired Pizza Takeaway & Dine-In Near Meredith",
    distanceHook: "A short, scenic drive straight up the Midland Hwy from Meredith.",
    title: "Pizza Near Meredith",
    description: "Red Door Pizza in Buninyong — a short drive from Meredith for authentic wood-fired pizzas, homemade pastas, and a family-friendly atmosphere.",
    schemaLocality: "Meredith",
    bodyCopy: "Red Door Pizza is a short drive from Meredith along the Midland Highway — close enough for a spontaneous weeknight dinner or a weekend takeaway with the family. Our wood-fired menu is built around imported Italian fior di latte, slow-cooked meats sourced from the Buninyong Butcher, and fresh produce from Peaches Fruit Market. Every pizza is cooked in our traditional wood-fire oven at 400°C using long-fermentation artisan dough, giving you that authentic char and flavour you won't find from a standard oven. If you're after gluten-free pizza near Meredith, our gluten-free bases are cooked in the same wood-fire oven and hold together without crumbling — a common complaint with GF bases elsewhere. We also serve gluten-free spaghetti bolognese, vegetarian pizzas, and house-made pastas including a 10-hour slow-cooked lamb ragu. For dessert, il piccolo gelato is made locally in the Ballarat region and available in multiple flavours. Pre-order via Wowapps for a timed pickup, or sit in our relaxed indoor lounge and outdoor beer garden. Our venue has a kids corner for younger guests and accommodates group bookings for up to 100 guests — suitable for family dinners, celebrations, and work events. Red Door Pizza is the wood-fired pizzeria Meredith locals drive to for quality ingredients, generous portions, and a relaxed atmosphere.",
    premiumHook: "We use imported Italian fior di latte cheese alongside locally sourced meats. Our gluten-free pizza bases and vegetarian options are popular choices.",
    familyEventsCopy: "Our venue has a kids corner for younger guests and accommodates group bookings for up to 100 guests — suitable for family dinners, celebrations, and work events.",
    faqs: [
      { question: "Where is the best pizza near Meredith?", answer: "Red Door Pizza in Buninyong serves wood-fired pizza just a short drive north of Meredith along the Midland Highway." },
      { question: "Can I order takeaway pizza near Meredith?", answer: "Yes. Pre-order via Wowapps for a timed pickup from our Buninyong kitchen." },
      { question: "Do you cater for dietary requirements?", answer: "We have vegetarian options and gluten-free pizza bases. The gluten-free Spaghetti Bolognese is also available." }
    ]
  },
  creswick: {
    name: "Creswick",
    heading: "Authentic Wood-Fired Pizza Near Creswick",
    distanceHook: "A convenient regional drive from Creswick to our Buninyong kitchen.",
    title: "Pizza Near Creswick | Wood-Fired Pizza | Red Door Pizza",
    description: "Authentic wood-fired pizza near Creswick, with dine-in, takeaway pickup in Buninyong, and bake-at-home bases stocked at Creswick IGA.",
    schemaLocality: "Creswick",
    bodyCopy: "For Creswick residents, weekend visitors, and travelers exploring the central Victorian countryside, Red Door Pizza offers an authentic wood-fired pizza stop in nearby Buninyong. Our traditional oven runs at 400°C, cooking long-fermentation dough with imported Italian fior di latte, locally sourced meats, and fresh produce from Peaches Fruit Market. Make the short drive for a relaxed dine-in meal in our indoor lounge or family-friendly outdoor courtyard, or pre-order through Wowapps for a timed takeaway pickup. The menu includes classic and premium pizzas, house-made pasta, gluten-free bases, vegetarian choices, kids meals, and locally made il piccolo gelato. Creswick customers can also enjoy Red Door Pizza at home: our vacuum-sealed, pre-cooked wood-fired pizza bases are stocked locally at Creswick IGA. They are an easy option for a regional dinner, a weekend gathering, or a convenient meal after a day visiting Creswick gardens and surrounding attractions. Whether you are searching for pizza Creswick, food near Creswick, Creswick takeaway, or Creswick IGA pizza, Red Door Pizza connects local convenience with a proper wood-fired experience.",
    premiumHook: "Imported Italian fior di latte is paired with local produce and slow-cooked meats from the Buninyong Butcher. Creswick IGA also stocks our bake-at-home pizza bases.",
    familyEventsCopy: "Families can dine in our relaxed lounge or outdoor courtyard, with a kids corner, kids menu, and space for group meals after a day exploring the Creswick region.",
    faqs: [
      { question: "Can I order Creswick takeaway pizza from Red Door Pizza?", answer: "Yes. Pre-order through Wowapps for a timed takeaway pickup from our Buninyong kitchen, a short drive from Creswick." },
      { question: "Do you offer gluten-free pizza near Creswick?", answer: "Yes. Gluten-free pizza bases and gluten-free spaghetti bolognese are available. Our kitchen handles standard flour, so guests with severe coeliac disease should discuss their requirements with us." },
      { question: "Where can I buy Red Door Pizza near Creswick?", answer: "Our vacuum-sealed, pre-cooked wood-fired pizza bases are stocked at Creswick IGA for baking at home." }
    ]
  },
  beaufort: {
    name: "Beaufort",
    heading: "Wood-Fired Pizza & Takeaway Near Beaufort",
    distanceHook: "Enjoy a regional drive to Buninyong or find our take-home range at Beaufort IGA.",
    title: "Pizza Near Beaufort | Wood-Fired Pizza | Red Door Pizza",
    description: "Wood-fired pizza and takeaway near Beaufort, with dine-in dining in Buninyong and vacuum-sealed pizza bases stocked at Beaufort IGA.",
    schemaLocality: "Beaufort",
    bodyCopy: "Beaufort locals and visitors have two ways to enjoy Red Door Pizza. Make the drive to our Buninyong restaurant for a wood-fired meal in the rustic indoor lounge or festoon-lit outdoor courtyard, or pick up our vacuum-sealed wood-fired range from Beaufort IGA and bake it at home. At the restaurant, every pizza is cooked in a traditional 400°C oven using long-fermentation dough, imported Italian fior di latte, local produce, and slow-cooked meats from the Buninyong Butcher. Our menu also includes house-made lasagna, lamb ragu, gluten-free pasta, vegetarian pizzas, kids meals, starters, and locally made gelato. For Beaufort takeaway, Wowapps lets you pre-order for a timed pickup from the Buninyong kitchen, helping regional families plan dinner without waiting. The take-home range includes Garlic Starter, Margherita, Pumpkin, Hot Salami, Meatlovers, and Lamb flavors, with Beaufort IGA providing a convenient local stockist option. Searchers looking for takeaway Beaufort, food Beaufort, pizza Beaufort, or Beaufort IGA pizza can choose between a complete dine-in experience and an easy bake-at-home meal.",
    premiumHook: "Beaufort IGA stocks our vacuum-sealed pizza range, while the Buninyong restaurant serves imported fior di latte, local ingredients, and slow-cooked regional comfort food.",
    familyEventsCopy: "Our Buninyong lounge and courtyard suit family dinners, celebrations, and group bookings, with a kids corner and capacity for up to 100 guests.",
    faqs: [
      { question: "How do I order pickup from Beaufort?", answer: "Order through Wowapps and choose a timed takeaway pickup from our Buninyong kitchen, or visit Beaufort IGA for our bake-at-home range." },
      { question: "Does Beaufort IGA stock Red Door Pizza?", answer: "Yes. Beaufort IGA stocks our vacuum-sealed, pre-cooked wood-fired pizza bases in a selection of popular flavors." },
      { question: "Can Beaufort groups book a meal at Red Door Pizza?", answer: "Yes. We host family celebrations, work events, and group bookings for up to 100 guests across our indoor lounge and outdoor beer garden." }
    ]
  },
  elaine: {
    name: "Elaine",
    heading: "Wood-Fired Pizza & Farmgate Stockist Near Elaine",
    distanceHook: "A practical regional stop near the Midland Highway, with dine-in and bake-at-home options.",
    title: "Pizza Near Elaine | Wood-Fired Pizza | Red Door Pizza",
    description: "Wood-fired pizza near Elaine, with dine-in and takeaway in Buninyong and vacuum-sealed pizza bases available at Elaine Farmgate.",
    schemaLocality: "Elaine",
    bodyCopy: "Elaine locals and travelers moving along the Midland Highway can enjoy Red Door Pizza as either a destination meal or a convenient regional pantry option. Our Buninyong restaurant serves authentic pizzas from a traditional 400°C wood-fire oven, alongside house-made pastas, gluten-free choices, vegetarian dishes, kids meals, and locally made il piccolo gelato. Settle into the relaxed indoor lounge or outdoor courtyard for dine-in, or pre-order through Wowapps for a timed takeaway pickup when you are planning a trip through the region. For an easy meal at home, our vacuum-sealed pizza bases are pre-cooked in the Buninyong oven and available at Elaine Farmgate. The range includes Garlic Starter, Margherita, Pumpkin, Hot Salami, Meatlovers, and Lamb flavors, giving Elaine households and travelers a choice of bake-at-home dinners with Red Door character. The combination of farmgate convenience and restaurant-quality ingredients makes us a useful answer for food near Elaine, Elaine Farmgate pizza, and pizza near Elaine searches. Visit the restaurant for the full experience, or pick up a sealed base when you need a flexible regional meal.",
    premiumHook: "Elaine Farmgate stocks our vacuum-sealed wood-fired pizza bases, while our kitchen pairs imported Italian fior di latte with local produce and regional meats.",
    familyEventsCopy: "The Buninyong venue offers a family-friendly kids corner, indoor lounge, outdoor courtyard, and group capacity for up to 100 guests.",
    faqs: [
      { question: "Can I order regional pickup near Elaine?", answer: "Yes. Pre-order through Wowapps for a timed takeaway pickup from Red Door Pizza in Buninyong, or choose our bake-at-home range from Elaine Farmgate." },
      { question: "What is available at Elaine Farmgate?", answer: "Elaine Farmgate stocks our vacuum-sealed, pre-cooked wood-fired pizza bases in flavors including Margherita, Pumpkin, Hot Salami, Meatlovers, and Lamb." },
      { question: "Are there dietary choices near Elaine?", answer: "Our restaurant offers vegetarian pizzas, gluten-free pizza bases, and gluten-free spaghetti bolognese. The kitchen handles standard flour, so severe coeliac requirements should be discussed before ordering." }
    ]
  }
};

export const citySlugs = Object.keys(locationData) as CitySlug[];
