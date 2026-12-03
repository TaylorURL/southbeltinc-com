import { Suspense, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import ClickSpark from './components/effects/ClickSpark';
import Layout from './components/layout/Layout';
import RouteFallback from './components/routes/RouteFallback';
import RoutePreloader from './components/routes/RoutePreloader';
import ScrollToTop from './components/routes/ScrollToTop';
import { QuoteProvider } from './context/quotes/QuoteContext';
import HomeView from './views/home/HomeView';
import { lazyRoute } from './utils/loading/LazyRouteUtility';

// Every route but home is its own chunk. Home stays in the entry bundle so the first render is the finished page, with no placeholder shift.
// lazyRoute reloads a tab holding an old build onto the current one, and lets a chunk be fetched before the click.
const EquipmentView = lazyRoute(() => import('./views/equipment/EquipmentView'));
const EquipmentDetailView = lazyRoute(() => import('./views/equipment/EquipmentDetailView'));
const UsedEquipmentView = lazyRoute(() => import('./views/equipment/UsedEquipmentView'));
const RentalsView = lazyRoute(() => import('./views/rentals/RentalsView'));
const ServicesView = lazyRoute(() => import('./views/services/ServicesView'));
const PartsView = lazyRoute(() => import('./views/parts/PartsView'));
const PartDetailView = lazyRoute(() => import('./views/parts/PartDetailView'));
const QuoteRequestView = lazyRoute(() => import('./views/quotes/QuoteRequestView'));
const AboutView = lazyRoute(() => import('./views/companies/AboutView'));
const ContactView = lazyRoute(() => import('./views/companies/ContactView'));
const PrivacyView = lazyRoute(() => import('./views/legal/PrivacyView'));
const TermsView = lazyRoute(() => import('./views/legal/TermsView'));
const NotFoundView = lazyRoute(() => import('./views/errors/NotFoundView'));

// In the order the router ranks them: the used list ahead of the machine pages that share its prefix.
const chunks = [
  [/^\/equipment\/?$/, EquipmentView],
  [/^\/equipment\/used\/?$/, UsedEquipmentView],
  [/^\/equipment\/[^/]+\/?$/, EquipmentDetailView],
  [/^\/rentals\/?$/, RentalsView],
  [/^\/services\/?$/, ServicesView],
  [/^\/parts\/?$/, PartsView],
  [/^\/parts\/[^/]+\/?$/, PartDetailView],
  [/^\/quote\/?$/, QuoteRequestView],
  [/^\/about\/?$/, AboutView],
  [/^\/contact\/?$/, ContactView],
  [/^\/privacy\/?$/, PrivacyView],
  [/^\/terms\/?$/, TermsView],
];

const preloadPath = (pathname) => {
  const match = chunks.find(([pattern]) => pattern.test(pathname));
  if (match) match[1].preload();
};

const preloadAll = () => {
  chunks.forEach(([, route]) => route.preload());
  NotFoundView.preload();
};

// The first commit draws over the shell already on screen, so it must not animate in.
let committed = false;

// Fades in a page that replaces something on screen, but not the first route, which is already drawn.
// Decided at mount and kept: adding the class again would replay the fade while someone reads.
function RouteEntrance({ children }) {
  const [entering] = useState(() => committed);
  return <div className={entering ? 'page-in' : undefined}>{children}</div>;
}

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    committed = true;
  }, []);

  return (
    <QuoteProvider>
      <ScrollToTop />
      <RoutePreloader preload={preloadPath} preloadAll={preloadAll} />
      <ClickSpark />
      <Layout>
        {/* Keyed on the path: one boundary shared across routes keeps showing the old page
           and never renders the placeholder. */}
        <Suspense key={pathname} fallback={<RouteFallback />}>
          {/* Keyed on the path so the page that replaces the placeholder fades in. */}
          <RouteEntrance key={pathname}>
            <Routes>
              <Route path="/" element={<HomeView />} />
              <Route path="/equipment" element={<EquipmentView />} />
              {/* Listed ahead of the slug route for readability; the router
                  ranks the static segment first either way. */}
              <Route path="/equipment/used" element={<UsedEquipmentView />} />
              <Route path="/equipment/:slug" element={<EquipmentDetailView />} />
              <Route path="/rentals" element={<RentalsView />} />
              <Route path="/services" element={<ServicesView />} />
              <Route path="/parts" element={<PartsView />} />
              <Route path="/parts/:slug" element={<PartDetailView />} />
              <Route path="/quote" element={<QuoteRequestView />} />
              <Route path="/about" element={<AboutView />} />
              <Route path="/contact" element={<ContactView />} />
              <Route path="/privacy" element={<PrivacyView />} />
              <Route path="/terms" element={<TermsView />} />
              <Route path="*" element={<NotFoundView />} />
            </Routes>
          </RouteEntrance>
        </Suspense>
      </Layout>
    </QuoteProvider>
  );
}
