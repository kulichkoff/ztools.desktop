export function symDiff<T>(a: T[], b: T[]): T[] {
  return [
    ...a.filter((d) => !b.includes(d)),
    ...b.filter((d) => !a.includes(d)),
  ];
}
