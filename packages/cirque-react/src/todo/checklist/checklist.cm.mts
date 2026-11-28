import {
  ZCircusActBuilder,
  ZCircusBy,
  ZCircusComponentModel,
} from "@zthun/cirque";
import { last } from "lodash-es";

import { ZChecklistItemComponentModel } from "./checklist-item.cm.mjs";

/**
 * Reads a checklist and adds items through its Add button.
 */
export class ZChecklistComponentModel extends ZCircusComponentModel {
  /** The selector for the checklist’s root element. */
  public static readonly Selector = ".ZChecklist-root";

  /**
   * Checks whether the checklist contains any item elements.
   *
   * @returns
   *        True if the checklist has no items.
   */
  public async empty(): Promise<boolean> {
    const text = await ZCircusBy.optional(
      this.driver,
      ZChecklistItemComponentModel,
    );
    return text == null;
  }

  /**
   * Gets a list of all the current item component models.
   *
   * @returns
   *        A list of all the items currently in the checklist.
   */
  public items(): Promise<ZChecklistItemComponentModel[]> {
    return ZCircusBy.all(this.driver, ZChecklistItemComponentModel);
  }

  /**
   * Clicks the add button.
   *
   * @param value -
   *        The text to set after adding the item. Omit it to keep the initial text.
   *
   * @returns
   *        The new item that was just added.
   */
  public async add(value?: string): Promise<ZChecklistItemComponentModel> {
    const addButton = await this.driver.select(".ZChecklist-footer-add-button");
    const action = new ZCircusActBuilder().click().build();
    await addButton.perform(action);
    const items = await this.items();
    const newest = last(items)!;

    if (value == null) {
      return newest;
    }

    await newest.value(value);
    return newest;
  }
}
