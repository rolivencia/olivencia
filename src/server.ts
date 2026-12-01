import { AngularAppEngine, createRequestHandler } from '@angular/ssr';

/**
 * Reads a comma-separated list from an environment variable, mirroring how
 * `AngularNodeAppEngine` reads `NG_ALLOWED_HOSTS` and `NG_TRUST_PROXY_HEADERS`.
 * On Cloudflare Workers, `process.env` is populated from the Worker's variables.
 */
function getArrayFromEnv(name: string): string[] | undefined {
  const value = process.env[name];
  if (!value) {
    return undefined;
  }

  return value
    .split(',')
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0);
}

const angularApp = new AngularAppEngine({
  allowedHosts: getArrayFromEnv('NG_ALLOWED_HOSTS'),
  trustProxyHeaders: getArrayFromEnv('NG_TRUST_PROXY_HEADERS'),
});

/**
 * Handle requests by rendering the Angular application.
 * Static files from /browser are served by Cloudflare Workers Static Assets before reaching this handler.
 */
export const reqHandler = createRequestHandler(async (req) => {
  const res = await angularApp.handle(req);

  return res ?? new Response('Page not found.', { status: 404 });
});

/**
 * Cloudflare Workers entry point.
 */
export default { fetch: reqHandler };
