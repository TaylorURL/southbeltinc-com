import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Photo from '../../../components/photos/Photo';
import { iconSize } from '../../../constants/icons/IconSizeConstants';

export default function PartTile({ category }) {
  return (
    <Link
      to={`/parts?category=${category.slug}`}
      className="group flex flex-col overflow-hidden rounded-md transition-transform duration-base ease-quart-out hover:-translate-y-0.5"
    >
      <div
        className={`product-plate aspect-[4/3] sm:aspect-[16/8] ${category.photoFill ? '' : 'p-3 sm:px-6'}`}
      >
        <Photo
          name={category.photo}
          alt={category.photoAlt}
          sizes="(min-width: 1024px) 24rem, 50vw"
          className={`h-full w-full ${category.photoFill ? 'object-cover' : 'object-contain'}`}
        />
      </div>
      <div className="flex flex-1 items-center justify-between gap-3 bg-black px-3 py-3 sm:gap-4 sm:px-5 sm:py-4">
        <span className="font-display text-sm font-bold leading-snug text-white sm:text-lg">
          {category.name}
        </span>
        <ArrowRight
          size={iconSize.feature - 8}
          aria-hidden="true"
          className="hidden shrink-0 text-[color:var(--tan)] transition-transform duration-fast group-hover:translate-x-1 sm:block"
        />
      </div>
    </Link>
  );
}
