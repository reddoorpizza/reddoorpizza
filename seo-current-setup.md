# Current SEO State & Entity Architecture Report

**Site:** Red Door Pizza (`https://www.reddoorpizza.com.au`)
**Inspection method:** Static source inspection only. The application was not executed.
**Inspection scope:** `app/`, including `app/components/` and `app/config/`. The workspace has no separate root-level `components/` or `config/` directory; those implementations live under `app/components/` and `app/config/`.

## Executive Summary

- The site has a shared `Restaurant` entity in the root layout, with `Red Door Pizza` as the canonical business entity.
- Route metadata is implemented for all requested routes. Static pages export metadata directly; location and guide pages generate it from typed configuration records.
- Canonical URLs are configured for every requested indexable route. Most content routes also define Open Graph images using `/Banner.jpg`; Privacy and Terms do not.
- `FAQPage` is implemented for every location and guide page, but the homepage FAQ component is presentation-only and does not emit FAQ JSON-LD.
- `Menu` JSON-LD is emitted globally on `/menu` and a smaller highlighted `Menu` object is emitted on each location page.
- Breadcrumb JSON-LD is emitted in the root layout for every page and is emitted again with page-specific items on location and guide pages. This creates duplicate BreadcrumbList output on those routes.
- The menu page uses `slugify(item.name)` for deep-link IDs. Despite the request wording, IDs are currently item-name-only and do not include a city suffix.
- The main entity and content architecture consistently connect Buninyong, Ballarat, and Meredith; menu, stockists, guides, contact, and location pages are cross-linked through shared navigation and contextual CTAs.

## 1. Metadata, Titles, Descriptions, and Target Keywords

### Shared root metadata

Source: [app/layout.tsx](app/layout.tsx)

| Field | Exact value |
|---|---|
| `metadataBase` | `https://www.reddoorpizza.com.au` |
| Default title | `Red Door Pizza \| Wood-Fired Pizza in Buninyong, VIC` |
| Title template | `%s \| Red Door Pizza` |
| Default description | `Authentic wood-fired pizza in Buninyong, just 12 minutes from Ballarat. Imported fior di latte, locally sourced ingredients, gluten-free options, and family-friendly dining.` |
| Shared keywords | `pizza`, `buninyong`, `wood-fired`, `red door pizza`, `pizzeria`, `victoria`, `ballarat` |
| Shared OG site name | `Red Door Pizza` |
| Shared OG locale/type | `en_AU` / `website` |
| Shared OG image | `/Banner.jpg`, 1200 x 630, alt `Red Door Pizza - Wood-Fired Pizza in Buninyong` |
| Shared Twitter card | `summary_large_image` |
| Shared canonical | None at root level; child routes define their own canonical where applicable |

### Route metadata comparison

Values below are taken from the route-level `metadata` export or the dynamic `generateMetadata` implementation. Because the root title template is inherited, the rendered document title will normally append ` | Red Door Pizza` to route title strings that do not already include the brand.

| Route | Exact title source value | Exact description | Canonical | OG title | OG description | OG image |
|---|---|---|---|---|---|---|
| `/` | `Wood-Fired Pizza Near Ballarat \| Red Door Pizza` | `Authentic wood-fired pizza in Buninyong, just 12 minutes from Ballarat. Imported fior di latte, locally sourced meats, gluten-free options, and a family-friendly venue with kids corner.` | `/` | `Wood-Fired Pizza Near Ballarat` | `Authentic wood-fired pizza in Buninyong, just 12 minutes from Ballarat. Imported fior di latte, locally sourced meats, and family-friendly dining.` | `/Banner.jpg` |
| `/menu` | `Wood-Fired Pizza, Gluten-Free Pizza & Italian Menu` | `Explore our authentic menu featuring imported fior di latte wood-fired pizzas, homemade pastas, gluten-free pizza bases, and local gelato in Buninyong - 12 minutes from Ballarat.` | `/menu` | `Wood-Fired Pizza, Gluten-Free Pizza & Italian Menu \| Red Door Pizza` | `Explore our authentic menu featuring imported fior di latte wood-fired pizzas, homemade pastas, gluten-free pizza bases, and local gelato in Buninyong.` | `/Banner.jpg` |
| `/contact` | `Contact Us` | `Get in touch with Red Door Pizza in Buninyong. Call us, visit us at 401 Warrenheip St, or send a booking, function, or general enquiry online.` | `/contact` | `Contact Us \| Red Door Pizza` | Same as route description | `/Banner.jpg` |
| `/stockists` | `Stockists \| Ballarat Region` | `Take home our authentic, vacuum-sealed wood-fired pizzas. Pre-cooked in our Buninyong oven and stocked at local IGAs in Beaufort, Creswick, and Elaine Farmgate.` | `/stockists` | `Stockists \| Ballarat Region \| Red Door Pizza` | Same as route description | `/Banner.jpg` |
| `/locations/buninyong` | `Wood-Fired Pizza in Buninyong` | `Buninyong's wood-fired pizzeria. Featuring imported fior di latte, gluten-free options, a dedicated kids corner, and seating for 100 guests.` | `/locations/buninyong` | Same as title | Same as description | `/Banner.jpg`, alt uses `Authentic Wood-Fired Pizza in Buninyong` |
| `/locations/ballarat` | `Wood-Fired Pizza Near Ballarat` | `Red Door Pizza in Buninyong - just a 12-minute drive from Ballarat for authentic fior di latte pizza, gluten-free pastas, and a relaxed, kid-friendly courtyard.` | `/locations/ballarat` | Same as title | Same as description | `/Banner.jpg`, alt uses `Wood-Fired Pizza Near Ballarat` |
| `/locations/meredith` | `Pizza Near Meredith` | `Red Door Pizza in Buninyong - a short drive from Meredith for authentic wood-fired pizzas, homemade pastas, and a family-friendly atmosphere.` | `/locations/meredith` | Same as title | Same as description | `/Banner.jpg`, alt uses `Wood-Fired Pizza Takeaway & Dine-In Near Meredith` |
| `/guides/family-friendly-pizza-ballarat` | `Family-Friendly Pizza Near Ballarat` | `Red Door Pizza near Ballarat - dedicated kids corner, kids menu, and a spacious outdoor courtyard for family dinners.` | `/guides/family-friendly-pizza-ballarat` | Same as title | Same as description | `/Banner.jpg`, alt uses `Red Door Pizza - Family-Friendly Pizza Dining Near Ballarat` |
| `/guides/work-christmas-party-venues-buninyong` | `Group & Christmas Functions Near Ballarat` | `Book your work break-up or Christmas party at Red Door Pizza. Capacity for 100 guests, wood-fired catering, and a beer garden just outside Ballarat.` | `/guides/work-christmas-party-venues-buninyong` | Same as title | Same as description | `/Banner.jpg`, alt uses `Red Door Pizza - Work Christmas Party and Group Function Venue` |
| `/guides/gluten-free-pizza-ballarat` | `Gluten-Free Pizza Near Ballarat` | `Gluten-free pizza bases and GF spaghetti bolognese at Red Door Pizza in Buninyong - 12 minutes from Ballarat.` | `/guides/gluten-free-pizza-ballarat` | Same as title | Same as description | `/Banner.jpg`, alt uses `Red Door Pizza - Gluten-Free Pizza and Pasta Near Ballarat` |
| `/privacy` | `Privacy Policy` | `How Red Door Pizza collects, uses, and protects your personal information when you use our website, order online, or contact us.` | `/privacy` | `Privacy Policy \| Red Door Pizza` | Same as route description | Not configured |
| `/terms` | `Terms & Conditions` | `Terms and conditions for using the Red Door Pizza website, ordering online, and dining at our Buninyong wood-fired pizzeria.` | `/terms` | `Terms & Conditions \| Red Door Pizza` | Same as route description | Not configured |

