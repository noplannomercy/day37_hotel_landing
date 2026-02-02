import Image from 'next/image';
import Link from 'next/link';

type BadgeType = 'Signature' | 'Most Popular' | 'New' | '';

interface RoomCardProps {
  image: string;
  title: string;
  category: 'Suite' | 'Deluxe' | 'Standard';
  description: string;
  price: number;
  badge?: BadgeType;
  href?: string;
}

const badgeStyles: Record<Exclude<BadgeType, ''>, string> = {
  Signature: 'bg-sand-400 text-white',
  'Most Popular': 'bg-teal-600 text-white',
  New: 'bg-linden-600 text-white',
};

export default function RoomCard({
  image,
  title,
  category,
  description,
  price,
  badge,
  href = '#',
}: RoomCardProps) {
  return (
    <article className="group overflow-hidden rounded-lg bg-white shadow transition-shadow duration-250 hover:shadow-lg">
      {/* Image Container - 3:2 Aspect Ratio */}
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-103"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Badge */}
        {badge && (
          <span
            className={`absolute bottom-3 right-3 rounded-sm px-3 py-1 text-xs font-semibold uppercase ${badgeStyles[badge]}`}
          >
            {badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category */}
        <p className="text-sm font-medium uppercase tracking-wide text-sand-500">
          {category}
        </p>

        {/* Title */}
        <h3 className="mt-2 font-display text-xl font-semibold text-linden-800">
          {title}
        </h3>

        {/* Description */}
        <p className="mt-2 line-clamp-2 text-base text-linden-500">
          {description}
        </p>

        {/* Price and CTA */}
        <div className="mt-4 flex items-center justify-between">
          <div>
            <span className="font-display text-2xl font-bold text-linden-800">
              ${price}
            </span>
            <span className="text-sm text-linden-400"> /night</span>
          </div>
          <Link
            href={href}
            className="inline-flex items-center gap-1 text-sm font-medium text-teal-600 transition-colors hover:text-teal-700"
          >
            View Room
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 12l4-4-4-4" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
