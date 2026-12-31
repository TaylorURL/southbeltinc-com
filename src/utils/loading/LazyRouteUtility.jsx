import { lazy } from 'react';
import { withBuildRefresh } from '../../services/loading/ChunkRecoveryService';

// Keeps a loaded route and renders it directly, because React.lazy suspends for a frame even after the code arrived.
// `preload` swallows failures (a missed prefetch is no reason to reload); the render path keeps the build refresh.
export function lazyRoute(load) {
  let Loaded = null;
  let pending = null;

  const fetchModule = () => {
    pending ??= load().then(
      (module) => {
        Loaded = module.default;
        return module;
      },
      (error) => {
        pending = null;
        throw error;
      }
    );
    return pending;
  };

  const Lazy = lazy(withBuildRefresh(fetchModule));

  function RouteModule(props) {
    return Loaded ? <Loaded {...props} /> : <Lazy {...props} />;
  }

  RouteModule.preload = () => {
    fetchModule().catch(() => {});
  };

  return RouteModule;
}
