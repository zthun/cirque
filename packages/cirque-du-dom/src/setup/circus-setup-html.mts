import type { IZCircusDriver, IZCircusSetup } from "@zthun/cirque";

import { flush } from "../util/flush.mjs";
import { ZCircusSetupHtmlElement } from "./circus-setup-html-element.mjs";

/**
 * Mounts HTML markup in a div attached to the document body.
 */
export class ZCircusSetupHtml implements IZCircusSetup {
  private _node: ZCircusSetupHtmlElement | null = null;

  /**
   * Gets whether the setup has been initialized.
   *
   * @returns
   *        True if setup retains a mounted container.
   */
  public async initialized() {
    const _initialized = await this._node?.initialized();
    return !!_initialized;
  }

  /**
   * Initializes a new instance of this object.
   *
   * @param _html -
   *        The HTML markup to place inside the container.
   */
  public constructor(private _html: string) {}

  /**
   * Removes the mounted container and yields to the event loop.
   */
  public async destroy(): Promise<void> {
    await this._node?.destroy();
    this._node = null;
    await flush();
  }

  /**
   * Mounts the markup in a div and yields to the event loop.
   *
   * @returns
   *        A driver rooted at the mounted container. The promise rejects
   *        if mounting fails.
   */
  public async setup(): Promise<IZCircusDriver> {
    const element = document.createElement("div");
    element.innerHTML = this._html;
    this._node = new ZCircusSetupHtmlElement(element);
    return this._node.setup();
  }
}
