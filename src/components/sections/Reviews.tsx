const reviews = [
  {
    rating: 5,
    quote:
      'Absolutely magical stay. The attention to detail and warm hospitality made us feel right at home in this beautiful historic setting.',
    author: 'Sarah M.',
    location: 'Atlanta, GA',
  },
  {
    rating: 5,
    quote:
      'The Charleston Suite exceeded every expectation. Waking up to harbor views from that clawfoot tub was pure bliss.',
    author: 'Michael R.',
    location: 'New York, NY',
  },
  {
    rating: 5,
    quote:
      'James and Clara have created something truly special here. The rooftop bar at sunset is not to be missed.',
    author: 'Emily T.',
    location: 'Chicago, IL',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill={i < rating ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1"
          className="text-sand-400"
        >
          <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.32L10 13.27l-4.77 2.51.91-5.32-3.87-3.77 5.34-.78L10 1z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section className="bg-sand-50 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="font-display text-3xl font-semibold text-linden-800 md:text-4xl">
            Guest Stories
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-linden-500">
            Discover why our guests keep coming back to The Linden.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {reviews.map((review, index) => (
            <article
              key={index}
              className="rounded-lg border border-sand-200 bg-white p-8"
            >
              {/* Stars */}
              <StarRating rating={review.rating} />

              {/* Quote */}
              <blockquote className="mt-4 font-display text-lg font-normal italic text-linden-700">
                &ldquo;{review.quote}&rdquo;
              </blockquote>

              {/* Attribution */}
              <div className="mt-4 flex items-center gap-2">
                <span className="h-px w-6 bg-sand-400" />
                <p className="text-sm font-medium text-linden-500">
                  {review.author}, {review.location}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Overall Rating */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3">
            <span className="font-display text-4xl font-bold text-linden-800">
              4.9
            </span>
            <div>
              <StarRating rating={5} />
              <p className="text-sm text-linden-500">Based on 127 reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
