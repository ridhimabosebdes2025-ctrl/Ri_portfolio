/** Prefixes a file in public/ with the site's base path (needed on GitHub Pages). */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
