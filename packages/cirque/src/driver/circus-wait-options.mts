/**
 * Controls the delay, timeout, and diagnostic description of a driver wait.
 */
export interface IZCircusWaitOptions {
  /**
   * An explanation of the condition to include in a timeout error.
   */
  description?: string;

  /**
   * The delay in milliseconds before checking the condition for the first time.
   * For example, use this delay to let an animation complete before checking
   * whether an element is ready.
   */
  debounce: number;

  /**
   * The timeout in milliseconds, measured after the initial delay.
   */
  timeout: number;
}

/**
 * Builds wait options with a default timeout of 10,000 ms and an initial delay of 0 ms.
 */
export class ZCircusWaitOptionsBuilder {
  private _wait: IZCircusWaitOptions;

  /**
   * Initializes a new instance of this object.
   */
  public constructor() {
    this._wait = {
      debounce: 0,
      timeout: 10000,
    };
  }

  /**
   * Sets the description.
   *
   * @param val -
   *        The description to include in a timeout error.
   *
   * @returns
   *        This object.
   */
  public description(val: string): this {
    this._wait.description = val;
    return this;
  }

  /**
   * Sets the delay before checking the condition.
   *
   * @param val -
   *        The initial delay in milliseconds.
   *
   * @returns
   *        This builder.
   */
  public debounce(val: number): this {
    this._wait.debounce = val;
    return this;
  }

  /**
   * Sets the timeout.
   *
   * @param val -
   *        The timeout in milliseconds.
   *
   * @returns
   *        This builder.
   */
  public timeout(val: number): this {
    this._wait.timeout = val;
    return this;
  }

  /**
   * Gets the built options.
   *
   * @returns
   *        A copy of the builder’s current options.
   */
  public build(): IZCircusWaitOptions {
    return { ...this._wait };
  }
}
