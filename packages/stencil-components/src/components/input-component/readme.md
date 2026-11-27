# pv-input-component



<!-- Auto Generated Below -->


## Properties

| Property       | Attribute       | Description                                              | Type                                                                        | Default    |
| -------------- | --------------- | -------------------------------------------------------- | --------------------------------------------------------------------------- | ---------- |
| `disabled`     | `disabled`      | If true, the input is disabled                           | `boolean`                                                                   | `false`    |
| `errorMessage` | `error-message` | Error message shown when invalid                         | `string`                                                                    | `''`       |
| `fullWidth`    | `full-width`    | If true, the input takes the full width of its container | `boolean`                                                                   | `false`    |
| `helperText`   | `helper-text`   | Helper text shown below the input                        | `string`                                                                    | `''`       |
| `invalid`      | `invalid`       | If true, the input shows an error state                  | `boolean`                                                                   | `false`    |
| `label`        | `label`         | The input label                                          | `string`                                                                    | `''`       |
| `name`         | `name`          | The name of the input (for forms)                        | `string`                                                                    | `''`       |
| `placeholder`  | `placeholder`   | Placeholder text                                         | `string`                                                                    | `''`       |
| `readonly`     | `readonly`      | If true, the input is readonly                           | `boolean`                                                                   | `false`    |
| `required`     | `required`      | If true, the input is required                           | `boolean`                                                                   | `false`    |
| `size`         | `size`          | The input size                                           | `"large" \| "medium" \| "small"`                                            | `'medium'` |
| `type`         | `type`          | The input type                                           | `"email" \| "number" \| "password" \| "search" \| "tel" \| "text" \| "url"` | `'text'`   |
| `value`        | `value`         | The input value                                          | `string`                                                                    | `''`       |


## Events

| Event         | Description                          | Type                      |
| ------------- | ------------------------------------ | ------------------------- |
| `inputBlur`   | Emitted when the input loses focus   | `CustomEvent<FocusEvent>` |
| `inputChange` | Emitted when the input value changes | `CustomEvent<string>`     |
| `inputFocus`  | Emitted when the input gains focus   | `CustomEvent<FocusEvent>` |


## Methods

### `setFocus() => Promise<void>`

Programmatically focus the input

#### Returns

Type: `Promise<void>`




----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