Dynamic fallback behavior:

- An unknown location slug returns title `Pizza Location Not Found | Red Door Pizza` and a fallback description about Buninyong, Ballarat, and Meredith. It has no explicit canonical or Open Graph object in the fallback.
- An unknown guide slug returns `{}` from `generateMetadata`, allowing inherited metadata to apply.

### Headings and explicit keyword targets

| Route/page family | H1 | H2/H3 and semantic keyword blocks | Primary explicit keyword targets |
|---|---|---|---|
| `/` | `Wood-Fired Pizza in Buninyong, Just 12 Minutes from Ballarat` | `What Makes Us Different`; `Dine Under the Stars in Our Rustic Beer Garden`; `Featured Favorites`; `Take Red Door Pizza Home`; `Wood-Fired Pizza in the Ballarat Region`; `Plan Your Visit`; guide cards for family-friendly dining, gluten-free options, groups/functions; `Frequently Asked Questions`; `Host Your Next Event at Red Door` | wood-fired pizza Buninyong, pizza near Ballarat, Ballarat region pizza, rustic beer garden, family dining, gluten-free pizza, group functions, take-home pizza bases |
| `/menu` | `Wood-Fired Pizza Menu` | Category H2s: `Wood-Fired Pizzas`, `Take-Home Pizza Dough`, `Starters & Sides`, `Pasta`, `Kids/Teen/Seniors`, `Dessert`, `Drinks`; each item is an H3 | wood-fired pizza, gluten-free pizza, Italian menu, pizza Ballarat, pizza Buninyong, pasta Ballarat, gelato Buninyong, loaded fries Ballarat, kids pizza Ballarat |
| `/contact` | `Contact Us` | Route content includes `Call Us`, `Visit Us`, `Opening Hours`, and the enquiry form; homepage contact component uses `Visit Red Door Pizza in Buninyong` | contact Red Door Pizza, pizza Buninyong, bookings, private functions, wood-fired pizza |
| `/stockists` | `Enjoy Red Door Pizza at Home` | `Our Vacuum-Sealed Range`, `Where to Buy`, `Want to stock Red Door Pizza?`, `Explore Red Door`; flavor/item H3s | stockists Ballarat region, take-home pizza, vacuum-sealed wood-fired pizza, buy pizza bases, Buninyong, Beaufort, Creswick, Elaine |
| `/locations/[city]` | Dynamic `heading`: `Authentic Wood-Fired Pizza in Buninyong`; `Wood-Fired Pizza Near Ballarat`; or `Wood-Fired Pizza Takeaway & Dine-In Near Meredith` | Dynamic H2 `Experience Authentic Comfort Food Near {city}`; H3 `Locally Sourced & Gluten Free Options`, `Family Friendly & Event Bookings`, `Visit Red Door Pizza`, `Explore nearby locations`; H2 `Learn More`, `Frequently Asked Questions` | location-specific pizza intent, gluten-free pizza, family-friendly dining, event bookings, takeaway, distance/local modifiers |
| `/guides/[slug]` | Dynamic guide heading: `Family-Friendly Pizza Dining Near Ballarat`; `Work Christmas Party and Group Function Venue`; or `Gluten-Free Pizza and Pasta Near Ballarat` | Dynamic section H2s plus `Common Questions`; related location and related guide links | family-friendly pizza Ballarat, Christmas party venue Ballarat/Buninyong, gluten-free pizza Ballarat, gluten-free pasta |
| `/privacy` | `Privacy Policy` | H2 sections 1-10, including third-party services, cookies/analytics, data security, rights, and contact | privacy policy and online-order information handling; no commercial target keyword strategy |
| `/terms` | `Terms & Conditions` | H2 sections 1-11, including menu pricing, online orders, reservations/functions, third-party services, and governing law | terms and conditions, online orders, Buninyong pizzeria; primarily trust/legal intent |

## 2. Implemented Structured Data (JSON-LD)

### 2.1 Root Restaurant entity

Source: [app/layout.tsx](app/layout.tsx). This object is rendered on every route inside the document `<head>`.

```json
{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": "https://www.reddoorpizza.com.au/#restaurant",
  "name": "Red Door Pizza",
  "image": "https://www.reddoorpizza.com.au/logo.png",
  "url": "https://www.reddoorpizza.com.au",
  "telephone": "0353418235",
  "priceRange": "$$",
  "servesCuisine": ["Pizza", "Italian"],
  "menu": "https://www.reddoorpizza.com.au/menu",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "401 Warrenheip St",
    "addressLocality": "Buninyong",
    "addressRegion": "VIC",
    "postalCode": "3357",
    "addressCountry": "AU"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -37.6534,
    "longitude": 143.8821
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday"],
      "opens": "17:00",
      "closes": "21:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Friday", "Saturday", "Sunday"],
      "opens": "12:00",
      "closes": "21:00"
    }
  ],
  "areaServed": ["Buninyong", "Ballarat", "Meredith"],
  "sameAs": [
    "https://www.facebook.com/share/1EsfTmXM4o/?mibextid=wwXIfr",
    "https://www.instagram.com/reddoor_pizza/"
  ]
}
```

Implementation notes:

- The code uses `@type: Restaurant`, not the broader `LocalBusiness` type.
- `telephone` is generated from `PHONE_NUMBER_TEL.replace("tel:", "")`.
- The entity is not given an explicit `servesMenu` relationship; it uses the `menu` URL property.
- `image` points to `logo.png`, while social metadata generally points to `Banner.jpg`.

