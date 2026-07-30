// Prefix a public-folder asset path with the deploy basePath (empty on Vercel /
// local, "/upgrad-redesign" on GitHub Pages). next/image doesn't add basePath to
// unoptimized srcs, so we do it here for every logo / image.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}
