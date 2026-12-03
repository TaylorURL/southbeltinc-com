// Reloads once per tab when a route chunk is gone after a deploy, instead of showing an error screen.
// It announces the refresh so the reporter in index.html drops the matching preload failure.

const RELOAD_MARK = 'southbelt.build-refresh.v1';

/* Named in index.html, where the reporter listens for it. */
const REFRESH_EVENT = 'southbelt:build-refresh';

// An unreadable store counts as an allowance already spent, or a missing chunk would
// reload forever.
function reloadSpent() {
  try {
    return sessionStorage.getItem(RELOAD_MARK) === '1';
  } catch {
    return true;
  }
}

function spendReload() {
  try {
    sessionStorage.setItem(RELOAD_MARK, '1');
  } catch {
    // Nothing to spend when storage is blocked.
  }
}

function releaseReload() {
  try {
    sessionStorage.removeItem(RELOAD_MARK);
  } catch {
    // Nothing to release when storage is blocked.
  }
}

/**
 * Wraps a dynamic-import loader so a chunk missing from the served build
 * refreshes the page instead of failing the render.
 *
 * @param {() => Promise<unknown>} loader Dynamic import of a route or component.
 * @returns {() => Promise<unknown>} The same loader, with the refresh attached.
 */
export function withBuildRefresh(loader) {
  return () =>
    loader().then(
      (module) => {
        releaseReload();
        return module;
      },
      (error) => {
        if (typeof window === 'undefined' || reloadSpent()) throw error;
        spendReload();
        window.dispatchEvent(new Event(REFRESH_EVENT));
        window.location.reload();
        /* The reload is already under way. Settling this promise either way
           would only put something on screen for the instant before it. */
        return new Promise(() => {});
      }
    );
}
