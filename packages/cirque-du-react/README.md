# Circus of React (Cirque du React)

This is the Circus adapter for React unit tests. It wraps the `render` and
`renderHook` APIs from `@testing-library/react` and uses the DOM driver from
`@zthun/cirque-du-dom` for component interactions.

## Installation

Install the adapter as a development dependency for unit tests.

```sh
# npm
npm install --save-dev @zthun/cirque @zthun/cirque-du-react
# Yarn
yarn add --dev @zthun/cirque @zthun/cirque-du-react
```

The package expects `react` and `react-dom` peer dependencies in the range
`>=18.2.0 <20.0.0`. Run tests in an environment that provides a DOM, such as
happy-dom or jsdom.

If your library exports component models, include `@zthun/cirque` as a
dependency or peer dependency instead.

## Features

| Feature                                     | Description                                                  |
| ------------------------------------------- | ------------------------------------------------------------ |
| [React setup](./src/setup/README.md)        | Render React elements or hooks with Testing Library.         |
| [React hook driver](./src/driver/README.md) | Read a hook's result, rerender it with props, or unmount it. |

## Setup

`ZCircusSetupRenderer` accepts a React element and optional render options. Its
`setup()` method returns a DOM driver for the rendered container. Call
`ZCircusDestroy.sequential(driver, renderer)` to clean up the driver and unmount
the component through its renderer.

`ZCircusSetupHook` accepts a hook callback and optional render-hook options. The
returned hook driver exposes `current()`, `rerender(props?)`, and `destroy()`.
Call `destroy()` on the hook driver to unmount the hook.

## Driver

Component models use the shared `IZCircusDriver` interface.

The setup classes disable `IS_REACT_ACT_ENVIRONMENT` and allow the event loop to
flush after rendering. Component actions use the DOM driver's event handling and
flushing. Use `driver.wait()` when a component assertion depends on an
asynchronous change.

## Example

This example assumes that `MyComponent` and `MyComponentModel` are defined in
your application.

```tsx
import type { IZCircusDriver } from "@zthun/cirque";
import { ZCircusBy, ZCircusDestroy } from "@zthun/cirque";
import { ZCircusSetupRenderer } from "@zthun/cirque-du-react";
import { afterEach, describe, expect, it } from "vitest";
import { MyComponent } from "./my-component.js";
import { MyComponentModel } from "./my-component.cm.mjs";

describe("MyComponent", () => {
  let driver: IZCircusDriver | undefined;
  let renderer: ZCircusSetupRenderer | undefined;

  afterEach(async () => {
    await ZCircusDestroy.sequential(driver, renderer);
  });

  const createTestTarget = async () => {
    const element = <MyComponent />;
    renderer = new ZCircusSetupRenderer(element);
    // The driver points to the rendered container.
    driver = await renderer.setup();
    return ZCircusBy.first(driver, MyComponentModel);
  };

  it("should render the component", async () => {
    const target = await createTestTarget();
    expect(target).toBeDefined();
  });
});
```
