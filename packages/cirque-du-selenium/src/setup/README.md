# Browser Setup

Open a browser at a test URL and obtain a driver for the page. Each setup reuses
its session until you call `destroy()`.

Apply options such as `acceptInsecureCerts()` or Chrome’s `headless()` before
the first call to `setup()` so they take effect on the new session.

## Exports

| Export                                              | Kind           | Description                                                      |
| --------------------------------------------------- | -------------- | ---------------------------------------------------------------- |
| [`ZCircusSetupBrowser`](./circus-setup-browser.mts) | Abstract class | Manages the WebDriver session and exposes browser configuration. |
| [`ZCircusSetupChrome`](./circus-setup-chrome.mts)   | Class          | Starts Chrome with optional headless mode.                       |
| [`ZCircusSetupEdge`](./circus-setup-edge.mts)       | Class          | Starts Microsoft Edge.                                           |
| [`ZCircusSetupFirefox`](./circus-setup-firefox.mts) | Class          | Starts Firefox.                                                  |
