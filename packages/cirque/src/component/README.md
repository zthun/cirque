# Component Models

Encapsulate a UI component’s selectors and interactions in a reusable model. Use
the same model with any adapter that provides a Circus driver.

`ZCircusBy.all` and `ZCircusBy.optional` query once. Use `first` or `css` to
wait for a match. Call `first` or `optional` with a name to match the element’s
`name` or `data-name` attribute.

## Exports

| Export                                                        | Kind           | Description                                               |
| ------------------------------------------------------------- | -------------- | --------------------------------------------------------- |
| [`ZCircusComponentModel`](./circus-component-model.mts)       | Abstract class | Stores the driver for a component instance.               |
| [`ZCircusComponentConstructor`](./circus-component-model.mts) | Type alias     | Describes a model constructor with a static CSS selector. |
| [`ZCircusBy`](./circus-by.mts)                                | Abstract class | Finds elements and constructs component models for them.  |
