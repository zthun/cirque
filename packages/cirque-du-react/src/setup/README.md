# React Setup

Render a React element or hook in a DOM-enabled test environment. Each setup
accepts the corresponding Testing Library render options.

Destroy the renderer to unmount a component. For a hook, destroy the returned
hook driver.

## Exports

| Export                                                | Kind  | Description                                                         |
| ----------------------------------------------------- | ----- | ------------------------------------------------------------------- |
| [`ZCircusSetupRenderer`](./circus-setup-renderer.mts) | Class | Renders a React element and returns a DOM driver for its container. |
| [`ZCircusSetupHook`](./circus-setup-hook.mts)         | Class | Renders a hook and returns a hook driver.                           |