### 2.2 BreadcrumbList

Source: [app/components/BreadcrumbSchema.tsx](app/components/BreadcrumbSchema.tsx). The component turns relative URLs into absolute URLs using the fixed site host.

Template emitted for an item list:

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "<item name>",
      "item": "https://www.reddoorpizza.com.au<item relative URL>"
    }
  ]
}
```

Actual item sets:

- Root layout, on every route: `[Home -> /]`.
- Location pages: `[Home -> /, Locations -> /locations/buninyong, {city name} -> /locations/{normalizedCity}]`. The middle breadcrumb is hardcoded to `/locations/buninyong` even on Ballarat and Meredith pages.
- Guide pages: `[Home -> /, Guides -> /guides/family-friendly-pizza-ballarat, {guide title} -> /guides/{normalizedSlug}]`. The middle breadcrumb is hardcoded to the family-friendly guide URL on every guide page.

Therefore location and guide pages receive both the root one-item BreadcrumbList and their page-specific BreadcrumbList.

### 2.3 Menu and MenuItem schema on `/menu`

Source: [app/menu/page.tsx](app/menu/page.tsx).

The raw generated object has this structure:

```json
{
  "@context": "https://schema.org",
  "@type": "Menu",
  "name": "Red Door Pizza Menu",
  "url": "https://www.reddoorpizza.com.au/menu",
  "hasMenuItem": [
    {
      "@type": "MenuItem",
      "name": "<item.name>",
      "offers": {
        "@type": "Offer",
        "price": "<first numeric run from item.price>",
        "priceCurrency": "AUD"
      },
      "suitableForDiet": "https://schema.org/VegetarianDiet or https://schema.org/GlutenFreeDiet or an array of both",
      "description": "<item.description, only when present>"
    }
  ]
}
```

The implementation is specifically:

- `extractPrice(priceStr)` returns the first match of `/[\d.]+/`, or `"0"` if none is found. Thus `$23` becomes `23`, `From $6.30` becomes `6.30`, and `$3.50 / $5` becomes `3.50`.
- `isVegetarian: true` adds `https://schema.org/VegetarianDiet`.
- `isGlutenFree: true` adds `https://schema.org/GlutenFreeDiet`.
- One diet is a string; two diets are an array.
- Descriptions are copied verbatim only when the source item has a description.
- `MenuItem` objects do not include category, identifier, image, or `Offer.url` properties.

Full generated `hasMenuItem` inventory (the values below are the actual names, extracted prices, diets, and descriptions):

