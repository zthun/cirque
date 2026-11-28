import { waitFor } from "@testing-library/dom";
import { userEvent } from "@testing-library/user-event";
import type {
  IZCircusAct,
  IZCircusDriver,
  IZCircusWaitOptions,
} from "@zthun/cirque";
import { ZCircusWaitOptionsBuilder } from "@zthun/cirque";
import { get, keyBy, trim } from "lodash-es";

import { flush } from "../util/flush.mjs";
import { squash } from "../util/squash.mjs";

/**
 * Queries an HTML element and simulates user interactions through Testing Library.
 */
export class ZCircusDriver implements IZCircusDriver {
  /**
   * Initializes a new instance of this object.
   *
   * @param element -
   *        The element to wrap. The driver supplies a synthetic
   *        bounding rectangle for simulated DOM environments.
   */
  public constructor(public readonly element: HTMLElement) {
    // JSDOM and happy-dom don't actually render anything so whenever we try to get the bounding client
    // rect, it just returns (0, 0, 0, 0).  This messes up stuff that needs calculations
    // on the actual rectangles of the DOM, so we're just going to monkey patch the
    // getBoundingClientRect here.
    element.getBoundingClientRect = () =>
      ({
        x: 0,
        y: 0,
        width: 1920,
        height: 1080,
        left: 0,
        right: 500,
        top: 0,
        bottom: 25,
      }) as unknown as DOMRect;
  }

  /**
   * Reads an attribute from the wrapped element.
   *
   * @param attribute -
   *        The name of the attribute to read.
   * @param fallback -
   *        The value to use when the attribute is missing. Defaults to `null`.
   *
   * @returns
   *        The attribute value or the fallback.
   */
  public attribute<T extends string>(
    attribute: string,
    fallback: T | null = null,
  ): Promise<T | null> {
    const attr = this.element.getAttribute(attribute) as T;
    return Promise.resolve(attr == null ? fallback : attr);
  }

  /** {@inheritDoc IZCircusDriver.tag} */
  public tag(): Promise<string> {
    return Promise.resolve(this.element.nodeName);
  }

  /** {@inheritDoc IZCircusDriver.classes} */
  public classes(filter?: string[]): Promise<string[]> {
    const list = this.element.classList;
    const all = Array.from(list);

    if (!filter) {
      return Promise.resolve(all);
    }

    const lookup = keyBy(filter);
    const filtered = all.filter((c) =>
      Object.prototype.hasOwnProperty.call(lookup, c),
    );
    return Promise.resolve(filtered);
  }

  /** Returns the element’s trimmed text content. */
  public text(): Promise<string> {
    const t = trim(this.element.textContent || "");
    return Promise.resolve(t);
  }

  /** {@inheritDoc IZCircusDriver.value} */
  public value(fallback: string): Promise<string>;

  /** {@inheritDoc IZCircusDriver.value} */
  public value(): Promise<string | null>;

  /** {@inheritDoc IZCircusDriver.value} */
  public value(fallback: string | null = null): Promise<string | null> {
    return Promise.resolve(get(this.element, "value", fallback));
  }

  /** Reads the element’s `checked` property, defaulting to `false`. */
  public selected(): Promise<boolean> {
    return Promise.resolve(get(this.element, "checked", false));
  }

  /** {@inheritDoc IZCircusDriver.disabled} */
  public disabled(): Promise<boolean> {
    return Promise.resolve(get(this.element, "disabled", false));
  }

  /** {@inheritDoc IZCircusDriver.peek} */
  public peek(selector: string): Promise<boolean> {
    return Promise.resolve(!!this.element.querySelector(selector));
  }

  /** {@inheritDoc IZCircusDriver.query} */
  public query(selector: string): Promise<IZCircusDriver[]> {
    const elements = Array.from(
      this.element.querySelectorAll<HTMLElement>(selector),
    );
    return Promise.resolve(elements.map((e) => new ZCircusDriver(e)));
  }

  /** {@inheritDoc IZCircusDriver.body} */
  public body(): Promise<IZCircusDriver> {
    return Promise.resolve(new ZCircusDriver(document.body));
  }

  /** Returns a driver for the document’s active element, typically the body when focus is cleared. */
  public focused(): Promise<IZCircusDriver | null> {
    // JSDOM actually just focuses the body so this never actually returns null.
    const active = document.activeElement as HTMLElement;
    return Promise.resolve(new ZCircusDriver(active));
  }

  /** {@inheritDoc IZCircusDriver.select} */
  public async select(selector: string): Promise<IZCircusDriver> {
    const drivers = await this.query(selector);

    if (!drivers.length) {
      throw new Error(`No element with selector, ${selector}, could be found.`);
    }

    return drivers[0];
  }

  /**
   * Runs the act through Testing Library user events and yields after it completes.
   *
   * @param act -
   *        The ordered actions to run on the wrapped element.
   *
   * @returns
   *        A promise that resolves after the event loop yields and rejects
   *        if an action fails.
   */
  public async perform(act: IZCircusAct): Promise<void> {
    const user = userEvent.setup({
      // As of 14.4.0, auto modify is not yet implemented, so we will do the modifications ourselves.
      autoModify: false,
    });

    // With user events, all events get squashed to magic.
    const _act = squash(user, act, this.element);

    let promise = Promise.resolve();

    _act.actions.forEach((a) => {
      promise = promise.then(() => a.context());
    });

    await promise;
    await flush();
  }

  /** {@inheritDoc IZCircusDriver.wait} */
  public async wait(
    predicate: () => boolean | Promise<boolean>,
    options?: IZCircusWaitOptions,
  ): Promise<void> {
    const _options = options || new ZCircusWaitOptionsBuilder().build();

    await new Promise((r) => setTimeout(r, _options.debounce));

    return waitFor(
      async () => {
        const result = await predicate();
        return result
          ? Promise.resolve()
          : Promise.reject(new Error(options?.description));
      },
      { timeout: _options.timeout },
    );
  }
}
