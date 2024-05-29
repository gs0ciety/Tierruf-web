export function vibrate(pattern: Iterable<number>) {
  if ("vibrate" in navigator) {
    navigator.vibrate(pattern);
  }
}

export function capitalizeFirst(string: string): string {
  return string[0].toUpperCase() + string.substring(1);
}