```json
{
  "@context": "https://schema.org",
  "@type": "Menu",
  "name": "Red Door Pizza Menu",
  "url": "https://www.reddoorpizza.com.au/menu",
  "hasMenuItem": [
    {"@type":"MenuItem","name":"Margherita Pizza","offers":{"@type":"Offer","price":"23","priceCurrency":"AUD"},"suitableForDiet":"https://schema.org/VegetarianDiet","description":"The classic margherita pizza Ballarat — tomato sauce, mozzarella, & fresh basil"},
    {"@type":"MenuItem","name":"Potato Pizza","offers":{"@type":"Offer","price":"24","priceCurrency":"AUD"},"suitableForDiet":"https://schema.org/VegetarianDiet","description":"Tomato sauce, potatoes, rosemary, parmesan & rocket"},
    {"@type":"MenuItem","name":"Mushroom Pizza","offers":{"@type":"Offer","price":"26","priceCurrency":"AUD"},"suitableForDiet":"https://schema.org/VegetarianDiet","description":"Mushroom pizza Ballarat — olive oil, mozzarella, mushrooms, pine nuts, Meredith goat cheese, and rocket"},
    {"@type":"MenuItem","name":"Pumpkin Pizza","offers":{"@type":"Offer","price":"26","priceCurrency":"AUD"},"suitableForDiet":"https://schema.org/VegetarianDiet","description":"Onion jam, spinach, parmesan, roasted marinated pumpkin, Meredith goat cheese & pine nuts"},
    {"@type":"MenuItem","name":"Pumpkin & Beet Pizza","offers":{"@type":"Offer","price":"26","priceCurrency":"AUD"},"suitableForDiet":"https://schema.org/VegetarianDiet","description":"Onion jam, spinach, parmesan, baby beetroot, roasted marinated pumpkin, Meredith goat cheese & rocket"},
    {"@type":"MenuItem","name":"Smoked Ham Pizza","offers":{"@type":"Offer","price":"26","priceCurrency":"AUD"},"description":"Tomato sauce, mozzarella, smoked ham, tomato relish"},
    {"@type":"MenuItem","name":"Ham & Pineapple Pizza","offers":{"@type":"Offer","price":"26","priceCurrency":"AUD"},"description":"Tomato sauce, mozzarella, smoked ham, pineapple"},
    {"@type":"MenuItem","name":"BBQ Chicken Pizza","offers":{"@type":"Offer","price":"26","priceCurrency":"AUD"},"description":"BBQ sauce, mozzarella, seasoned chicken, red onion, fresh capsicum & spring onion"},
    {"@type":"MenuItem","name":"Capricciosa Pizza","offers":{"@type":"Offer","price":"28","priceCurrency":"AUD"},"description":"Capricciosa pizza Ballarat — tomato sauce, mozzarella, shaved ham, mushrooms, olives, salt, pepper, oregano, olive oil"},
    {"@type":"MenuItem","name":"Shredded Pork Pizza","offers":{"@type":"Offer","price":"29","priceCurrency":"AUD"},"description":"BBQ sauce, mozzarella, slow-cooked shredded pork & red onion"},
    {"@type":"MenuItem","name":"Hot Salami Pizza","offers":{"@type":"Offer","price":"29","priceCurrency":"AUD"},"description":"Tomato sauce, mozzarella, hot salami, olives, chilli, rocket"},
    {"@type":"MenuItem","name":"Mild Salami Pizza","offers":{"@type":"Offer","price":"29","priceCurrency":"AUD"},"description":"Tomato sauce, mozzarella, mild salami, olives, roasted red capsicum, rocket"},
    {"@type":"MenuItem","name":"Beef & Pumpkin","offers":{"@type":"Offer","price":"30","priceCurrency":"AUD"},"description":"Onion jam, spinach, parmesan, slow-cooked beef & roasted pumpkin"},
    {"@type":"MenuItem","name":"Beef & Mushroom Pizza","offers":{"@type":"Offer","price":"30","priceCurrency":"AUD"},"description":"Onion jam, parmesan, slow-cooked beef, mushrooms, apple, rocket & Meredith goat cheese"},
    {"@type":"MenuItem","name":"Satay Chicken Pizza","offers":{"@type":"Offer","price":"30","priceCurrency":"AUD"},"description":"Onion jam, spinach, parmesan, seasoned chicken, house-made satay sauce, fresh capsicum, & spring onions"},
    {"@type":"MenuItem","name":"Inferno Pizza","offers":{"@type":"Offer","price":"30","priceCurrency":"AUD"},"description":"House-made spicy tomato sauce, hot salami, hot chorizo, red peppers, mozzarella, extra virgin olive oil, chilli flakes"},
    {"@type":"MenuItem","name":"Pollo Primavera Pizza","offers":{"@type":"Offer","price":"31","priceCurrency":"AUD"},"description":"Tomato sauce, mozzarella, spinach, chicken, chorizo, red onion, cherry tomatoes, basil"},
    {"@type":"MenuItem","name":"The Door Pizza","offers":{"@type":"Offer","price":"31","priceCurrency":"AUD"},"description":"Tomato sauce, mozzarella, ham, hot salami, mushrooms, olives, pineapple, capsicum, onions"},
    {"@type":"MenuItem","name":"Lamb Pizza","offers":{"@type":"Offer","price":"31","priceCurrency":"AUD"},"description":"Lamb pizza Ballarat — onion jam, mozzarella, slow-cooked shredded lamb, bok choy, tomato relish, rosemary and salt flakes"},
    {"@type":"MenuItem","name":"Lamb & Beet Pizza","offers":{"@type":"Offer","price":"31","priceCurrency":"AUD"},"description":"Onion jam, mozzarella, slow-cooked shredded lamb, baby beetroot, Meredith goat cheese"},
    {"@type":"MenuItem","name":"Meat Lovers Pizza","offers":{"@type":"Offer","price":"33","priceCurrency":"AUD"},"description":"Meat lovers pizza Ballarat — tomato sauce, mozzarella, mild salami, ham, Italian sausage, slow cooked shredded pork"},
    {"@type":"MenuItem","name":"Garlic Prawn Pizza","offers":{"@type":"Offer","price":"33","priceCurrency":"AUD"},"description":"Prawn pizza Ballarat — onion jam, garlic, spinach, mozzarella, parmesan, prawns, fresh dill & lemon"},
    {"@type":"MenuItem","name":"Sweet Chilli Prawn Pizza","offers":{"@type":"Offer","price":"33","priceCurrency":"AUD"},"description":"Sweet chilli sauce, mozzarella, prawns, fresh capsicum, spring onions, sour cream, parmesan & coriander"},
    {"@type":"MenuItem","name":"Standard Dough Balls (take home)","offers":{"@type":"Offer","price":"4.95","priceCurrency":"AUD"},"suitableForDiet":["https://schema.org/VegetarianDiet","https://schema.org/GlutenFreeDiet"],"description":"Fresh take-home pizza dough Ballarat — pre-made dough balls ready for your home oven"},
    {"@type":"MenuItem","name":"Wood Fired Garlic Bread","offers":{"@type":"Offer","price":"10","priceCurrency":"AUD"},"description":"The best wood-fired garlic bread Ballarat locals love — freshly baked in our wood-fire oven"},
    {"@type":"MenuItem","name":"Marinated Warm Olives","offers":{"@type":"Offer","price":"12","priceCurrency":"AUD"}},
    {"@type":"MenuItem","name":"French Fries","offers":{"@type":"Offer","price":"12","priceCurrency":"AUD"},"description":"with tomato sauce — add cheese +$3"},
    {"@type":"MenuItem","name":"Wood Fired Cheesy Garlic Bread","offers":{"@type":"Offer","price":"13","priceCurrency":"AUD"}},
    {"@type":"MenuItem","name":"Sweet Potato Fries","offers":{"@type":"Offer","price":"15","priceCurrency":"AUD"},"description":"with aioli"},
    {"@type":"MenuItem","name":"Garlic Starter Pizza","offers":{"@type":"Offer","price":"17","priceCurrency":"AUD"},"description":"With oregano & parmesan"},
    {"@type":"MenuItem","name":"Sweet Chili Starter Pizza","offers":{"@type":"Offer","price":"17","priceCurrency":"AUD"},"description":"Topped with sour cream"},
    {"@type":"MenuItem","name":"Loaded Fries","offers":{"@type":"Offer","price":"18","priceCurrency":"AUD"},"description":"Loaded fries Ballarat — fries, cheese, sour cream, sweet chilli sauce, spring onion"},
    {"@type":"MenuItem","name":"Truffle Oil Starter Pizza","offers":{"@type":"Offer","price":"19","priceCurrency":"AUD"},"description":"With mozzarella, rosemary & oregano"},
    {"@type":"MenuItem","name":"Red Door Salad","offers":{"@type":"Offer","price":"21.50","priceCurrency":"AUD"},"description":"Fresh rocket, baby spinach, cherry tomatoes, kalamata olives, red onion, silvered almonds, shaved parmesan with a balsamic dressing, and marinated Meredith goat cheese."},
    {"@type":"MenuItem","name":"House-made Beef & Pork Lasagna","offers":{"@type":"Offer","price":"28","priceCurrency":"AUD"},"description":"House-made lasagna Ballarat — layered beef & pork with béchamel, baked in our wood-fire oven"},
    {"@type":"MenuItem","name":"Gluten Free Spaghetti Bolognese","offers":{"@type":"Offer","price":"28","priceCurrency":"AUD"},"suitableForDiet":"https://schema.org/GlutenFreeDiet","description":"House-made Beef & Pork Spaghetti Bolognese — served with premium gluten-free pasta."},
    {"@type":"MenuItem","name":"Lamb Ragu","offers":{"@type":"Offer","price":"30","priceCurrency":"AUD"},"description":"10-hour slow-cooked lamb ragu sourced locally from Buninyong Butcher — with tomato, red wine, rosemary & fresh pappardelle"},
    {"@type":"MenuItem","name":"Chicken Nuggets & Chips","offers":{"@type":"Offer","price":"13","priceCurrency":"AUD"}},
    {"@type":"MenuItem","name":"Margherita (approx. 10\")","offers":{"@type":"Offer","price":"17","priceCurrency":"AUD"},"description":"Kids pizza Ballarat — tomato sauce, mozzarella"},
    {"@type":"MenuItem","name":"Ham (approx. 10\")","offers":{"@type":"Offer","price":"18","priceCurrency":"AUD"},"description":"Tomato sauce, mozzarella & smoked ham"},
    {"@type":"MenuItem","name":"Ham & Pineapple (approx. 10\")","offers":{"@type":"Offer","price":"19","priceCurrency":"AUD"},"description":"Tomato sauce, mozzarella, smoked ham & pineapple"},
    {"@type":"MenuItem","name":"Il Piccolo Gelato (Locally Made)","offers":{"@type":"Offer","price":"6.30","priceCurrency":"AUD"},"description":"Gelato Buninyong — 1 Scoop: $6.30 | 2 Scoops: $8 | 3 Scoops: $9"},
    {"@type":"MenuItem","name":"Dixie Cup Vanilla Ice Cream","offers":{"@type":"Offer","price":"3.50","priceCurrency":"AUD"}},
    {"@type":"MenuItem","name":"Biscoff Pizza","offers":{"@type":"Offer","price":"17","priceCurrency":"AUD"},"description":"Biscoff, Nutella, Biscoff biscuits"},
    {"@type":"MenuItem","name":"Nutella & Strawberry Pizza","offers":{"@type":"Offer","price":"18","priceCurrency":"AUD"},"description":"Strawberries, Nutella, cream, and icing sugar"},
    {"@type":"MenuItem","name":"Tiramisu","offers":{"@type":"Offer","price":"10","priceCurrency":"AUD"},"description":"Tiramisu Ballarat — Red Door house-made tiramisu"},
    {"@type":"MenuItem","name":"Affogato","offers":{"@type":"Offer","price":"16","priceCurrency":"AUD"},"description":"Espresso coffee served over vanilla gelato with a shot of Frangelico or Kahlúa"},
    {"@type":"MenuItem","name":"Juice (Kids Cup / Full)","offers":{"@type":"Offer","price":"3.50","priceCurrency":"AUD"},"description":"Apple, orange, pineapple"},
    {"@type":"MenuItem","name":"Soft Drink (Glass / Jug)","offers":{"@type":"Offer","price":"5","priceCurrency":"AUD"},"description":"Coke, Coke No Sugar, Lemonade, Lemon Squash, Solo, Raspberry Lemonade"},
    {"@type":"MenuItem","name":"Lemon Lime Soda & Bitters","offers":{"@type":"Offer","price":"7.50","priceCurrency":"AUD"}},
    {"@type":"MenuItem","name":"Sparkling Mineral Water (350ml / 750ml)","offers":{"@type":"Offer","price":"5","priceCurrency":"AUD"},"description":"Hepburn natural sparkling water"},
    {"@type":"MenuItem","name":"Naturally Flavoured Sparkling Water","offers":{"@type":"Offer","price":"6","priceCurrency":"AUD"},"description":"Grapefruit, lemon, orange & passionfruit"},
    {"@type":"MenuItem","name":"Hot Coffee","offers":{"@type":"Offer","price":"5","priceCurrency":"AUD"},"description":"Flat white, long black, espresso"},
    {"@type":"MenuItem","name":"Hot Chocolate","offers":{"@type":"Offer","price":"5","priceCurrency":"AUD"}},
    {"@type":"MenuItem","name":"Tea","offers":{"@type":"Offer","price":"4.50","priceCurrency":"AUD"},"description":"English breakfast, earl grey, peppermint"}
  ]
}
```

