# Setup and Actions

Set up a test environment, then build ordered sequences of keyboard, mouse, and
custom actions to run with a driver.

Pass a built act to `driver.perform(act)`. Calls to `type` skip characters
outside the built-in QWERTY map. Use `press` for named keys and `magic` to run
an asynchronous callback in sequence.

## Exports

| Export                                        | Kind       | Description                                                   |
| --------------------------------------------- | ---------- | ------------------------------------------------------------- |
| [`IZCircusSetup`](./circus-setup.mts)         | Interface  | Prepares a test environment and returns its driver or result. |
| [`IZCircusAct`](./circus-act.mts)             | Interface  | Holds an ordered sequence of actions.                         |
| [`ZCircusActBuilder`](./circus-act.mts)       | Class      | Composes actions into an act for a driver.                    |
| [`IZCircusAction`](./circus-action.mts)       | Interface  | Pairs an action type with its payload.                        |
| [`ZCircusActionType`](./circus-action.mts)    | Enum       | Identifies keyboard, mouse, and custom actions.               |
| [`ZCircusMouseButton`](./circus-action.mts)   | Type alias | Identifies the left, right, or middle mouse button.           |
| [`ZCircusMagicFunction`](./circus-action.mts) | Type alias | Defines a custom asynchronous action callback.                |
| [`isKeyboardAction`](./circus-action.mts)     | Function   | Narrows a keyboard action to a key payload.                   |
| [`isMouseAction`](./circus-action.mts)        | Function   | Narrows a mouse action to a button payload.                   |
| [`isMagicAction`](./circus-action.mts)        | Function   | Narrows a custom action to a callback payload.                |
