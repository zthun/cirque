import type { RenderHookResult } from "@testing-library/react";
import type { IZCircusDestroy } from "@zthun/cirque";

/**
 * Reads the latest value of a rendered React hook and rerenders it with props.
 *
 * @typeParam T -
 *        The hook’s return type.
 * @typeParam P -
 *        The props accepted by the render callback.
 */
export interface IZCircusReactHook<T, P> extends IZCircusDestroy {
  /**
   * Returns the current state of the data.
   *
   * @returns
   *        The current value.
   */
  current(): Promise<T>;

  /**
   * Rerenders the hook with the supplied props.
   *
   * @param props -
   *        The props to pass to the render callback.
   *
   * @returns
   *        The hook’s current value after rendering. The promise rejects if
   *        the rerender fails.
   */
  rerender(props?: P): Promise<T>;
}

/**
 * Wraps a Testing Library render result and owns the hook’s unmount lifecycle.
 *
 * @typeParam T -
 *        The hook’s return type.
 * @typeParam P -
 *        The props accepted by the render callback.
 */
export class ZCircusReactHook<T, P> implements IZCircusReactHook<T, P> {
  /**
   * Initializes a new instance of this object.
   *
   * @param _result -
   *        The render result.
   */
  public constructor(private _result: RenderHookResult<T, P>) {}

  /** Unmounts the hook and yields to the event loop. */
  public destroy(): Promise<void> {
    this._result.unmount();
    return new Promise((resolve) => setTimeout(resolve, 1));
  }

  /** {@inheritDoc IZCircusReactHook.current} */
  public current(): Promise<T> {
    return Promise.resolve(this._result.result.current);
  }

  /** {@inheritDoc IZCircusReactHook.rerender} */
  public async rerender(props?: P): Promise<T> {
    this._result.rerender(props);
    await new Promise((resolve) => setTimeout(resolve, 1));
    return this.current();
  }
}