### 2.4 Location-page FAQPage and highlighted Menu

Source: [app/locations/[city]/page.tsx](app/locations/%5Bcity%5D/page.tsx). For each city, `faqJsonLd` is generated as follows:

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "<faq.question>",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "<faq.answer>"
      }
    }
  ]
}
```

The additional location Menu object is:

```json
{
  "@context": "https://schema.org",
  "@type": "Menu",
  "name": "Red Door Pizza Menu",
  "hasMenuItem": [
    {
      "@type": "MenuItem",
      "name": "Gluten Free Spaghetti Bolognese",
      "description": "House-made Beef & Pork Spaghetti Bolognese served with premium gluten-free pasta.",
      "suitableForDiet": "https://schema.org/GlutenFreeDiet"
    },
    {
      "@type": "MenuItem",
      "name": "Pumpkin Pizza",
      "description": "Onion jam, spinach, parmesan, roasted marinated pumpkin, Meredith goat cheese & pine nuts.",
      "suitableForDiet": "https://schema.org/VegetarianDiet"
    },
    {
      "@type": "MenuItem",
      "name": "Lamb Ragu",
      "description": "Slow-cooked lamb sourced from Buninyong Butcher."
    }
  ]
}
```

There is no city-specific URL on this highlighted Menu object. The location FAQ uses the city record, so all three pages produce distinct FAQ questions and answers.

### 2.5 Guide Article and FAQPage

Source: [app/guides/[slug]/page.tsx](app/guides/%5Bslug%5D/page.tsx).

Article template, with dynamic values shown explicitly:

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "<data.heading>",
  "description": "<data.description>",
  "author": {
    "@type": "Organization",
    "name": "Red Door Pizza"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Red Door Pizza",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.reddoorpizza.com.au/logo.png"
    }
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://www.reddoorpizza.com.au/guides/<normalizedSlug>"
  }
}
```

The guide FAQ object uses the same exact FAQ template as the location pages, with `data.faqs` as `mainEntity`.

### 2.6 Stockists Product and AggregateOffer

