import { Link } from 'react-router-dom';
import Photo from '../photos/Photo';
import { keepModelsWhole } from '../../utils/text/KeepModelsWholeUtility';

// `plate` shows a cut-out photo whole on white instead of cropping it.
// `wide` is for cards two across; it crops the photo wider and asks for a larger cut.
export default function EquipmentCard({
  to,
  eyebrow,
  title,
  summary,
  photo,
  photoAlt,
  photoPosition,
  plate = false,
  headingLevel = 3,
  wide = false,
  sizes = wide
    ? '(min-width: 1024px) 40rem, (min-width: 640px) 50vw, 100vw'
    : '(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw',
}) {
  const Heading = `h${headingLevel}`;
  return (
    <article className="card card-lift group relative flex flex-col overflow-hidden">
      <div
        className={`${wide ? 'aspect-[16/10] lg:aspect-[2/1]' : 'aspect-[16/10]'} border-b border-line ${plate ? 'product-plate p-4' : 'media-frame'}`}
      >
        <Photo
          name={photo}
          alt={photoAlt}
          sizes={sizes}
          position={photoPosition}
          className={`h-full w-full ${plate ? 'object-contain' : 'object-cover'} transition-transform duration-base ease-quart-out group-hover:scale-[1.02]`}
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <Heading className="text-lg sm:text-xl">
          <Link
            to={to}
            className="transition-colors duration-fast after:absolute after:inset-0 group-hover:text-accent-text"
          >
            {keepModelsWhole(title)}
          </Link>
        </Heading>
        {summary && (
          <p className="text-sm leading-relaxed text-ink-muted">{keepModelsWhole(summary)}</p>
        )}
      </div>
    </article>
  );
}
