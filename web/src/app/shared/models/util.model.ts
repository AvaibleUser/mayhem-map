export type Enum<T> = T[keyof T];

export function values<T extends object>(obj: T): Enum<T>[] {
  return Object.values(obj);
}