Source: [app/stockists/page.tsx](app/stockists/page.tsx).

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Red Door Pizza Vacuum-Sealed Wood-Fired Range",
  "description": "Authentic, vacuum-sealed wood-fired pizza bases. Pre-cooked in our traditional oven in Buninyong.",
  "brand": {
    "@type": "Brand",
    "name": "Red Door Pizza"
  },
  "hasVariant": [
    {"@type":"ProductModel","name":"Red Door Pizza - Garlic Starter"},
    {"@type":"ProductModel","name":"Red Door Pizza - Margherita"},
    {"@type":"ProductModel","name":"Red Door Pizza - Pumpkin"},
    {"@type":"ProductModel","name":"Red Door Pizza - Hot Salami"},
    {"@type":"ProductModel","name":"Red Door Pizza - Meatlovers"},
    {"@type":"ProductModel","name":"Red Door Pizza - Lamb"}
  ],
  "offers": {
    "@type": "AggregateOffer",
    "lowPrice": "10.00",
    "highPrice": "15.00",
    "priceCurrency": "AUD",
    "availability": "https://schema.org/InStock",
    "seller": {
      "@type": "Organization",
      "name": "Red Door Pizza"
    }
  }
}
```

The six visible flavors are Garlic Starter, Margherita, Pumpkin, Hot Salami, Meatlovers, and Lamb. The visible stockist cards are Buninyong FoodWorks, Beaufort IGA, Creswick IGA, and Elaine Farmgate, but these are not represented as `Place`, `Offer`, or `ItemList` schema.

## 3. Complete FAQ Repository

### 3.1 Homepage FAQ component

Source: [app/components/FAQSection.tsx](app/components/FAQSection.tsx). These nine pairs are rendered interactively. No `FAQPage` JSON-LD is generated for the homepage.

| # | Question | Answer |
|---:|---|---|
| 1 | What makes Red Door Pizza different? | Our pizzas are cooked in a traditional wood-fire oven at 400°C using long-fermentation artisan dough, imported Italian mozzarella, and San Marzano tomato base. We source slow-cooked meats from the Buninyong Butcher and fresh produce from Peaches Fruit Market. |
| 2 | Do you have outdoor seating or a beer garden? | Yes. Our outdoor courtyard has festoon lighting, rustic wooden benches, and garden planters. It's open for weekend dining and group events. |
| 3 | Is Red Door Pizza family-friendly? | We have a dedicated kids corner with a play kitchen, books, and colouring pages. Our Kids & Teens menu has 10-inch pizzas and chicken nuggets. |
| 4 | What are your opening hours? | Dynamically formatted as `We are open {OPENING_HOURS.map(...)}. Our courtyard and indoor seating are available for both dine-in and takeaway.` Current values resolve to `We are open Monday–Thursday 5pm–9pm, Friday–Sunday 12pm–9pm. Our courtyard and indoor seating are available for both dine-in and takeaway.` |
| 5 | Do you offer lunch specials? | Yes. Our $23 All Pizzas Lunch Special runs Friday, Saturday, and Sunday from 12pm to 3pm. |
| 6 | How do I order online? | Click any 'Order Online' button on our website to order through WowApps for pickup. |
| 7 | Do you have vegetarian or dietary options? | We have vegetarian pizzas (Pumpkin & Beet, Margherita, Mushroom, Potato), gluten-free bases, and gluten-free pasta. |
| 8 | Can we host private events or group functions? | Yes. Our venue holds up to 100 guests across indoor and outdoor spaces. We host work break-ups, Christmas parties, and private events. Enquire via our contact page. |
| 9 | Where are you located? | Dynamically formatted as `{ADDRESS.display}. We are 11km (12 minutes) from the Ballarat CBD.` Current value: `401 Warrenheip St, Buninyong VIC 3357, Australia. We are 11km (12 minutes) from the Ballarat CBD.` |

### 3.2 Location FAQ repository

Source: [app/config/locations.ts](app/config/locations.ts). Every pair is also transformed into the location page's `FAQPage` schema.

#### Buninyong

| # | Question | Answer |
|---:|---|---|
| 1 | Is Red Door Pizza in Buninyong family-friendly? | Yes. We have a dedicated kids corner with a play kitchen and books, plus a Kids & Teens menu with 10-inch pizzas and chicken nuggets. |
| 2 | Do you offer gluten-free pizza in Buninyong? | We do. Our gluten-free pizza bases are popular with customers, and we also serve gluten-free spaghetti bolognese. |
| 3 | Can I book a function at Red Door Pizza Buninyong? | Yes. Our venue holds up to 100 guests across indoor and outdoor areas - suitable for Christmas parties, birthdays, and work events. Enquire via our contact page. |

#### Ballarat

| # | Question | Answer |
|---:|---|---|
| 1 | How far is Red Door Pizza from Ballarat? | We are 12 minutes by car (11km) from the Ballarat CBD, located in historic Buninyong. |
| 2 | Is Red Door Pizza family-friendly? | We have a dedicated kids corner with a play kitchen and books, plus a Kids & Teens menu with 10-inch pizzas and chicken nuggets. |
| 3 | Where can I buy Red Door Pizza bases in Ballarat? | Our vacuum-sealed, wood-fired pizza bases are stocked at local IGAs across the Ballarat region, including Beaufort, Creswick, and Elaine Farmgate. |

#### Meredith

| # | Question | Answer |
|---:|---|---|
| 1 | Where is the best pizza near Meredith? | Red Door Pizza in Buninyong serves wood-fired pizza just a short drive north of Meredith along the Midland Highway. |
| 2 | Can I order takeaway pizza near Meredith? | Yes. Pre-order via Wowapps for a timed pickup from our Buninyong kitchen. |
| 3 | Do you cater for dietary requirements? | We have vegetarian options and gluten-free pizza bases. The gluten-free Spaghetti Bolognese is also available. |

### 3.3 Guide FAQ repository

Source: [app/config/guides.ts](app/config/guides.ts). Every pair is rendered on the guide page and emitted into guide `FAQPage` JSON-LD.

#### Family-Friendly Pizza Near Ballarat

| # | Question | Answer |
|---:|---|---|
| 1 | Do you have a kids menu? | Yes. 10-inch Margherita ($17), Ham ($18), Ham & Pineapple ($19), and Chicken Nuggets & Chips ($13). A kids juice and ice cream combo is $5. |
| 2 | Is there space for prams and large families? | Our outdoor courtyard and indoor lounge have space for prams and large groups. |
| 3 | Do you have high chairs? | Yes. Mention you need one when booking. |

#### Group & Christmas Functions Near Ballarat

| # | Question | Answer |
|---:|---|---|
| 1 | What is your maximum capacity for private functions? | Up to 100 guests across our indoor lounge and outdoor beer garden. |
| 2 | Can you cater to dietary requirements for large groups? | We have gluten-free bases, vegetarian options, and can accommodate other dietary needs. Discuss your requirements when enquiring. |
| 3 | Do we get exclusive use of the venue? | Available depending on date, time, and group size. Contact us to discuss. |

#### Gluten-Free Pizza Near Ballarat

| # | Question | Answer |
|---:|---|---|
| 1 | Are your gluten-free bases cooked in the same oven? | Yes. Our kitchen handles standard flour daily, so we advise guests with severe coeliac disease to make an informed choice. |
| 2 | What other gluten-free options do you have? | GF pizza bases, GF Spaghetti Bolognese, and naturally gluten-free sides and salads. |
| 3 | Is there an extra charge for gluten-free bases? | Yes, a small surcharge applies to GF pizza bases and GF pasta. |

**FAQ totals:** 9 homepage pairs, 9 location pairs, and 9 guide pairs, for 27 distinct source pairs. The location and guide pairs are schema-backed; the homepage pairs are not.

## 4. Menu Keywords, Categories, Items, and Deep Links

Source: [app/menu/page.tsx](app/menu/page.tsx).

### Category-level injected copy and keywords

| Category ID | Visible category | Injected category intro / keyword phrase |
|---|---|---|
| `pizzas` | Wood-Fired Pizzas | `wood-fired pizza Ballarat`; `margherita pizza Ballarat`; `lamb pizza`; `prawn pizza`; `vegetarian pizza Buninyong` |
| `take-home` | Take-Home Pizza Dough | `take-home pizza dough Ballarat` |
| `starters` | Starters & Sides | `wood-fired garlic bread Ballarat`; `loaded fries Ballarat` |
| `pasta` | Pasta | `wood-fired pasta Ballarat`; `10-hour slow-cooked lamb ragu`; `Buninyong Butcher`; `gluten-free spaghetti bolognese` |
| `kids` | Kids/Teen/Seniors | `Kids pizza Ballarat` |
| `dessert` | Dessert | `Gelato Buninyong`; `il piccolo gelato`; `tiramisu Ballarat` |
| `drinks` | Drinks | No local long-tail phrase; copy names soft drinks, coffee, tea, and Hepburn natural sparkling water |

### All menu categories and items

| Category | Items |
|---|---|
| Wood-Fired Pizzas | Margherita Pizza; Potato Pizza; Mushroom Pizza; Pumpkin Pizza; Pumpkin & Beet Pizza; Smoked Ham Pizza; Ham & Pineapple Pizza; BBQ Chicken Pizza; Capricciosa Pizza; Shredded Pork Pizza; Hot Salami Pizza; Mild Salami Pizza; Beef & Pumpkin; Beef & Mushroom Pizza; Satay Chicken Pizza; Inferno Pizza; Pollo Primavera Pizza; The Door Pizza; Lamb Pizza; Lamb & Beet Pizza; Meat Lovers Pizza; Garlic Prawn Pizza; Sweet Chilli Prawn Pizza |
| Take-Home Pizza Dough | Standard Dough Balls (take home) |
| Starters & Sides | Wood Fired Garlic Bread; Marinated Warm Olives; French Fries; Wood Fired Cheesy Garlic Bread; Sweet Potato Fries; Garlic Starter Pizza; Sweet Chili Starter Pizza; Loaded Fries; Truffle Oil Starter Pizza; Red Door Salad |
| Pasta | House-made Beef & Pork Lasagna; Gluten Free Spaghetti Bolognese; Lamb Ragu |
| Kids/Teen/Seniors | Chicken Nuggets & Chips; Margherita (approx. 10"); Ham (approx. 10"); Ham & Pineapple (approx. 10") |
| Dessert | Il Piccolo Gelato (Locally Made); Dixie Cup Vanilla Ice Cream; Biscoff Pizza; Nutella & Strawberry Pizza; Tiramisu; Affogato |
| Drinks | Juice (Kids Cup / Full); Soft Drink (Glass / Jug); Lemon Lime Soda & Bitters; Sparkling Mineral Water (350ml / 750ml); Naturally Flavoured Sparkling Water; Hot Coffee; Hot Chocolate; Tea |

### Long-tail phrases injected into item descriptions

The exact local/service phrases found in individual menu item descriptions are:

- `The classic margherita pizza Ballarat`
- `Mushroom pizza Ballarat`
- `Capricciosa pizza Ballarat`
- `Lamb pizza Ballarat`
- `Meat lovers pizza Ballarat`
- `Prawn pizza Ballarat`
- `Fresh take-home pizza dough Ballarat`
- `The best wood-fired garlic bread Ballarat locals love`
- `Loaded fries Ballarat`
- `House-made lasagna Ballarat`
- `Kids pizza Ballarat`
- `Gelato Buninyong`
- `Tiramisu Ballarat`

Other location/entity injections include `Meredith goat cheese`, `Meredith goat cheese`, `Buninyong Butcher`, `Hepburn natural sparkling water`, and `wood-fire oven`.

### Generated item IDs

The page defines `slugify(name)`, lowercases the item name, replaces each run of non-ASCII-alphanumeric characters with `-`, and trims leading/trailing hyphens. The generated IDs are:

| Category | Item ID |
|---|---|
| Wood-Fired Pizzas | `margherita-pizza`; `potato-pizza`; `mushroom-pizza`; `pumpkin-pizza`; `pumpkin-beet-pizza`; `smoked-ham-pizza`; `ham-pineapple-pizza`; `bbq-chicken-pizza`; `capricciosa-pizza`; `shredded-pork-pizza`; `hot-salami-pizza`; `mild-salami-pizza`; `beef-pumpkin`; `beef-mushroom-pizza`; `satay-chicken-pizza`; `inferno-pizza`; `pollo-primavera-pizza`; `the-door-pizza`; `lamb-pizza`; `lamb-beet-pizza`; `meat-lovers-pizza`; `garlic-prawn-pizza`; `sweet-chilli-prawn-pizza` |
| Take-Home Pizza Dough | `standard-dough-balls-take-home` |
| Starters & Sides | `wood-fired-garlic-bread`; `marinated-warm-olives`; `french-fries`; `wood-fired-cheesy-garlic-bread`; `sweet-potato-fries`; `garlic-starter-pizza`; `sweet-chili-starter-pizza`; `loaded-fries`; `truffle-oil-starter-pizza`; `red-door-salad` |
| Pasta | `house-made-beef-pork-lasagna`; `gluten-free-spaghetti-bolognese`; `lamb-ragu` |
| Kids/Teen/Seniors | `chicken-nuggets-chips`; `margherita-approx-10`; `ham-approx-10`; `ham-pineapple-approx-10` |
| Dessert | `il-piccolo-gelato-locally-made`; `dixie-cup-vanilla-ice-cream`; `biscoff-pizza`; `nutella-strawberry-pizza`; `tiramisu`; `affogato` |
| Drinks | `juice-kids-cup-full`; `soft-drink-glass-jug`; `lemon-lime-soda-bitters`; `sparkling-mineral-water-350ml-750ml`; `naturally-flavoured-sparkling-water`; `hot-coffee`; `hot-chocolate`; `tea` |

No generated ID includes a city suffix. The actual implementation is `id={slugify(item.name)}` rather than `id="item-name-city"`.

## 5. Internal Link and Anchor Architecture

### Global header navigation

Source: [app/components/Header.tsx](app/components/Header.tsx).

| Label | Destination | Type/intent |
|---|---|---|
| Home | `/` | Primary brand/home link |
| About | `/#about` | Homepage section anchor (`USPSection`) |
| Menu | `/menu` | Commercial menu destination |
| Guides | `/guides/family-friendly-pizza-ballarat` | Guide hub substitute; points directly to one guide |
| Contact | `/contact` | Booking/contact destination |
| Book Table | `/contact` | Header CTA; tracked as booking click |
| Order Online | `https://orders.wowapps.com/order/reddoorpizzeria` | External ordering CTA; opens a new tab |
| Logo | `/` | Brand link |

