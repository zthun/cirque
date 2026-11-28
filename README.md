# Zthunworks Circus

Zthunworks Circus lets you reuse the same UI component models in unit and
end-to-end tests. A component model defines the selectors and interactions for
one part of the UI. Circus provides a shared driver interface and adapters for
DOM fixtures, React, and Selenium so each test environment can run those
interactions.

## Packages

| Package                                                                | Description                                                                  |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| [`@zthun/cirque`](./packages/cirque/README.md)                         | Shared driver interfaces, component models, actions, and keyboard utilities. |
| [`@zthun/cirque-du-dom`](./packages/cirque-du-dom/README.md)           | Adapter for unit testing web components and DOM-based UIs.                   |
| [`@zthun/cirque-du-react`](./packages/cirque-du-react/README.md)       | Adapter for unit testing React components and hooks.                         |
| [`@zthun/cirque-du-selenium`](./packages/cirque-du-selenium/README.md) | Adapter for end-to-end tests in Selenium browsers.                           |
| [`@zthun/cirque-react`](./packages/cirque-react/README.md)             | Private React todo app that demonstrates component models and their tests.   |

## Component Model

You might have heard of the Page Object Model (POM) in the QA world. A page
object models a single web page and the interactions available on that page.

Circus applies this idea to individual components. A component model describes
how to interact with a React component, a native web component, an Angular
component, or another reusable part of a page. You implement the model alongside
the component so tests and bots can share the same interaction logic.

This checklist model finds item models and uses the driver to click the Add
button.

```ts
// checklist.cm.mts
import {
  ZCircusActBuilder,
  ZCircusBy,
  ZCircusComponentModel,
} from "@zthun/cirque";
import { last } from "lodash-es";
import { ZChecklistItemComponentModel } from "./checklist-item.cm.mjs";

export class ZChecklistComponentModel extends ZCircusComponentModel {
  public static readonly Selector = ".ZChecklist-root";

  public items(): Promise<ZChecklistItemComponentModel[]> {
    return ZCircusBy.all(this.driver, ZChecklistItemComponentModel);
  }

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
```

The static `Selector` is a CSS selector that identifies the DOM elements
representing a checklist component. The remaining methods run asynchronous
queries and actions to interact with that component. The model uses only the
shared driver API, so it works wherever the rendered DOM has the classes or
attributes used by its selectors.

## License

Licensed under the [MIT License](./LICENSE).
