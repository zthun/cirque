import type {
  IZCircusAct,
  IZCircusDriver,
  IZCircusWaitOptions,
} from "@zthun/cirque";
import { ZCircusWaitOptionsBuilder } from "@zthun/cirque";
import { keyBy } from "lodash-es";
import type { WebDriver, WebElement } from "selenium-webdriver";
import { By } from "selenium-webdriver";

import { squash } from "../util/squash.mjs";

/**
 * Queries and interacts with a browser element through Selenium WebDriver.
 */
export class ZCircusDriver implements IZCircusDriver {
  /**
   * Initializes a new instance of this object.
   *
   * @param _seleniumDriver -
   *        The WebDriver session that owns the element.
   * @param _search -
   *        The WebElement to query and interact with.
   */
  public constructor(
    private _seleniumDriver: WebDriver,
    private _search: WebElement,
  ) {}

  /** {@inheritDoc IZCircusDriver.attribute} */
  public attribute<T extends string>(attribute: string): Promise<T | null>;

  /** {@inheritDoc IZCircusDriver.attribute} */
  public attribute<T extends string>(
    attribute: string,
    fallback: T,
  ): Promise<T>;

  /** {@inheritDoc IZCircusDriver.attribute} */
  public async attribute<T extends string>(
    attribute: string,
    fallback: T | null = null,
  ): Promise<T | null> {
    const attr = (await this._search.getAttribute(attribute)) as T;
    return attr == null ? fallback : attr;
  }

  /** {@inheritDoc IZCircusDriver.classes} */
  public async classes(filter?: string[]): Promise<string[]> {
    const clasz = await this._search.getAttribute("class");
    const all = (clasz || "").split(" ");
    const _filter = filter == null ? all : filter;
    const lookup = keyBy(_filter);
    const filtered = all.filter((c) =>
      Object.prototype.hasOwnProperty.call(lookup, c),
    );
    return Promise.resolve(filtered);
  }

  /** {@inheritDoc IZCircusDriver.tag} */
  public tag(): Promise<string> {
    return this._search.getTagName();
  }

  /** Returns Selenium’s visible text for the current element. */
  public text(): Promise<string> {
    return this._search.getText();
  }

  /**
   * Reads the element’s value.
   *
   * @param fallback -
   *        The value to use when the attribute is missing or empty.
   *
   * @returns
   *        The element’s value or the supplied fallback.
   */
  public value(fallback: string): Promise<string>;

  /** Returns the element’s value, or null when the value is empty or missing. */
  public value(): Promise<string | null>;

  /** Reads the element’s value and uses the fallback when it is empty or missing. */
  public async value(fallback: string | null = null): Promise<string | null> {
    const attribute = await this.attribute("value");
    return attribute || fallback;
  }

  /** {@inheritDoc IZCircusDriver.selected} */
  public selected(): Promise<boolean> {
    return this._search.isSelected();
  }

  /** {@inheritDoc IZCircusDriver.disabled} */
  public async disabled(): Promise<boolean> {
    const enabled = await this._search.isEnabled();
    return !enabled;
  }

  /** {@inheritDoc IZCircusDriver.peek} */
  public async peek(selector: string): Promise<boolean> {
    const results = await this._search.findElements(By.css(selector));
    return !!results.length;
  }

  /** {@inheritDoc IZCircusDriver.select} */
  public async select(selector: string): Promise<IZCircusDriver> {
    const found = await this._search.findElement(By.css(selector));
    return new ZCircusDriver(this._seleniumDriver, found);
  }

  /** {@inheritDoc IZCircusDriver.query} */
  public async query(selector: string): Promise<IZCircusDriver[]> {
    const found = await this._search.findElements(By.css(selector));
    return found.map((e) => new ZCircusDriver(this._seleniumDriver, e));
  }

  /** {@inheritDoc IZCircusDriver.body} */
  public body(): Promise<IZCircusDriver> {
    const body = this._seleniumDriver.findElement(By.css("body"));
    return Promise.resolve(new ZCircusDriver(this._seleniumDriver, body));
  }

  /** {@inheritDoc IZCircusDriver.focused} */
  public async focused(): Promise<IZCircusDriver | null> {
    const focused = await this._seleniumDriver.switchTo().activeElement();
    return Promise.resolve(new ZCircusDriver(this._seleniumDriver, focused));
  }

  /**
   * Scrolls the element into view and runs an act through Selenium.
   *
   * @param act -
   *        The ordered actions to execute.
   *
   * @returns
   *        A promise that resolves after the actions complete and rejects
   *        if scrolling or an action fails.
   */
  public async perform(act: IZCircusAct): Promise<void> {
    // Before we do anything, we need to make sure the element is scrolled into view if possible.
    await this._seleniumDriver.executeScript(
      `arguments[0].scrollIntoView({block: 'nearest', inline: 'nearest'});`,
      this._search,
    );

    const factory = () =>
      this._seleniumDriver.actions().move({ x: 0, y: 0, origin: this._search });
    const _act = squash(factory, act);
    let promise = Promise.resolve();

    _act.actions.forEach((a) => {
      promise = promise.then(() => a.context());
    });

    return promise;
  }

  /** {@inheritDoc IZCircusDriver.wait} */
  public async wait(
    predicate: () => boolean | Promise<boolean>,
    options?: IZCircusWaitOptions,
  ): Promise<void> {
    const _options = options || new ZCircusWaitOptionsBuilder().build();
    await new Promise((r) => setTimeout(r, _options.debounce));
    await this._seleniumDriver.wait(
      predicate,
      _options.timeout,
      _options.description,
    );
  }
}