On mobile, the header additionally exposes a phone link to `tel:0353418235`; the menu button reveals the same navigation and action links.

### Global footer navigation

Source: [app/components/Footer.tsx](app/components/Footer.tsx).

| Label | Destination |
|---|---|
| Home | `/` |
| Menu | `/menu` |
| Stockists | `/stockists` |
| Functions | `/contact` |
| Family Dining | `/guides/family-friendly-pizza-ballarat` |
| Gluten-Free | `/guides/gluten-free-pizza-ballarat` |
| Contact | `/contact` |
| Order Online | External WowApps ordering URL |
| Buninyong | `/locations/buninyong` |
| Ballarat | `/locations/ballarat` |
| Meredith | `/locations/meredith` |
| Address/map | External Google Maps URL |
| Phone | `tel:0353418235` |
| Privacy Policy | `/privacy` |
| Terms & Conditions | `/terms` |
| Facebook | External Facebook URL |
| Instagram | External Instagram URL |

### Homepage contextual linking

Source: [app/page.tsx](app/page.tsx) and its imported components.

- Hero: `Book a Table` -> `/contact`; `Order Take Away` -> WowApps.
- USP section: `id="about"`, linked from the header's `About` anchor.
- Featured menu section: each featured item has an external WowApps order CTA; `View Full Menu & Dietary Options` -> `/menu`.
- Stockists banner: `View All Stockists & Flavors` -> `/stockists`.
- Location hub cards: `Pizza in Buninyong` -> `/locations/buninyong`; `12 Minutes from Ballarat` -> `/locations/ballarat`; `Takeaway Near Meredith` -> `/locations/meredith`.
- Guide cards: family-friendly -> `/guides/family-friendly-pizza-ballarat`; gluten-free -> `/guides/gluten-free-pizza-ballarat`; groups/functions -> `/guides/work-christmas-party-venues-buninyong`.
- Outdoor dining and contact sections: `Book a Table` -> `/contact`; contact section contains map, phone, and external order links.
- Homepage also includes the global Footer, mobile sticky Call/Order/Directions nav, and desktop floating Order Online CTA.

