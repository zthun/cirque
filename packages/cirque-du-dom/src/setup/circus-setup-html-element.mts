import type { IZCircusDriver, IZCircusSetup } from "@zthun/cirque";

import { ZCircusDriver } from "../driver/circus-driver.mjs";
import { flush } from "../util/flush.mjs";

/**
 * Clones an HTML element and mounts the clone in the document body.
 */
export class ZCircusSetupHtmlElement implements IZCircusSetup<IZCircusDriver> {
  private _current: HTMLElement | null;

  /**
   * Gets whether the setup has been initialized.
   *
   * @returns
   *        True if setup retains a mounted container.
   */
  public initialized() {
    return Promise.resolve(this._current != null);
  }

  /**
   * Initializes a new instance of this object.
   *
   * @param _template -
   *        The source element to clone, including its descendants.
   */
  public constructor(private _template: HTMLElement) {}

  /**
   * Removes the mounted container and yields to the event loop.
   */
  public async destroy(): Promise<void> {
    this._current?.remove();
    this._current = null;
    await flush();
  }

  /**
   * Appends a deep clone of the template and yields to the event loop.
   *
   * @returns
   *        A driver rooted at the mounted container. The promise rejects
   *        if mounting fails.
   */
  public async setup(): Promise<IZCircusDriver> {
    this._current = this._template.cloneNode(true) as HTMLElement;
    document.body.appendChild(this._current);
    await flush();
    return new ZCircusDriver(this._current);
  }
}
