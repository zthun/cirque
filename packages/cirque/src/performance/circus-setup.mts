import type { IZCircusDestroy } from "../destroyable/circus-destroy.mjs";
import type { IZCircusDriver } from "../driver/circus-driver.mjs";

/**
 * Prepares an environment for a test and returns its driver or result.
 *
 * @typeParam T -
 *        The result type. Defaults to the shared UI driver.
 */
export interface IZCircusSetup<T = IZCircusDriver> extends IZCircusDestroy {
  /**
   * Sets up the circus environment.
   *
   * @returns
   *        The result once setup completes. The promise rejects if setup fails.
   */
  setup(): Promise<T>;
}
