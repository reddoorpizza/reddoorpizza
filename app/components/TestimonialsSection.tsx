export const testimonials = [
  {
    name: "Rhiannon",
    badge: "Local Resident",
    url: "https://www.google.com/maps/contrib/115102488511871542521/reviews?hl=en-GB",
    text: "A lovely Pizza restaurant.love the atmosphere and Country style. I door and outdoor eating. Wood fire Pizza.......oh my gosh.....in the Winter a wood fire...so cosy and warm.\nStaff very friendly and accommodating. Great to relax on your own as a couple, date or family.\nCheck out the lunch time special.\nCan\u2019t wait to come back.",
  },
  {
    name: "Purple Rainbow",
    badge: "Family Dinner",
    url: "https://www.google.com/maps/contrib/103933397812927027234/reviews?hl=en-GB",
    text: "Feel like pizza, a short drive from Ballarat to Buninyong is Red Door PIZZA. Friendly staff and a menu with good variety of food.\nWe chose the beef and mushroom along with the Inferno pizza. Both the pizzas where delicious.\nThey had music playing in the background and the indoor fireplace going, nice setting for a lazy Sunday arvo lunch.\nAlso a great selection of gelato ice-cream for dessert \uD83C\uDF6A",
  },
  {
    name: "Isaac Stolk",
    badge: "Local Guest",
    url: "https://www.google.com/maps/contrib/110103370271408804227/reviews?hl=en-GB",
    text: "Fantastic evening.\nCheers to the crew and a great setup.\nThey have a family friendly space, and with a reservation, a pool table for a fun night out.\nNot to mention a great range of delicious Pizza \uD83C\uDF55.\nI would definitely recommend.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 bg-brand-charcoal text-white border-y border-brand-charcoal">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-10">
          <span className="text-brand-gold text-xs font-semibold uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full border border-white/10">
            Google Business Profile
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mt-3">
            What Our Guests Say
          </h2>
          <p className="text-gray-300 text-sm md:text-base mt-3">
            4.6★ Rating on Google Business Profile based on 276+ local reviews.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((rev) => (
            <article key={rev.name} className="bg-brand-offwhite text-brand-charcoal p-6 rounded-2xl border border-white/10 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4" aria-label="5 out of 5 stars">
                  <span className="text-brand-gold text-lg tracking-wider" aria-hidden="true">
                    ★★★★★
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600">
                    <span className="w-5 h-5 rounded-full bg-[#4285F4] text-white inline-flex items-center justify-center font-bold">
                      G
                    </span>
                    Verified Google review
                  </span>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">{rev.text}</p>
              </div>
              <div className="mt-6 border-t border-gray-200/80 pt-3">
                <div className="flex items-center justify-between gap-3">
                  <a
                  href={rev.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${rev.name} — read review on Google (opens in new tab)`}
                  className="font-semibold text-[#ac511a] text-sm hover:underline"
                  >
                    {rev.name}
                  </a>
                  <span className="text-xs text-gray-500">{rev.badge}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10">
          <a
            href="https://search.google.com/local/writereview?placeid=ChIJ1Q0kFF9a0WoREEFgwfMNEzE"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-brand-gold text-brand-charcoal font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full hover:bg-white transition-colors"
          >
            Leave Us a Google Review
          </a>
          <a
            href="https://www.google.com/search?q=red+door+pizza+buninyong&oq=Red+Door+Pizza&gs_lcrp=EgZjaHJvbWUqBwgCEAAYgAQyBggAEEUYOTIGCAEQIxgnMgcIAhAAGIAEMgcIAxAAGIAEMgcIBBAAGIAEMgYIBRBFGDwyBggGEEUYPTIGCAcQRRg90gEIMTU1M2owajSoAgCwAgE&sourceid=chrome&source=chrome.ob&ie=UTF-8"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center border border-white/30 text-white font-semibold text-xs uppercase tracking-wider px-6 py-3 rounded-full hover:bg-white hover:text-brand-charcoal transition-colors"
          >
            Read All 276+ Reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
