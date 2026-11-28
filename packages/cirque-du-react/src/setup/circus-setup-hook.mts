import type { RenderHookOptions } from "@testing-library/react";
import { renderHook } from "@testing-library/react";
import type { IZCircusSetup } from "@zthun/cirque";

import type { IZCircusReactHook } from "../driver/circus-react-hook.mjs";
import { ZCircusReactHook } from "../driver/circus-react-hook.mjs";

/**
 * Renders a React hook and returns a driver that owns its cleanup.
 *
 * @typeParam T -
 *        The hook’s return type.
 * @typeParam P -
 *        The props accepted by the render callback.
 */
export class ZCircusSetupHook<T, P> implements IZCircusSetup<
  IZCircusReactHook<T, P>
> {
  /**
   * Initializes a new instance of this object.
   *
   * @param _render -
   *        The callback that invokes the hook with its props.
   * @param _options -
   *        Testing Library render-hook options, such as initial props or a wrapper.
   */
  public constructor(
    private _render: (props: P) => T,
    private _options?: RenderHookOptions<any, any, any>,
  ) {
    // We will flush the event loops ourselves.  Trying to mingle this with @testing-library
    // is a mess.  So we will just turn all this off.
    const _global: any = globalThis;
    _global.IS_REACT_ACT_ENVIRONMENT = false;
  }

  /**
   * Renders the hook and yields to the event loop.
   *
   * @returns
   *        A hook driver for reading, rerendering, and unmounting the hook.
   *        The promise rejects if rendering fails.
   */
  public async setup(): Promise<IZCircusReactHook<T, P>> {
    const result = renderHook<T, P>(this._render, this._options);
    await new Promise((resolve) => setTimeout(resolve, 1));
    return new ZCircusReactHook(result);
  }
}
