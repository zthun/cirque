# Cleanup

Release resources after a test. Pass the driver and its setup in the order they
should be destroyed, such as `ZCircusDestroy.sequential(driver, setup)`.

Cleanup skips missing objects and objects without a `destroy` method. If cleanup
rejects, the promise rejects and later objects are skipped.

## Exports

| Export                                    | Kind           | Description                                      |
| ----------------------------------------- | -------------- | ------------------------------------------------ |
| [`IZCircusDestroy`](./circus-destroy.mts) | Interface      | Defines an optional asynchronous cleanup method. |
| [`ZCircusDestroy`](./circus-destroy.mts)  | Abstract class | Awaits cleanup for each object in order.         |
