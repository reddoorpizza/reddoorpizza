import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Phone,
  Clock,
  ArrowRight,
  UtensilsCrossed,
  ChefHat,
  Users,
  HelpCircle,
} from "lucide-react";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import MenuSection from "@/app/components/MenuSection";
import TestimonialsSection from "@/app/components/TestimonialsSection";
import WowAppsLink from "@/app/components/WowAppsLink";
import BreadcrumbSchema from "@/app/components/BreadcrumbSchema";
import {
  citySlugs,
  locationData,
  type CitySlug,
} from "@/app/config/locations";
import {
  PHONE_NUMBER_DISPLAY,
  PHONE_NUMBER_TEL,
  OPENING_HOURS,
} from "@/app/config/constants";
import { guidesData, type GuideSlug } from "@/app/config/guides";

export function generateStaticParams(): { city: string }[] {
  return citySlugs.map((city) => ({ city }));
}

type Props = {
  params: Promise<{ city: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const normalizedCity = city.toLowerCase() as CitySlug;
  const data = locationData[normalizedCity];

  if (!data) {
    return {
      title: "Pizza Location Not Found | Red Door Pizza",
      description:
        "Explore our locations across Buninyong, Ballarat, and Meredith for authentic wood-fired pizza, homemade pastas, and family-friendly dining.",
    };
  }

  return {
    title: data.title,
    description: data.description,
    alternates: {
      canonical: `/locations/${normalizedCity}`,
    },
    openGraph: {
      title: data.title,
      description: data.description,
      url: `https://www.reddoorpizza.com.au/locations/${normalizedCity}`,
      siteName: "Red Door Pizza",
      type: "website",
      locale: "en_AU",
      images: [
        {
          url: "/Banner.jpg",
          width: 1200,
          height: 630,
          alt: `Red Door Pizza — ${data.heading}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: data.title,
      description: data.description,
      images: ["/Banner.jpg"],
    },
  };
}

export default async function LocationPage({ params }: Props) {
  const { city } = await params;
  const normalizedCity = city.toLowerCase() as CitySlug;
  const data = locationData[normalizedCity];

  if (!data) {
    notFound();
  }

  const locationGuides: Partial<Record<CitySlug, GuideSlug[]>> = {
    buninyong: ["work-christmas-party-venues-buninyong"],
    ballarat: ["family-friendly-pizza-ballarat", "gluten-free-pizza-ballarat"],
  };
  const relatedGuides = locationGuides[normalizedCity] ?? [];

  // --- STRUCTURED DATA BLOCK ---
  // Location pages reference the main Restaurant entity from layout.tsx
  // Only page-specific schemas (FAQ, Menu highlights) are included here

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  // Highlighted menu items relevant to this location page's content
  const menuJsonLd = {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "Red Door Pizza Menu",
    hasMenuItem: [
      {
        "@type": "MenuItem",
        name: "Gluten Free Spaghetti Bolognese",
        description:
          "House-made Beef & Pork Spaghetti Bolognese served with premium gluten-free pasta.",
        suitableForDiet: "https://schema.org/GlutenFreeDiet",
      },
      {
        "@type": "MenuItem",
        name: "Pumpkin Pizza",
        description:
          "Onion jam, spinach, parmesan, roasted marinated pumpkin, Meredith goat cheese & pine nuts.",
        suitableForDiet: "https://schema.org/VegetarianDiet",
      },
      {
        "@type": "MenuItem",
        name: "Lamb Ragu",
        description: "Slow-cooked lamb sourced from Buninyong Butcher.",
      },
    ],
  };

  const locationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": "https://www.reddoorpizza.com.au/#restaurant",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.6",
      reviewCount: "276",
      bestRating: "5",
      worstRating: "1",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Google Business Profile",
      url: "https://maps.google.com/?cid=3536219356395913488",
    },
  };

  return (
    <>
      {/* Page-specific schemas — Restaurant entity is in layout.tsx */}
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Locations", url: "/locations" },
          { name: data.name, url: `/locations/${normalizedCity}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(locationJsonLd) }}
      />
      <Header />
      <main>
        {/* 1. Hero Section */}
        <section className="bg-brand-charcoal text-white py-16 md:py-24 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block text-brand-gold text-xs font-semibold uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full border border-white/10">
              Red Door Pizza · {data.name}
            </span>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mt-5 tracking-tight">
              {data.heading}
            </h1>
            <p className="mt-5 flex items-center justify-center gap-2 text-brand-gold text-sm md:text-base">
              <MapPin className="w-4 h-4 shrink-0" />
              {data.distanceHook}
            </p>
          </div>
        </section>
        {/* 2. Conversion (Frictionless Menu) */}
        <MenuSection />
        {/* 3. Core Location Details */}
        <section className="bg-brand-offwhite py-14 md:py-20 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Copy & Value Props */}
            <div className="lg:col-span-7 space-y-10">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-charcoal mb-4">
                  Experience Authentic Comfort Food Near {data.name}
                </h2>
                <p className="text-[#262626] leading-relaxed text-lg">
                  {data.bodyCopy}
                </p>
              </div>
              {/* Keyword-Targeted Semantic Blocks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-brand-terracotta/10">
                <div className="space-y-3">
                  <div className="w-12 h-12 bg-brand-terracotta/10 rounded-full flex items-center justify-center mb-4">
                    <ChefHat className="w-6 h-6 text-brand-terracotta" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-brand-charcoal">
                    Locally Sourced &amp; Gluten Free Options
                  </h3>
                  <p className="text-[#262626] text-sm leading-relaxed">
                    {data.premiumHook}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="w-12 h-12 bg-brand-terracotta/10 rounded-full flex items-center justify-center mb-4">
                    <Users className="w-6 h-6 text-brand-terracotta" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-brand-charcoal">
                    Family Friendly &amp; Event Bookings
                  </h3>
                  <p className="text-[#262626] text-sm leading-relaxed">
                    {data.familyEventsCopy}
                  </p>
                </div>
              </div>
            </div>
            {/* Right Column: CTA, Contact & Navigation */}
            <div className="lg:col-span-5 space-y-6 sticky top-24">
              <WowAppsLink
                buttonLocation="location_page"
                className="flex items-center justify-center gap-2 w-full bg-brand-terracotta hover:bg-brand-terracotta-dark text-white font-semibold py-4 px-6 rounded-xl transition-colors text-sm uppercase tracking-wider shadow-lg shadow-brand-terracotta/20"
              />
              <Link
                aria-label="View our pizza, pasta, and dessert menu"
                className="flex items-center justify-center gap-2 w-full bg-white hover:bg-gray-50 text-brand-charcoal font-semibold py-4 px-6 rounded-xl border border-brand-terracotta/20 transition-colors text-sm uppercase tracking-wider shadow-sm"
                href="/menu"
              >
                <UtensilsCrossed className="w-5 h-5" />
                View Our Full Menu
              </Link>
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-brand-terracotta/10 space-y-6">
                <h3 className="font-serif text-xl font-bold text-brand-charcoal border-b border-gray-100 pb-4">
                  Visit Red Door Pizza
                </h3>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 shrink-0 mt-0.5 text-brand-terracotta" />
                    <address className="not-italic text-sm text-[#262626] leading-relaxed">
                      401 Warrenheip St<br />
                      Buninyong VIC 3357, Australia
                    </address>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="w-5 h-5 shrink-0 text-brand-terracotta" />
                    <a
                      href={PHONE_NUMBER_TEL}
                      className="text-sm font-medium text-brand-terracotta hover:underline"
                    >
                      {PHONE_NUMBER_DISPLAY}
                    </a>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="w-5 h-5 shrink-0 mt-0.5 text-brand-terracotta" />
                    <div className="text-sm text-[#262626] space-y-1">
                      {OPENING_HOURS.map((entry) => (
                        <div key={entry.days} className="flex flex-col">
                          <span className="font-semibold text-brand-charcoal">
                            {entry.days}:
                          </span>
                          <span>{entry.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              {/* Interlinking for SEO flow */}
              <div className="bg-brand-charcoal rounded-2xl p-6 text-white shadow-sm">
                <h3 className="font-serif font-bold text-white mb-4">
                  Explore nearby locations
                </h3>
                <ul className="space-y-2">
                  {citySlugs.map((slug) => (
                    <li key={slug}>
                      <Link
                        href={`/locations/${slug}`}
                        className={`flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                          slug === normalizedCity
                            ? "bg-brand-terracotta text-white"
                            : "text-gray-300 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {locationData[slug].name}
                        {slug === normalizedCity ? (
                          <span className="text-[10px] uppercase tracking-wider font-bold opacity-80">
                            You&apos;re here
                          </span>
                        ) : (
                          <ArrowRight className="w-4 h-4 opacity-70" />
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/stockists"
                className="flex items-center justify-between bg-white rounded-2xl p-5 shadow-sm border border-brand-terracotta/10 hover:shadow-md transition-shadow group"
              >
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider font-semibold">Take Red Door Home</p>
                  <p className="font-serif font-bold text-brand-charcoal group-hover:text-brand-terracotta transition-colors text-sm mt-1">Find a Stockist</p>
                </div>
                <ArrowRight className="w-4 h-4 text-brand-muted group-hover:text-brand-terracotta" />
              </Link>
            </div>
          </div>
        </section>
        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <section className="bg-brand-offwhite py-10 px-6 border-t border-brand-terracotta/10">
            <div className="max-w-6xl mx-auto">
              <h2 className="font-serif text-xl font-bold text-brand-charcoal mb-4">
                Learn More
              </h2>
              <div className="flex flex-wrap gap-3">
                {relatedGuides.map((guideSlug) => (
                  <Link
                    key={guideSlug}
                    href={`/guides/${guideSlug}`}
                    className="inline-flex items-center gap-2 bg-white text-brand-charcoal text-sm font-semibold px-4 py-2.5 rounded-full border border-brand-terracotta/20 hover:bg-brand-terracotta hover:text-white transition-colors"
                  >
                    {guidesData[guideSlug].title}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
        {/* 3. Social Proof (Trust/EEAT) */}
        <TestimonialsSection />
        {/* 4. SEO FAQs (Semantic Content) */}
        <section className="bg-white py-16 md:py-24 px-6 border-t border-gray-100">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <HelpCircle className="w-8 h-8 text-brand-terracotta mx-auto mb-4" />
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-charcoal">
                Frequently Asked Questions
              </h2>
              <p className="text-brand-muted mt-2 text-sm">
                Everything you need to know about dining at Red Door Pizza near{" "}
                {data.name}.
              </p>
            </div>

            <dl className="space-y-6">
              {data.faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-6 rounded-xl border border-gray-100"
                >
                  <dt className="font-serif font-bold text-brand-charcoal text-lg mb-2">
                    {faq.question}
                  </dt>
                  <dd className="text-[#262626] text-sm leading-relaxed">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
