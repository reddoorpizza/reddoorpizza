import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import BreadcrumbSchema from "@/app/components/BreadcrumbSchema";
import { guideSlugs, guidesData } from "@/app/config/guides";

export const metadata: Metadata = {
  title: "Local Guides & Dining Information | Red Door Pizza",
  description:
    "Explore our guides on family-friendly dining, group functions, gluten-free pizza options, vegetarian menus, and take-home wood-fired bases in the Ballarat region.",
  alternates: {
    canonical: "/guides",
  },
  openGraph: {
    title: "Local Guides & Dining Information | Red Door Pizza",
    description:
      "Explore our guides on family-friendly dining, group functions, gluten-free pizza options, vegetarian menus, and take-home wood-fired bases in the Ballarat region.",
    url: "https://www.reddoorpizza.com.au/guides",
    siteName: "Red Door Pizza",
    type: "website",
    locale: "en_AU",
    images: [
      {
        url: "/Banner.jpg",
        width: 1200,
        height: 630,
        alt: "Red Door Pizza local dining guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Local Guides & Dining Information | Red Door Pizza",
    description:
      "Explore our guides on family-friendly dining, group functions, gluten-free pizza options, vegetarian menus, and take-home wood-fired bases in the Ballarat region.",
    images: ["/Banner.jpg"],
  },
};

export default function GuidesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Guides", url: "/guides" },
        ]}
      />
      <Header />
      <main className="bg-brand-offwhite min-h-screen pb-20">
        <section className="bg-brand-charcoal text-white py-20 px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="inline-block text-brand-gold text-xs font-semibold uppercase tracking-widest bg-white/5 px-4 py-1.5 rounded-full border border-white/10 mb-6">
              Local Guides
            </span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Red Door Pizza Local Guides
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed">
              Explore our guides on family-friendly dining, group functions,
              gluten-free pizza options, vegetarian menus, and take-home
              wood-fired bases in the Ballarat region.
            </p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guideSlugs.map((guideSlug) => {
              const guide = guidesData[guideSlug];
              return (
                <article
                  key={guideSlug}
                  className="bg-white border border-brand-terracotta/10 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="w-10 h-10 bg-brand-terracotta/10 rounded-full flex items-center justify-center mb-5">
                    <BookOpen className="w-5 h-5 text-brand-terracotta" />
                  </div>
                  <h2 className="font-serif text-xl font-bold text-brand-charcoal">
                    {guide.title}
                  </h2>
                  <p className="text-sm text-[#262626] leading-relaxed mt-3 flex-1">
                    {guide.description}
                  </p>
                  <Link
                    href={`/guides/${guideSlug}`}
                    className="inline-flex items-center gap-2 mt-6 text-sm font-semibold uppercase tracking-wider text-brand-terracotta hover:text-brand-terracotta-dark transition-colors"
                  >
                    Read Guide
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
