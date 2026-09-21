export type GuideSlug =
  | "family-friendly-pizza-ballarat"
  | "work-christmas-party-venues-buninyong"
  | "gluten-free-pizza-ballarat"
  | "vegan-and-vegetarian-pizza-ballarat"
  | "wood-fired-pasta-and-comfort-food-ballarat"
  | "take-home-wood-fired-pizza-ballarat";

export interface GuideData {
  title: string;
  description: string;
  heading: string;
  subheading: string;
  sections: { title: string; body: string }[];
  ctaText: string;
  ctaLink: string;
  faqs: { question: string; answer: string }[];
}

export const guidesData: Record<GuideSlug, GuideData> = {
  "family-friendly-pizza-ballarat": {
    title: "Family-Friendly Pizza Near Ballarat",
    description: "Red Door Pizza near Ballarat — dedicated kids corner, kids menu, and a spacious outdoor courtyard for family dinners.",
    heading: "Family-Friendly Pizza Dining Near Ballarat",
    subheading: "A 12-minute drive from Ballarat CBD, with a kids corner, kids menu, and outdoor courtyard.",
    sections: [
      {
        title: "Built for Parents and Kids",
        body: "Red Door Pizza in Buninyong is a 12-minute drive from Ballarat CBD. Our venue has a dedicated kids corner with a wooden play kitchen, children's books, and colouring pages. Parents can see the play area from their table. Our outdoor courtyard and spacious indoor lounge work well for large families and prams."
      },
      {
        title: "The Kids Corner",
        body: "Our indoor kids corner has a wooden play kitchen, a small library of children's books, and colouring-in pages. The area is visible from the main dining room, so parents can keep an eye on little ones while enjoying their meal."
      },
      {
        title: "The Menu",
        body: "Our Kids & Teens menu has 10-inch Margherita ($17), Ham ($18), and Ham & Pineapple ($19) pizzas, plus Chicken Nuggets & Chips ($13). For adults: wood-fired pizzas with imported fior di latte, slow-cooked meats from the Buninyong Butcher, gluten-free bases, and house-made pastas. Finish with il piccolo gelato — made locally in the Ballarat region."
      }
    ],
    ctaText: "View Our Kids & Full Menu",
    ctaLink: "/menu",
    faqs: [
      { question: "Do you have a kids menu?", answer: "Yes. 10-inch Margherita ($17), Ham ($18), Ham & Pineapple ($19), and Chicken Nuggets & Chips ($13). A kids juice and ice cream combo is $5." },
      { question: "Is there space for prams and large families?", answer: "Our outdoor courtyard and indoor lounge have space for prams and large groups." },
      { question: "Do you have high chairs?", answer: "Yes. Mention you need one when booking." }
    ]
  },
  "work-christmas-party-venues-buninyong": {
    title: "Group & Christmas Functions Near Ballarat",
    description: "Book your work break-up or Christmas party at Red Door Pizza. Capacity for 100 guests, wood-fired catering, and a beer garden just outside Ballarat.",
    heading: "Work Christmas Party and Group Function Venue",
    subheading: "A rustic venue in Buninyong with capacity for up to 100 guests, 11km from Ballarat CBD.",
    sections: [
      {
        title: "A Different Kind of Function Venue",
        body: "Red Door Pizza is 11km from Ballarat CBD in historic Buninyong. Our venue is a rustically styled pizzeria with a festoon-lit outdoor beer garden and indoor lounge — a different pace from standard function rooms. We host work break-ups, Christmas parties, birthdays, and private events for groups of 30 to 100 guests."
      },
      {
        title: "Flexible Spaces for Groups",
        body: "Our indoor lounge suits winter events, while the outdoor beer garden with festoon lighting works well for warmer months. The venue holds up to 100 guests across both areas. We can configure the space for seated dining or standing events depending on your group size."
      },
      {
        title: "Wood-Fired Catering",
        body: "Our menu features wood-fired pizzas, house-made pastas, and dietary options including gluten-free bases and vegetarian selections. We offer custom group packages — pair the food with our bar options for a complete event. Enquire via our contact page for group pricing."
      }
    ],
    ctaText: "Enquire About Your Event",
    ctaLink: "/contact",
    faqs: [
      { question: "What is your maximum capacity for private functions?", answer: "Up to 100 guests across our indoor lounge and outdoor beer garden." },
      { question: "Can you cater to dietary requirements for large groups?", answer: "We have gluten-free bases, vegetarian options, and can accommodate other dietary needs. Discuss your requirements when enquiring." },
      { question: "Do we get exclusive use of the venue?", answer: "Available depending on date, time, and group size. Contact us to discuss." }
    ]
  },
  "gluten-free-pizza-ballarat": {
    title: "Gluten-Free Pizza Near Ballarat",
    description: "Gluten-free pizza bases and GF spaghetti bolognese at Red Door Pizza in Buninyong — 12 minutes from Ballarat.",
    heading: "Gluten-Free Pizza and Pasta Near Ballarat",
    subheading: "Wood-fired gluten-free pizza bases and house-made GF pasta, 12 minutes from Ballarat CBD.",
    sections: [
      {
        title: "Gluten-Free Pizza, Wood-Fired",
        body: "Our gluten-free pizza bases are cooked in the same traditional wood-fire oven as our standard pizzas. They crisp up without crumbling — a common complaint with GF bases. The menu includes Margherita, Pumpkin, and Mushroom pizzas, all available on gluten-free bases."
      },
      {
        title: "Gluten-Free Pasta",
        body: "Our house-made Beef & Pork Spaghetti Bolognese is available with gluten-free pasta. The Lamb Ragu (slow-cooked for 10 hours with tomato, red wine, rosemary, and fresh pappardelle) can also be served with GF pasta on request."
      },
      {
        title: "Cross-Contamination Note",
        body: "Our kitchen handles standard flour daily. Gluten-free bases are cooked in the same wood-fire oven as standard pizzas. For guests with severe coeliac disease, this is worth noting. For those with standard intolerances, our GF options are a reliable choice."
      }
    ],
    ctaText: "Order Online via Wowapps",
    ctaLink: "https://orders.wowapps.com/order/reddoorpizzeria",
    faqs: [
      { question: "Are your gluten-free bases cooked in the same oven?", answer: "Yes. Our kitchen handles standard flour daily, so we advise guests with severe coeliac disease to make an informed choice." },
      { question: "What other gluten-free options do you have?", answer: "GF pizza bases, GF Spaghetti Bolognese, and naturally gluten-free sides and salads." },
      { question: "Is there an extra charge for gluten-free bases?", answer: "Yes, a small surcharge applies to GF pizza bases and GF pasta." }
    ]
  },
  "vegan-and-vegetarian-pizza-ballarat": {
    title: "Vegetarian & Vegan Pizza Options Near Ballarat | Red Door Pizza",
    description: "Explore vegetarian and vegan-friendly wood-fired pizza options near Ballarat, with local produce, Meredith goat cheese, and dairy-free adjustments in Buninyong.",
    heading: "Vegetarian & Vegan Wood-Fired Pizza Near Ballarat",
    subheading: "Plant-based comfort food featuring Meredith goat cheese, fresh local produce, and vegan-friendly pizza bases.",
    sections: [
      {
        title: "Vegetarian Wood-Fired Favorites",
        body: "Red Door Pizza offers several vegetarian choices for diners near Ballarat, including Pumpkin & Beet Pizza, Mushroom Pizza, Potato Pizza, and Margherita Pizza. Each is cooked in our traditional wood-fire oven with long-fermentation dough, imported fior di latte, and produce selected for freshness. Meredith goat cheese, roasted pumpkin, beetroot, mushrooms, rocket, spinach, and herbs bring distinct flavors without relying on heavy meat toppings. Our kitchen also offers vegetarian starters and salads, making it easy to build a shared meal for a family or group."
      },
      {
        title: "Vegan-Friendly Adjustments",
        body: "For vegan diners, ask our team about dairy-free adjustments when ordering. Cheese can be omitted from suitable pizzas, and toppings can be discussed so the final combination works for your dietary preference. Pizza bases and vegetable toppings provide a flexible starting point, while our staff can explain which sauces, garnishes, and sides are suitable. Because standard flour and dairy are handled in the kitchen, guests with severe allergies should discuss their needs before ordering."
      },
      {
        title: "Fresh Local Ingredients",
        body: "Fresh produce from Peaches Fruit Market supports our vegetarian menu, while Meredith goat cheese adds a local regional note to several dishes. The result is plant-forward comfort food with a clear connection to the Ballarat region. Visit for dine-in in our Buninyong lounge or courtyard, or review the full menu before ordering takeaway."
      }
    ],
    ctaText: "View Vegetarian Menu",
    ctaLink: "/menu",
    faqs: [
      { question: "Can vegetarian pizzas be adjusted to be dairy-free?", answer: "Ask our team about omitting cheese and selecting suitable toppings. Dairy and standard flour are handled in the kitchen, so guests with severe allergies should discuss requirements before ordering." },
      { question: "Do you have vegetarian starter pizzas?", answer: "Yes. Garlic Starter Pizza, Sweet Chili Starter Pizza, and Truffle Oil Starter Pizza are vegetarian-friendly options, subject to current preparation and ingredient availability." },
      { question: "Where do your vegetarian ingredients come from?", answer: "We source fresh produce from Peaches Fruit Market and use Meredith goat cheese in selected vegetarian dishes." }
    ]
  },
  "wood-fired-pasta-and-comfort-food-ballarat": {
    title: "Wood-Fired Pasta, Lasagna & Lamb Ragu Near Ballarat",
    description: "Discover house-made lasagna, 10-hour lamb ragu, and gluten-free spaghetti bolognese near Ballarat at Red Door Pizza in Buninyong.",
    heading: "Authentic Wood-Fired Pasta & Italian Comfort Food Near Ballarat",
    subheading: "Slow-cooked 10-hour lamb ragu, house-made lasagna, and gluten-free spaghetti bolognese in Buninyong.",
    sections: [
      {
        title: "House-Made Pasta in Buninyong",
        body: "Red Door Pizza is known for wood-fired pizza, but our pasta menu gives Ballarat diners another reason to make the short trip to Buninyong. House-made Beef & Pork Lasagna is layered with rich filling and bechamel before being baked in our wood-fire oven. Lamb Ragu is slow-cooked for 10 hours with tomato, red wine, and rosemary, then served with fresh pappardelle for a deep, comforting regional meal."
      },
      {
        title: "Local Meat and Gluten-Free Options",
        body: "Our slow-cooked meats are sourced from the Buninyong Butcher, connecting the menu to local suppliers and the surrounding community. Gluten-free diners can choose Beef & Pork Spaghetti Bolognese with premium gluten-free pasta, and the Lamb Ragu may be adaptable with gluten-free pasta on request. Our kitchen handles standard flour daily, so guests with severe coeliac disease should discuss cross-contact requirements with the team."
      },
      {
        title: "Comfort Food for the Whole Family",
        body: "The pasta menu works for family dinners, casual date nights, and takeaway meals. Kids can choose from the dedicated Kids & Teens menu, while adults can pair pasta with starters, salads, wood-fired pizza, or locally made gelato. Dine in the lounge or courtyard, or ask about suitable takeaway packaging when placing an order through Wowapps."
      }
    ],
    ctaText: "Explore Pasta Menu",
    ctaLink: "/menu",
    faqs: [
      { question: "What gluten-free pasta options do you offer?", answer: "Gluten Free Spaghetti Bolognese is available, and Lamb Ragu may be served with gluten-free pasta on request. Please discuss severe coeliac requirements with the team." },
      { question: "Can pasta be packaged for takeaway?", answer: "Yes. Order through Wowapps or contact the restaurant to confirm current takeaway packaging and pickup timing for pasta dishes." },
      { question: "Do you offer pasta portions for children?", answer: "Our Kids & Teens menu includes smaller pizzas and Chicken Nuggets & Chips. Ask the team about suitable pasta portions when booking or ordering." }
    ]
  },
  "take-home-wood-fired-pizza-ballarat": {
    title: "Take-Home Vacuum-Sealed Wood-Fired Pizza | Ballarat Region",
    description: "Find Red Door Pizza's pre-cooked, vacuum-sealed wood-fired bases at local stockists across the Ballarat region.",
    heading: "Bake-At-Home Wood-Fired Pizza Across the Ballarat Region",
    subheading: "Enjoy our signature pre-cooked wood-fired bases stocked at local IGAs in Beaufort, Creswick, Elaine, and Buninyong.",
    sections: [
      {
        title: "Pre-Cooked for Bake-at-Home Convenience",
        body: "Red Door Pizza's take-home bases are pre-cooked in our traditional 400°C wood-fire oven, then vacuum-sealed to help preserve freshness until you are ready to bake. They make it simple to bring a wood-fired pizza experience into a home kitchen, whether you are planning a family dinner, a weekend gathering, or a regional road-trip meal. Follow the packaging instructions for reheating and check the product before use."
      },
      {
        title: "Available Flavors",
        body: "The current range includes Garlic Starter, Margherita, Pumpkin, Hot Salami, Meatlovers, and Lamb. The flavors cover classic, vegetarian, and meat-focused preferences, with the same Red Door ingredients and regional identity found in our Buninyong restaurant. Availability can vary by store, so check with the stockist before traveling."
      },
      {
        title: "Where to Find the Range",
        body: "Local stockists include Buninyong FoodWorks, Beaufort IGA, Creswick IGA, and Elaine Farmgate. These locations give Ballarat-region customers several convenient ways to buy Red Door Pizza without dining in. Businesses interested in carrying the vacuum-sealed range can contact us to discuss wholesale stockist enquiries."
      }
    ],
    ctaText: "Find Your Nearest Stockist",
    ctaLink: "/stockists",
    faqs: [
      { question: "How do I reheat the vacuum-sealed pizza bases?", answer: "Follow the reheating instructions on the product packaging, including the recommended oven temperature and timing, and ensure the pizza is heated through before serving." },
      { question: "Can I store the take-home pizzas in the freezer?", answer: "Check the packaging for the current storage guidance and use-by information. Contact the stockist or Red Door Pizza if you need clarification before freezing or reheating." },
      { question: "How can my business become a stockist?", answer: "Contact Red Door Pizza through the contact page to enquire about wholesale supply and carrying the vacuum-sealed wood-fired range." }
    ]
  }
};

export const guideSlugs = Object.keys(guidesData) as GuideSlug[];
