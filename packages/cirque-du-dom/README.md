# Circus of DOM (Cirque du DOM)

This is the Circus adapter for unit testing web components and DOM-based UIs. It
provides setup and driver implementations backed by `HTMLElement`,
`@testing-library/dom`, and `@testing-library/user-event`.

## Installation

Install the adapter as a development dependency for unit tests.

```sh
# npm
npm install --save-dev @zthun/cirque @zthun/cirque-du-dom
# Yarn
yarn add --dev @zthun/cirque @zthun/cirque-du-dom
```

If your library exports component models, include `@zthun/cirque` as a
dependency or peer dependency instead.

## Features

| Feature                              | Description                                            |
| ------------------------------------ | ------------------------------------------------------ |
| [DOM driver](./src/driver/README.md) | Query elements and simulate user interactions.         |
| [HTML setup](./src/setup/README.md)  | Mount markup or an element template as a test fixture. |

## Setup

Use `ZCircusSetupHtml` to render an HTML string inside a `div` container. Use
`ZCircusSetupHtmlElement` to provide an `HTMLElement` as a container template.
It clones the template and appends the clone to `document.body`. Both setups
return a driver for the container and remove that container when the setup is
destroyed. Use `ZCircusDestroy.sequential(driver, renderer)` to clean up both
objects.

Run DOM tests in an environment that provides `document`, such as happy-dom or
jsdom. Register any custom elements before calling `setup()`.

## Example

This example assumes that `my-component` is registered and `MyComponentModel` is
defined with a matching selector.

```ts
import type { IZCircusDriver, IZCircusSetup } from "@zthun/cirque";
import { ZCircusBy, ZCircusDestroy } from "@zthun/cirque";
import { ZCircusSetupHtml } from "@zthun/cirque-du-dom";
import { afterEach, describe, expect, it } from "vitest";
import { MyComponentModel } from "./my-component.cm.mjs";

describe("MyComponent", () => {
  let driver: IZCircusDriver | undefined;
  let renderer: IZCircusSetup | undefined;

  afterEach(async () => {
    await ZCircusDestroy.sequential(driver, renderer);
  });

  const createTestTarget = async () => {
    renderer = new ZCircusSetupHtml("<my-component></my-component>");
    driver = await renderer.setup();
    return ZCircusBy.first(driver, MyComponentModel);
  };

  it("should render the component", async () => {
    const target = await createTestTarget();
    expect(target).toBeDefined();
  });
});
```
