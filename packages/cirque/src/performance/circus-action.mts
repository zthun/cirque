import type { IZCircusKey } from "../keyboard/circus-key.mjs";

/**
 * Represents a type of action that can be performed.
 */
export enum ZCircusActionType {
  /**
   * Presses and holds a mouse button.
   */
  MouseDown = "mouse-down",
  /**
   * User releases a mouse button.
   */
  MouseUp = "mouse-up",
  /**
   * Presses and holds a keyboard key.
   */
  KeyDown = "key-down",
  /**
   * User releases a key on the keyboard.
   */
  KeyUp = "key-up",
  /**
   * Invokes a custom asynchronous callback.
   */
  Magic = "magic",
}

/**
 * A single step of an act with a payload determined by its action type.
 *
 * @typeParam TContext -
 *        The payload type for the action.
 */
export interface IZCircusAction<TContext = any> {
  /** The operation the driver should perform. */
  name: ZCircusActionType;

  /** The key, mouse button, or callback for the operation. */
  context: TContext;
}

/**
 * The mouse button to press or release.
 */
export type ZCircusMouseButton = "Left" | "Right" | "Middle";

/**
 * A custom step that the driver awaits as part of an act. A rejected promise
 * stops the remaining steps.
 */
export type ZCircusMagicFunction = () => Promise<any>;

/**
 * Gets whether an action is one of the specific types.
 *
 * @param types -
 *        The types to check.
 * @param action -
 *        The action to match.
 *
 * @returns
 *        True if the action name matches one of the given types.
 */
const _isActionOneOf = (
  types: ZCircusActionType[],
  action: IZCircusAction,
): boolean => {
  const { name } = action;
  return types.indexOf(name) >= 0;
};

/**
 * Gets whether an action represents a keyboard action.
 *
 * @param action -
 *        The action to check.
 *
 * @returns
 *        True if the action represents a key down or key up event.
 *        False otherwise.
 */
export function isKeyboardAction(
  action: IZCircusAction,
): action is IZCircusAction<IZCircusKey> {
  return _isActionOneOf(
    [ZCircusActionType.KeyDown, ZCircusActionType.KeyUp],
    action,
  );
}

/**
 * Gets whether an action represents a mouse action.
 *
 * @param action -
 *        The action to check.
 *
 * @returns
 *        True if the action presses or releases a mouse button.
 */
export function isMouseAction(
  action: IZCircusAction,
): action is IZCircusAction<ZCircusMouseButton> {
  return _isActionOneOf(
    [ZCircusActionType.MouseDown, ZCircusActionType.MouseUp],
    action,
  );
}

/**
 * Checks whether an action invokes an asynchronous callback.
 *
 * @param action -
 *        The action to check.
 *
 * @returns
 *        True if the action is a custom callback.
 */
export function isMagicAction(
  action: IZCircusAction,
): action is IZCircusAction<ZCircusMagicFunction> {
  return _isActionOneOf([ZCircusActionType.Magic], action);
}
