// Copies PageHeader's band exactly so nothing moves when the chunk lands; change both together.
// Hidden for the first fifth of a second, so a warm-cache load never flashes grey.
export default function RouteFallback() {
  return (
    <div className="min-h-[100svh]">
      <section
        role="status"
        aria-busy="true"
        data-skeleton="hero"
        className="skeleton-in relative overflow-hidden bg-surface-inverse-wash"
      >
        <div className="absolute inset-0 bg-grid bg-grid-tile opacity-60" aria-hidden="true" />
        <div className="container-page relative flex flex-col items-start gap-8 pb-16 pt-12 lg:pb-20 lg:pt-16">
          <span className="sr-only">Loading the page</span>
          <div className="flex w-full flex-col items-start gap-5">
            <div className="flex w-full flex-col items-start gap-4">
              {/* Sized to the eyebrows the routes actually set, which run from
                "Parts" to "Services" - 47 to 80 pixels at this step. */}
              <div data-skeleton="eyebrow" className="h-4 w-24 bg-white/10" aria-hidden="true" />
              {/* w-full because the columns above shrink to their content, and a bar has none. */}
              <div
                data-skeleton="headline"
                className="h-24 w-full max-w-3xl bg-white/10 lg:h-[7.25rem]"
                aria-hidden="true"
              />
            </div>
            {/* Two lines of the intro's own type, so max-w-prose counts the same 65 characters
               the intro does. */}
            <div
              data-skeleton="intro"
              className="h-[calc(2*1.625*1.125rem)] w-full max-w-prose bg-white/10 text-lg"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
