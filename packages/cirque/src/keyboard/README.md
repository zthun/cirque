# Keyboard Keys

Use the built-in QWERTY keys to describe individual key presses in an act. Build
a key descriptor when you need to represent a key outside that map.

Use `ZCircusActBuilder.type` for supported text or `press` with a descriptor
such as `ZCircusKeyboardQwerty.enter` for a named key.

## Exports

| Export                                                  | Kind      | Description                                                  |
| ------------------------------------------------------- | --------- | ------------------------------------------------------------ |
| [`IZCircusKey`](./circus-key.mts)                       | Interface | Describes the key values, physical code, and modifier flags. |
| [`ZCircusKeyBuilder`](./circus-key.mts)                 | Class     | Builds a key descriptor.                                     |
| [`ZCircusKeyboardQwerty`](./circus-keyboard-qwerty.mts) | Constant  | Provides named QWERTY key descriptors.                       |
