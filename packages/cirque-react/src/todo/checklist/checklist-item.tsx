import { get } from "lodash-es";
import type { FormEvent } from "react";

/** Props for a controlled checklist item. */
export interface IZChecklistItem {
  /** The text displayed in the item’s input. */
  value: string;

  /** Receives the new input text as the user types. */
  onValueChange: (next: string) => void;
}

/**
 * Renders an editable item in a checklist.
 *
 * @param props -
 *        The item text and its change handler.
 *
 * @returns
 *        The list item containing the text input.
 */
export function ZChecklistItem(props: IZChecklistItem) {
  const { value, onValueChange } = props;

  const handleInputChange = (e: FormEvent<HTMLInputElement>) => {
    const value = get(e.target, "value")!;
    onValueChange(value);
  };

  return (
    <li className="ZChecklistItem-root">
      <input value={value} onInput={handleInputChange} />
    </li>
  );
}
