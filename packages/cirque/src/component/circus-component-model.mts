import type { IZCircusDriver } from "../driver/circus-driver.mjs";

/**
 * Stores the driver that component model methods use to query and interact with the UI.
 */
export abstract class ZCircusComponentModel {
  /**
   * Initializes a new instance of this object.
   *
   * @param driver -
   *        The driver that manages this component.
   */
  public constructor(public readonly driver: IZCircusDriver) {}
}

/**
 * The constructor and static selector required by `ZCircusBy`.
 *
 * @typeParam T -
 *        The model created by the constructor.
 */
export type ZCircusComponentConstructor<T extends ZCircusComponentModel> = {
  /**
   * The CSS selector for the root element of each component instance.
   */
  Selector: string;

  /**
   * Initializes a new instance of this object.
   *
   * @param driver -
   *        The driver that represents the root of the component.
   *
   * @returns
   *        A new instance of the component model.
   */
  new (driver: IZCircusDriver): T;
};
