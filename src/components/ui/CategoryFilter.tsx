'use client';

import { RoomCategory } from '@/lib/rooms';

interface CategoryFilterProps {
  categories: RoomCategory[];
  activeCategory: RoomCategory | null;
  onCategoryChange: (category: RoomCategory | null) => void;
}

export default function CategoryFilter({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {/* All Button */}
      <button
        onClick={() => onCategoryChange(null)}
        className={`rounded-full px-6 py-2 text-sm font-medium transition-colors ${
          activeCategory === null
            ? 'bg-linden-600 text-white'
            : 'bg-linden-100 text-linden-600 hover:bg-linden-200'
        }`}
      >
        All
      </button>

      {/* Category Buttons */}
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`rounded-full px-6 py-2 text-sm font-medium transition-colors ${
            activeCategory === category
              ? 'bg-linden-600 text-white'
              : 'bg-linden-100 text-linden-600 hover:bg-linden-200'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
