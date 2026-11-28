# HTML Setup

Mount a DOM fixture and get a driver rooted at its container. Destroy the setup
after the test to remove the mounted element.

Both setups append the container to `document.body`. Register any custom
elements before setup.

## Exports

| Export                                                       | Kind  | Description                                 |
| ------------------------------------------------------------ | ----- | ------------------------------------------- |
| [`ZCircusSetupHtml`](./circus-setup-html.mts)                | Class | Mounts an HTML string inside a div.         |
| [`ZCircusSetupHtmlElement`](./circus-setup-html-element.mts) | Class | Mounts a deep clone of an element template. |
