import { Suspense, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import ClickSpark from './components/effects/ClickSpark';
import Layout from './components/layout/Layout';
import RouteFallback from './components/routes/RouteFallback';
import RoutePreloader from './components/routes/RoutePreloader';
import ScrollToTop from './components/routes/ScrollToTop';
import { QuoteProvider } from './context/quotes/QuoteProvider';
import Home from './views/home/HomeView';
import { lazyRoute } from './utils/loading/LazyRouteUtility';

// Every route but home is its own chunk. Home stays in the entry bundle so the first render is the finished page, with no placeholder shift.
// lazyRoute reloads a tab holding an old build onto the current one, and lets a chunk be fetched before the click.
const Equipment = lazyRoute(() => import('./views/equipment/EquipmentView'));
const EquipmentDetail = lazyRoute(() => import('./views/equipment/EquipmentDetailView'));
const UsedEquipment = lazyRoute(() => import('./views/equipment/UsedEquipmentView'));
const Rentals = lazyRoute(() => import('./views/rentals/RentalsView'));
const Services = lazyRoute(() => import('./views/services/ServicesView'));
const Parts = lazyRoute(() => import('./views/parts/PartsView'));
const PartDetail = lazyRoute(() => import('./views/parts/PartDetailView'));
const QuoteRequest = lazyRoute(() => import('./views/quotes/QuoteRequestView'));
const About = lazyRoute(() => import('./views/company/AboutView'));
const Contact = lazyRoute(() => import('./views/company/ContactView'));
const Privacy = lazyRoute(() => import('./views/legal/PrivacyView'));
const Terms = lazyRoute(() => import('./views/legal/TermsView'));
const NotFound = lazyRoute(() => import('./views/errors/NotFoundView'));

// In the order the router ranks them: the used list ahead of the machine pages that share its prefix.
const chunks = [
  [/^\/equipment\/?$/, Equipment],
  [/^\/equipment\/used\/?$/, UsedEquipment],
  [/^\/equipment\/[^/]+\/?$/, EquipmentDetail],
  [/^\/rentals\/?$/, Rentals],
  [/^\/services\/?$/, Services],
  [/^\/parts\/?$/, Parts],
  [/^\/parts\/[^/]+\/?$/, PartDetail],
  [/^\/quote\/?$/, QuoteRequest],
  [/^\/about\/?$/, About],
  [/^\/contact\/?$/, Contact],
  [/^\/privacy\/?$/, Privacy],
  [/^\/terms\/?$/, Terms],
];

const preloadPath = (pathname) => {
  const match = chunks.find(([pattern]) => pattern.test(pathname));
  if (match) match[1].preload();
};

const preloadAll = () => {
  chunks.forEach(([, route]) => route.preload());
  NotFound.preload();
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
              <Route path="/" element={<Home />} />
              <Route path="/equipment" element={<Equipment />} />
              {/* Listed ahead of the slug route for readability; the router
                  ranks the static segment first either way. */}
              <Route path="/equipment/used" element={<UsedEquipment />} />
              <Route path="/equipment/:slug" element={<EquipmentDetail />} />
              <Route path="/rentals" element={<Rentals />} />
              <Route path="/services" element={<Services />} />
              <Route path="/parts" element={<Parts />} />
              <Route path="/parts/:slug" element={<PartDetail />} />
              <Route path="/quote" element={<QuoteRequest />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </RouteEntrance>
        </Suspense>
      </Layout>
    </QuoteProvider>
  );
}
