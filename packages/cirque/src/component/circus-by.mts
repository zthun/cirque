import type { IZCircusDriver } from "../driver/circus-driver.mjs";
import { ZCircusWaitOptionsBuilder } from "../driver/circus-wait-options.mjs";
import type {
  ZCircusComponentConstructor,
  ZCircusComponentModel,
} from "./circus-component-model.mjs";

const _selector = (root: string, name?: string) => {
  let selector = root;

  if (name != null) {
    const byNameAttribute = `${root}[name="${name}"]`;
    const byDataNameAttribute = `${root}[data-name="${name}"]`;
    selector = `${byNameAttribute},${byDataNameAttribute}`;
  }

  return selector;
};

/**
 * Finds elements by CSS selector and wraps them in component models.
 */
export abstract class ZCircusBy {
  /**
   * Finds all components that match a given selector.
   *
   * @param driver -
   *        The driver to search.
   * @param CircusComponentModel -
   *        The model to construct.
   * @param selector -
   *        The CSS selector to query. Defaults to the model’s static `Selector`.
   *
   * @returns
   *        The matching component models, or an empty array if none match.
   */
  public static async all<T extends ZCircusComponentModel>(
    driver: IZCircusDriver,
    CircusComponentModel: ZCircusComponentConstructor<T>,
    selector: string = CircusComponentModel.Selector,
  ) {
    const target = await driver.query(selector);
    return target.map((t) => new CircusComponentModel(t));
  }

  /**
   * Waits for a CSS selector to match and constructs a model for the first match.
   *
   * @param driver -
   *        The root driver to query.
   * @param CircusComponentModel -
   *        The model type to construct using the child driver.
   * @param selector -
   *        The CSS selector for the model’s root element.
   *
   * @returns
   *        The first matching component model. The promise rejects if no
   *        match is found before the driver’s wait expires.
   */
  public static async css<T extends ZCircusComponentModel>(
    driver: IZCircusDriver,
    CircusComponentModel: ZCircusComponentConstructor<T>,
    selector: string,
  ): Promise<T> {
    const description = `Searching for a component with selector: ${selector}`;
    const options = new ZCircusWaitOptionsBuilder()
      .description(description)
      .build();
    await driver.wait(() => driver.peek(selector), options);
    const target = await driver.select(selector);
    return new CircusComponentModel(target);
  }

  /**
   * Waits for the first element that matches the model’s static `Selector`.
   *
   * @param driver -
   *        The driver to query.
   * @param CircusComponentModel -
   *        The component model to construct.
   * @param name -
   *        When supplied, the required value of the `name` or `data-name`
   *        attribute on the matching element.
   *
   * @returns
   *        The first matching component model. The promise rejects if no
   *        match is found before the driver’s wait expires.
   */
  public static first<T extends ZCircusComponentModel>(
    driver: IZCircusDriver,
    CircusComponentModel: ZCircusComponentConstructor<T>,
    name?: string,
  ): Promise<T> {
    const selector = _selector(CircusComponentModel.Selector, name);
    return ZCircusBy.css(driver, CircusComponentModel, selector);
  }

  /**
   * Queries once for the first element that matches the model’s static `Selector`.
   *
   * @param driver -
   *        The driver to query.
   * @param CircusComponentModel -
   *        The component model to construct.
   * @param name -
   *        When supplied, the required value of the `name` or `data-name`
   *        attribute on the matching element.
   *
   * @returns
   *        The first component that matches or null if no such component exists.
   */
  public static async optional<T extends ZCircusComponentModel>(
    driver: IZCircusDriver,
    CircusComponentModel: ZCircusComponentConstructor<T>,
    name?: string,
  ): Promise<T | null> {
    const selector = _selector(CircusComponentModel.Selector, name);
    const [found] = await driver.query(selector);
    return found ? new CircusComponentModel(found) : null;
  }
}
