# Drivers and Waits

Use the driver interface to query elements, inspect their state, and perform
actions. Use wait options when the UI updates asynchronously.

`query` returns all matches, while `select` returns the first match or rejects.
Use `body` to look for dialogs and other elements rendered outside the current
context.

## Exports

| Export                                                   | Kind      | Description                                                                   |
| -------------------------------------------------------- | --------- | ----------------------------------------------------------------------------- |
| [`IZCircusDriver`](./circus-driver.mts)                  | Interface | Defines the operations shared by UI adapters.                                 |
| [`IZCircusWaitOptions`](./circus-wait-options.mts)       | Interface | Defines the initial delay, timeout, and error description for a wait.         |
| [`ZCircusWaitOptionsBuilder`](./circus-wait-options.mts) | Class     | Builds wait options with a 10-second timeout and no initial delay by default. |
