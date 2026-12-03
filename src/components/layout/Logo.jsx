import { company } from '../../constants/companies/CompanyConstants';

// The company's published raster: the type and diamond are one drawing, so do not rebuild it in HTML.
// `imageClass` and `sizes` must change together, or the browser fetches the wrong cut.
export default function Logo({
  imageClass = 'w-36',
  sizes = '144px',
  plate = 'none',
  className = '',
}) {
  const plateClass = plate === 'white' ? 'rounded-full bg-white px-4 py-2' : '';
  return (
    <span className={`inline-flex shrink-0 items-center ${plateClass} ${className}`.trim()}>
      <img
        src="/brand/logo-400.webp"
        srcSet="/brand/logo-200.webp 200w, /brand/logo-400.webp 400w, /brand/logo-600.webp 600w"
        sizes={sizes}
        width="3038"
        height="946"
        alt={company.name}
        className={`h-auto ${imageClass}`}
      />
    </span>
  );
}
