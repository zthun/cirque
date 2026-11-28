# DOM Driver

Query an HTML element and simulate user interactions through Testing Library.
Use this driver with a browser DOM or a simulated DOM such as happy-dom or
jsdom.

The driver supplies a synthetic bounding rectangle and yields to the event loop
after running an act.

## Exports

| Export                                 | Kind  | Description                                                 |
| -------------------------------------- | ----- | ----------------------------------------------------------- |
| [`ZCircusDriver`](./circus-driver.mts) | Class | Wraps an HTMLElement in the shared Circus driver interface. |
