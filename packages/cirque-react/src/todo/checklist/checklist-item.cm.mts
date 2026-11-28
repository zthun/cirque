import type { IZCircusDriver } from "@zthun/cirque";
import {
  ZCircusActBuilder,
  ZCircusComponentModel,
  ZCircusKeyboardQwerty,
} from "@zthun/cirque";

/**
 * Reads and edits a checklist item through its text input.
 */
export class ZChecklistItemComponentModel extends ZCircusComponentModel {
  /** The selector for the checklist item’s root element. */
  public static readonly Selector = ".ZChecklistItem-root";

  /**
   * Gets the underlying input element that handles the user actions.
   *
   * @returns
   *        The driver for the underlying input element.
   */
  private _input(): Promise<IZCircusDriver> {
    return this.driver.select("input");
  }

  /**
   * Reads the checklist item or replaces its text before reading it.
   *
   * @param value -
   *        The value to set.  If this is undefined, then
   *        no value is changed and the current value is returned.
   *
   * @returns
   *        The current value of the checklist item.
   */
  public async value(value?: string): Promise<string> {
    const input = await this._input();

    if (value != null) {
      await this.clear();
      await this.keyboard(value);
    }

    return input.value("");
  }

  /**
   * Clicks the input and types text at the resulting caret position.
   * Use {@link ZChecklistItemComponentModel.value} to replace the entire value.
   *
   * @param value -
   *        The text to type.
   *
   * @returns
   *        The current value.
   */
  public async keyboard(value: string): Promise<string> {
    const act = new ZCircusActBuilder().click().type(value).build();
    await (await this._input()).perform(act);
    return this.value();
  }

  /**
   * Clears the current value.
   *
   * @returns
   *        The current value (should be the empty string).
   */
  public async clear(): Promise<string> {
    const current = await this.value();
    const act = new ZCircusActBuilder()
      .click()
      .press(ZCircusKeyboardQwerty.backspace, current.length)
      .press(ZCircusKeyboardQwerty.delete, current.length)
      .build();
    await (await this._input()).perform(act);
    return this.value();
  }
}