### Location-page contextual linking

Source: [app/locations/[city]/page.tsx](app/locations/%5Bcity%5D/page.tsx).

Every location page includes:

- WowApps `Order Online via Wowapps` CTA.
- `View Our Full Menu` -> `/menu`.
- A three-item location switcher linking to `/locations/buninyong`, `/locations/ballarat`, and `/locations/meredith`.
- `Find a Stockist` -> `/stockists`.
- Related guides based on the city:
  - Buninyong -> `/guides/work-christmas-party-venues-buninyong`.
  - Ballarat -> `/guides/family-friendly-pizza-ballarat` and `/guides/gluten-free-pizza-ballarat`.
  - Meredith -> no related guide links.
- Global Header/Footer links and phone/map/contact pathways.

### Guide-page contextual linking

Source: [app/guides/[slug]/page.tsx](app/guides/%5Bslug%5D/page.tsx).

- Family guide CTA -> `/menu`; related location -> `/locations/ballarat`; related guide -> gluten-free guide and work/Christmas functions guide.
- Work/Christmas functions guide CTA -> `/contact`; related location -> `/locations/buninyong`; related guide -> family guide.
- Gluten-free guide CTA -> external WowApps ordering; related location -> `/locations/ballarat`; related guide -> family guide.
- All guides include a related-guides block when configured, plus global Header/Footer links.

### Menu-page contextual linking

Source: [app/menu/page.tsx](app/menu/page.tsx).

- Sticky category navigation uses same-page fragments: `#pizzas`, `#take-home`, `#starters`, `#pasta`, `#kids`, `#dessert`, and `#drinks`.
- Every item has an external WowApps order CTA via `OrderButton`.
- Header/Footer connect `/menu` to contact, stockists, locations, guides, legal pages, and ordering.
- The page has no direct contextual link to a particular location route in its own main content, but the shared footer provides all three location links.

### Stockists-page contextual linking

Source: [app/stockists/page.tsx](app/stockists/page.tsx).

- `Become a Stockist` -> `/contact`.
- `View Our Full Menu` -> `/menu`.
- `Visit Us in Buninyong` -> `/locations/buninyong`.
- `Contact & Bookings` -> `/contact`.
- Global Footer connects to all locations and guides.

### Contact and legal-page linking

- `/contact` is primarily a conversion endpoint with phone, Google Maps, social links, enquiry form, and embedded map; Header/Footer provide navigation back into menu, stockists, locations, and guides.
- `/privacy` links to `/contact` from its final contact section and inherits Header/Footer navigation.
- `/terms` links to `/#contact` from its final contact section and inherits Header/Footer navigation.

## Entity Architecture and Static-Inspection Observations

1. **Primary entity:** one site-wide `Restaurant` entity for Red Door Pizza, with address, phone, coordinates, opening hours, cuisine, menu URL, served areas, and social profiles.
2. **Location architecture:** three programmatic landing pages share the same Restaurant entity rather than emitting separate `LocalBusiness` nodes. Their differentiation is carried by route metadata, city-specific copy, city FAQs, related links, and `schemaLocality` data (the latter is stored but not used in the shown schema object).
3. **Menu architecture:** `/menu` is the canonical full menu surface and emits 55 `MenuItem` entries generated from a typed in-file data structure. Location pages emit only three highlighted items.
4. **Retail product architecture:** `/stockists` establishes a product family with six `ProductModel` variants and one aggregate price range. Individual stockists are visible UI entities but have no structured-data representation.
5. **Editorial architecture:** three guide routes are data-driven articles with Organization author/publisher, related city links, related guide links, and FAQ schema.
6. **FAQ architecture:** FAQs are centralized by page family in `locations.ts`, `guides.ts`, and `FAQSection.tsx`; only the first two repositories are connected to JSON-LD.
7. **Navigation architecture:** the strongest connective paths are Homepage -> locations/menu/stockists/guides, location -> menu/stockists/guides, guide -> related location/guide/CTA, and stockists -> menu/Buninyong/contact.
8. **Schema implementation risks visible from source:** duplicate breadcrumbs on location/guide pages; hardcoded breadcrumb parent URLs that do not match the current page family; no `FAQPage` schema on the homepage despite visible FAQs; and no OG image on legal pages.
9. **Data quality detail:** the menu `extractPrice` function intentionally captures only the first numeric value from compound price strings, so structured prices do not fully represent slash-separated variants or all gelato scoop prices.
