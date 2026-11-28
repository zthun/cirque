import type { IZCircusDestroy } from "../destroyable/circus-destroy.mjs";
import type { IZCircusAct } from "../performance/circus-act.mjs";
import type { IZCircusWaitOptions } from "./circus-wait-options.mjs";

/**
 * Queries and interacts with the UI within a driver’s current element.
 */
export interface IZCircusDriver extends IZCircusDestroy {
  /**
   * Returns an attribute of the driver.
   *
   * @param attribute -
   *        The attribute to retrieve.
   *
   * @returns
   *        The attribute value, or null if no such value exists.
   */
  attribute<T extends string>(attribute: string): Promise<T | null>;

  /**
   * Returns an attribute of the driver.
   *
   * @param attribute -
   *        The attribute to retrieve.
   * @param fallback -
   *        The value to use when the attribute is missing.
   *
   * @returns
   *        The attribute value or the supplied fallback.
   */
  attribute<T extends string>(attribute: string, fallback: T): Promise<T>;

  /**
   * Gets the tag (node name) of the driver context.
   *
   * @returns
   *        The tag of the driver context.
   */
  tag(): Promise<string>;

  /**
   * Returns a list of classes on the driver context that
   * match a given filter.
   *
   * @param filter -
   *        The class names to include. Omit this argument to return all classes.
   *
   * @returns
   *        The list of classes that match the filter.
   */
  classes(filter?: string[]): Promise<string[]>;

  /**
   * Gets the underlying text of the driver context.
   *
   * @returns
   *        The underlying text of the driver context.  Returns
   *        the empty string if no text exists.
   */
  text(): Promise<string>;

  /**
   * Gets the underlying value of the driver context.
   *
   * @param fallback -
   *        The fallback value in the case that the driver
   *        does not support a value.
   *
   * @returns
   *        The element’s value or the supplied fallback.
   */
  value(fallback: string): Promise<string>;

  /**
   * Gets the underlying value of the driver context if there is one.
   *
   * @returns
   *        The underlying value of the driver context if there
   *        is one.  Returns null if the driver does not support
   *        a value.
   */
  value(): Promise<string | null>;

  /**
   * Checks the selected state of the current element, such as a checked checkbox.
   *
   * @returns
   *        True if the context is in a selected state.  False otherwise.
   */
  selected(): Promise<boolean>;

  /**
   * Gets whether the context described by this driver is disabled.
   *
   * @returns
   *        True if the driver context is disabled.  False if enabled.
   */
  disabled(): Promise<boolean>;

  /**
   * Checks whether a CSS selector matches a descendant of the current element.
   *
   * @param selector -
   *        The selector to check.
   *
   * @returns
   *        True if the selector will result in one or more results.
   *        False otherwise.
   */
  peek(selector: string): Promise<boolean>;

  /**
   * Selects the first descendant that matches a CSS selector.
   *
   * @param selector -
   *        The selector to query.
   *
   * @returns
   *        A resolved promise with the first item found if the selector produces
   *        one or more results.  Returns a rejected promise if the selector
   *        returns no items.
   */
  select(selector: string): Promise<IZCircusDriver>;

  /**
   * Selects all descendants that match a CSS selector.
   *
   * @param selector -
   *        The selector to query.
   *
   * @returns
   *        A promise that resolves with all items found from the selector.
   *        If no items are found, then an empty array is returned.
   */
  query(selector: string): Promise<IZCircusDriver[]>;

  /**
   * Jumps to the body element.
   *
   * Use the body driver to find elements rendered outside the current context,
   * such as modal dialogs.
   *
   * @returns
   *        A new driver that contains the document
   *        body as the context.
   */
  body(): Promise<IZCircusDriver>;

  /**
   * Jumps to the focused element.
   *
   * @returns
   *        A new driver that contains the focused
   *        element, or null if there is no element focused.
   */
  focused(): Promise<IZCircusDriver | null>;

  /**
   * Runs an ordered act against the current element.
   *
   * @param act -
   *        The act to perform.
   *
   * @returns
   *        A promise that resolves when the act completes and rejects if execution fails.
   */
  perform(act: IZCircusAct): Promise<void>;

  /**
   * Waits for a certain condition to be met before continuing.
   *
   * @param predicate -
   *        The condition to check. Return `true` when the UI is ready.
   * @param options -
   *        The initial delay, timeout, and optional description. The default
   *        wait starts with no delay and times out after 10 seconds.
   *
   * @returns
   *        A promise that resolves when the predicate succeeds and rejects
   *        if the wait times out.
   */
  wait(
    predicate: () => boolean | Promise<boolean>,
    options?: IZCircusWaitOptions,
  ): Promise<void>;
}
