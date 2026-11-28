# React Hook Driver

Read the latest value of a hook, rerender it with props, or unmount it. Obtain
the driver from the [hook setup](../setup/README.md) when testing a hook
directly.

## Exports

| Export                                         | Kind      | Description                                                         |
| ---------------------------------------------- | --------- | ------------------------------------------------------------------- |
| [`IZCircusReactHook`](./circus-react-hook.mts) | Interface | Provides methods to read the current value and rerender with props. |
| [`ZCircusReactHook`](./circus-react-hook.mts)  | Class     | Wraps a Testing Library hook result and unmounts it during cleanup. |
