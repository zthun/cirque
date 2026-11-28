# Selenium Driver

Run component models in a browser through Selenium WebDriver. The driver scopes
queries to a WebElement and scrolls it into view before performing an act.

Use a [browser setup](../setup/README.md) to obtain a driver rooted at the
page’s HTML element and to close the session when the test ends.

## Exports

| Export                                 | Kind  | Description                                                                    |
| -------------------------------------- | ----- | ------------------------------------------------------------------------------ |
| [`ZCircusDriver`](./circus-driver.mts) | Class | Wraps a Selenium session and an element in the shared Circus driver interface. |
