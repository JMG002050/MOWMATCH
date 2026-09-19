const reviews = [
  {
    name: "Maria G.",
    location: "Austin, TX",
    text: "Excellent service. The pro arrived on time and my lawn looked amazing.",
  },
  {
    name: "James R.",
    location: "Round Rock, TX",
    text: "Booking was fast and easy. I liked being able to compare quotes.",
  },
  {
    name: "Ana P.",
    location: "Pflugerville, TX",
    text: "Very professional and reliable. I’ll definitely book again.",
  },
  {
    name: "David L.",
    location: "Cedar Park, TX",
    text: "The whole process was simple from request to payment.",
  },
  {
    name: "Sofia M.",
    location: "Austin, TX",
    text: "Great communication and the yard was done exactly when promised.",
  },
  {
    name: "Chris T.",
    location: "Kyle, TX",
    text: "I found a local pro in minutes. Super convenient.",
  },
  {
    name: "Elena V.",
    location: "Buda, TX",
    text: "Fair pricing, fast quotes, and secure payment. Loved it.",
  },
];

export default function ReviewsCarousel() {
  return (
    <section className="overflow-hidden bg-[#FFF8E7] px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="font-black uppercase tracking-[0.25em] text-green-700">
            Reviews
          </p>

          <h2 className="mt-3 text-4xl font-black text-green-950 md:text-5xl">
            What customers say
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg font-medium leading-8 text-green-950/70">
            Homeowners use MowMatch to compare local pros, book faster, and keep
            their yards looking clean.
          </p>
        </div>

        <div className="relative mt-12 overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-[#FFF8E7] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-[#FFF8E7] to-transparent" />

          <div className="flex w-max gap-6 animate-scroll-left">
            {[...reviews, ...reviews].map((review, index) => (
              <article
                key={`${review.name}-${index}`}
                className="min-w-[260px] rounded-2xl bg-white p-5 shadow-md ring-1 ring-green-100"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-sm font-black text-green-800">
                    {review.name.charAt(0)}
                  </div>

                  <div>
                    <h3 className="text-sm font-black text-green-950">
                      {review.name}
                    </h3>
                    <p className="text-xs font-semibold text-green-800/70">
                      {review.city}
                    </p>
                  </div>
                </div>

                <div className="mb-3 text-sm text-yellow-400">★★★★★</div>

                <p className="max-w-[210px] text-sm font-semibold leading-5 text-green-950/80 sm:max-w-none sm:leading-6">
                  “{review.text}”
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
