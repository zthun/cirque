import type { IZCircusKey } from "./circus-key.mjs";
import { ZCircusKeyboardQwerty } from "./circus-keyboard-qwerty.mjs";

/**
 * Looks up a key descriptor by its shifted or base value.
 */
export class ZCircusKeyTranslator {
  /** Resolves values from the built-in QWERTY key map. */
  public static readonly Qwerty = new ZCircusKeyTranslator(
    Object.values(ZCircusKeyboardQwerty),
  );

  private _lowerCaseToKeyValue = new Map<string, IZCircusKey>();
  private _upperCaseToKeyValue = new Map<string, IZCircusKey>();

  /**
   * Initializes a new instance of this object.
   *
   * @param keys -
   *        The collection of keys to support.
   */
  public constructor(keys: IZCircusKey[]) {
    keys.forEach((key) => {
      this._lowerCaseToKeyValue.set(key.lower, key);
      this._upperCaseToKeyValue.set(key.upper, key);
    });
  }

  /**
   * Looks up a key by value, checking base values first.
   *
   * @param keyOrCode -
   *        The shifted or base key value, such as `A` or `a`.
   *
   * @returns
   *        The actual key representation of the specified key
   *        or undefined if no such key exists.
   */
  public translate(keyOrCode: string): IZCircusKey | undefined {
    return (
      this._lowerCaseToKeyValue.get(keyOrCode) ||
      this._upperCaseToKeyValue.get(keyOrCode)
    );
  }
}
