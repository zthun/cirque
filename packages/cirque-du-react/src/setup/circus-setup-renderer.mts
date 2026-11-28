import type { RenderOptions, RenderResult } from "@testing-library/react";
import { render } from "@testing-library/react";
import type { IZCircusDriver, IZCircusSetup } from "@zthun/cirque";
import { ZCircusDriver } from "@zthun/cirque-du-dom";
import type { ReactElement } from "react";

/**
 * Renders a React element with Testing Library and wraps its container in a DOM driver.
 */
export class ZCircusSetupRenderer implements IZCircusSetup<IZCircusDriver> {
  private _result: RenderResult | null = null;

  /**
   * Initializes a new instance of this object.
   *
   * @param _element -
   *        The React element to render.
   * @param _options -
   *        Testing Library render options, such as a wrapper or container.
   */
  public constructor(
    private _element: ReactElement,
    private _options?: RenderOptions<any, any, any>,
  ) {
    // We will flush the event loops ourselves.  Trying to mingle this with @testing-library
    // is a mess.  So we will just turn all this off.
    const _global: any = globalThis;
    _global.IS_REACT_ACT_ENVIRONMENT = false;
  }

  /** Unmounts the rendered component and yields to the event loop. */
  public async destroy() {
    this._result?.unmount();
    this._result = null;
    await new Promise((resolve) => setTimeout(resolve, 1));
  }

  /**
   * Renders the element and yields to the event loop.
   *
   * @returns
   *        A driver rooted at the render container. The promise rejects
   *        if rendering fails.
   */
  public async setup(): Promise<IZCircusDriver> {
    this._result = render(this._element, this._options);
    await new Promise((resolve) => setTimeout(resolve, 1));
    return new ZCircusDriver(this._result.container);
  }
}
