/**
 * Yields to the event loop before continuing.
 *
 * @returns
 *        A promise that resolves when the short timer fires.
 */
export function flush(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 1));
}
