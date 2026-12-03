import { brandLogo } from '../../constants/brands/BrandConstants';

// Logos stay grey until hovered, so sixteen brand colours do not outshout the page.
export default function BrandRow({ brands, className = '' }) {
  return (
    <ul className={`grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6 ${className}`.trim()}>
      {brands.map((brand) => (
        <li
          key={brand.slug}
          className="group flex h-20 items-center justify-center rounded bg-white px-4"
          title={brand.name}
        >
          <img
            src={brandLogo(brand.slug)}
            alt={brand.name}
            width="360"
            height="120"
            loading="lazy"
            className="h-auto max-h-14 w-full max-w-[9rem] object-contain opacity-70 grayscale transition-[filter,opacity] duration-base ease-quart-out group-hover:opacity-100 group-hover:grayscale-0"
          />
        </li>
      ))}
    </ul>
  );
}
