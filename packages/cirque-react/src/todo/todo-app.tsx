import "./todo-app.less";

import { ZChecklist } from "./checklist/checklist.js";

/**
 * Renders the sample app with Today and Tomorrow checklists.
 *
 * @returns
 *        The root element of the sample app.
 */
export function ZTodoApp() {
  return (
    <div className="ZTodoApp-root">
      <header>
        <h1>Circus Sample App</h1>
      </header>
      <div className="ZTodoApp-checklists">
        <ZChecklist name="today"></ZChecklist>
        <ZChecklist name="tomorrow"></ZChecklist>
      </div>
    </div>
  );
}
