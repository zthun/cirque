/**
 * An object that may provide asynchronous cleanup.
 */
export interface IZCircusDestroy {
  /**
   * Releases resources owned by the object. The promise rejects if cleanup fails.
   */
  destroy?: () => Promise<void>;
}

/**
 * Runs cleanup for drivers, setups, and other objects with a destroy method.
 */
export abstract class ZCircusDestroy {
  /**
   * Awaits each object’s cleanup in argument order.
   *
   * @param destructible -
   *        The objects to destroy. Missing entries and objects without a
   *        destroy method are skipped.
   *
   * @returns
   *        A promise that resolves after cleanup. If a destroy call fails,
   *        the promise rejects and later objects are skipped.
   */
  public static async sequential(
    ...destructible: (IZCircusDestroy | undefined | null)[]
  ) {
    // Order matters here, so we destroy them one at a time instead of all at once.
    for (const destroyable of destructible) {
      await destroyable?.destroy?.call(destroyable);
    }
  }
}
