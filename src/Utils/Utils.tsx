export function vibrate(pattern: Iterable<number>) {
  if ("vibrate" in navigator) {
    navigator.vibrate(pattern);
  }
}

export function capitalizeFirst(string: string): string {
  return string[0].toUpperCase() + string.substring(1);
}

/** Resolve a public asset path against Vite's BASE_URL without duplicate slashes. */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
  const cleanPath = path.replace(/^\/+/, "");
  return `${base}/${cleanPath}`;
}
