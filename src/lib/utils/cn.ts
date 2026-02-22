type ClassValue = string | number | boolean | undefined | null | ClassValue[];

/**
 * Merges class names, filtering out falsy values.
 * Compatible with Panda CSS generated classes.
 */
export function cn(...inputs: ClassValue[]): string {
  return inputs
    .flat()
    .filter((x): x is string => typeof x === 'string' && x.length > 0)
    .join(' ');
}
