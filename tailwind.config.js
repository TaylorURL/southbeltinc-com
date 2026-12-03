// Every utility resolves to a custom property in src/styles/index.css; no colour values live here.
const token = (name) => `var(--${name})`;

/** A ramp as Tailwind keys, each resolving to the custom property of that step. */
const ramp = (name, steps) =>
  Object.fromEntries(steps.map((step) => [step, token(`${name}-${step}`)]));

const fullSteps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const navy = ramp('navy', fullSteps);
const iron = ramp('iron', fullSteps);
const sky = ramp('sky', [50, 100, 200, 300, 400, 500, 600, 700]);
const tan = ramp('tan', [50, 100, 200, 300, 400, 500, 600, 700]);

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  future: {
    // Wraps every hover: variant in @media (hover: hover), so taps on touch
    // devices do not leave hover states stuck on.
    hoverOnlyWhenSupported: true,
  },
  theme: {
    // Outside `extend`, which drops the numeric scale so a layer is picked by name. `behind`
    // is for a scrim inside its parent's stacking context.
    zIndex: {
      auto: 'auto',
      behind: token('layer-behind'),
      base: token('layer-base'),
      sticky: token('layer-sticky'),
      dropdown: token('layer-dropdown'),
      'sticky-nav': token('layer-sticky-nav'),
      overlay: token('layer-overlay'),
      modal: token('layer-modal'),
      toast: token('layer-toast'),
    },
    extend: {
      colors: {
        navy,
        sky,
        tan,
        iron,

        surface: {
          DEFAULT: token('surface'),
          raised: token('surface-raised'),
          sunken: token('surface-sunken'),
          field: token('surface-field'),
          veil: token('surface-veil'),
          inverse: token('surface-inverse'),
        },
        ink: {
          DEFAULT: token('ink'),
          body: token('ink-body'),
          muted: token('ink-muted'),
          faint: token('ink-faint'),
          inverse: token('ink-inverse'),
          'inverse-muted': token('ink-inverse-muted'),
          'inverse-faint': token('ink-inverse-faint'),
        },
        line: {
          DEFAULT: token('line'),
          strong: token('line-strong'),
          field: token('line-field'),
          inverse: token('line-inverse'),
          'inverse-strong': token('line-inverse-strong'),
        },
        accent: {
          DEFAULT: token('accent'),
          hover: token('accent-hover'),
          ink: token('accent-ink'),
          text: token('accent-text'),
          inverse: token('accent-inverse'),
        },
        action: {
          DEFAULT: token('action'),
          hover: token('action-hover'),
          ink: token('action-ink'),
        },
        danger: {
          DEFAULT: token('danger'),
          surface: token('danger-surface'),
          ring: token('danger-ring'),
        },
        band: {
          navy: token('band-navy'),
          black: token('band-black'),
          sky: token('band-sky'),
          'sky-ink': token('band-sky-ink'),
          'sky-body': token('band-sky-body'),
          'sky-line': token('band-sky-line'),
        },
        header: token('header-bg'),
        focus: token('focus'),
        'field-ring': token('field-ring'),
        placeholder: token('placeholder-fill'),
        'brand-plate': token('brand-plate'),
        overlay: token('overlay'),
      },
      // Each re-metricked local face sits behind its web font, so the swap moves nothing.
      fontFamily: {
        sans: [
          'Inter',
          'Inter Fallback',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        display: ['Archivo', 'Archivo Fallback', 'Inter', 'system-ui', 'sans-serif'],
      },
      // The micro step, for nav-panel group labels and spec captions, so it is one step on
      // the scale rather than repeated arbitrary values.
      fontSize: {
        micro: ['0.625rem', { lineHeight: '1rem' }],
      },
      letterSpacing: {
        eyebrow: '0.18em',
      },
      maxWidth: {
        prose: '68ch',
      },
      height: {
        header: token('header-height'),
      },
      // One key, so a button, an input, a select, and an icon button all reach
      // the same number instead of each repeating it.
      minHeight: {
        control: token('control-height'),
      },
      minWidth: {
        control: token('control-height'),
      },
      spacing: {
        header: token('header-height'),
      },
      boxShadow: {
        card: token('shadow-card'),
        'card-hover': token('shadow-card-hover'),
      },
      transitionDuration: {
        fast: token('duration-fast'),
        base: token('duration-base'),
      },
      transitionTimingFunction: {
        // Stock easings read too weak at 150-200ms. This curve decelerates hard, so a change
        // reads as an answer to the press.
        'quart-out': token('ease-quart-out'),
      },
      backgroundSize: {
        // Not `grid`: backgroundImage already claims that key, and both emit the
        // same .bg-grid class.
        'grid-tile': `${token('grid-size')} ${token('grid-size')}`,
      },
      backgroundImage: {
        'surface-inverse-wash': token('surface-inverse-wash'),
        'surface-scrim': token('surface-scrim'),
        grid: token('grid-image'),
      },
    },
  },
  plugins: [],
};
