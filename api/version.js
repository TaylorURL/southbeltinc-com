/* global process */
// Never cached: a cached answer would report a build that is no longer served.
// The global is declared because this file runs on the host, not in the browser the linter assumes.
export default function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store, max-age=0');
  response.status(200).json({ build: process.env.VERCEL_GIT_COMMIT_SHA || 'dev' });
}
