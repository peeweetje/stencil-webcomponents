import { Component, Prop, h, Event, EventEmitter, Host, Method, Element } from '@stencil/core';

let inputIdCounter = 0;

@Component({
  tag: 'pv-input-component',
  styleUrl: 'input-component.scss',
  shadow: true,
})
export class InputComponent {
  @Element() el!: HTMLPvInputComponentElement;

  /**
   * The input label
   */
  @Prop() label: string = '';

  /**
   * The input value
   */
  @Prop({ mutable: true }) value: string = '';

  /**
   * Placeholder text
   */
  @Prop() placeholder: string = '';

  /**
   * The input type
   */
  @Prop() type: 'text' | 'password' | 'email' | 'number' | 'search' | 'tel' | 'url' = 'text';

  /**
   * The input size
   */
  @Prop() size: 'small' | 'medium' | 'large' = 'medium';

  /**
   * If true, the input is disabled
   */
  @Prop() disabled: boolean = false;

  /**
   * If true, the input is required
   */
  @Prop() required: boolean = false;

  /**
   * If true, the input is readonly
   */
  @Prop() readonly: boolean = false;

  /**
   * If true, the input shows an error state
   */
  @Prop() invalid: boolean = false;

  /**
   * Error message shown when invalid
   */
  @Prop() errorMessage: string = '';

  /**
   * Helper text shown below the input
   */
  @Prop() helperText: string = '';

  /**
   * If true, the input takes the full width of its container
   */
  @Prop() fullWidth: boolean = false;

  /**
   * The name of the input (for forms)
   */
  @Prop() name: string = '';

  /**
   * Emitted when the input value changes
   */
  @Event() inputChange!: EventEmitter<string>;

  /**
   * Emitted when the input loses focus
   */
  @Event() inputBlur!: EventEmitter<FocusEvent>;

  /**
   * Emitted when the input gains focus
   */
  @Event() inputFocus!: EventEmitter<FocusEvent>;

  private inputId = `pv-input-${++inputIdCounter}`;
  private nativeInput?: HTMLInputElement;

  private handleInput = (event: Event) => {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.inputChange.emit(this.value);
  };

  private handleBlur = (event: FocusEvent) => {
    this.inputBlur.emit(event);
  };

  private handleFocus = (event: FocusEvent) => {
    this.inputFocus.emit(event);
  };

  /**
   * Programmatically focus the input
   */
  @Method()
  async setFocus(): Promise<void> {
    this.nativeInput?.focus();
  }

  render() {
    const showError = this.invalid && this.errorMessage;
    const describedBy = showError ? `${this.inputId}-error` : this.helperText ? `${this.inputId}-helper` : undefined;

    return (
      <Host class={{ 'input-full-width': this.fullWidth }}>
        {this.label ? (
          <label class="input-label" htmlFor={this.inputId}>
            {this.label}
            {this.required ? <span class="input-required" aria-hidden="true"> *</span> : null}
          </label>
        ) : null}
        <input
          id={this.inputId}
          ref={el => (this.nativeInput = el)}
          class={{
            input: true,
            [`input-${this.size}`]: true,
            'input-invalid': this.invalid,
            'input-full-width': this.fullWidth,
          }}
          type={this.type}
          value={this.value}
          placeholder={this.placeholder}
          disabled={this.disabled}
          required={this.required}
          readonly={this.readonly}
          name={this.name || undefined}
          aria-invalid={this.invalid ? 'true' : undefined}
          aria-describedby={describedBy}
          onInput={this.handleInput}
          onBlur={this.handleBlur}
          onFocus={this.handleFocus}
        />
        {showError ? (
          <p id={`${this.inputId}-error`} class="input-error" role="alert">
            {this.errorMessage}
          </p>
        ) : this.helperText ? (
          <p id={`${this.inputId}-helper`} class="input-helper">
            {this.helperText}
          </p>
        ) : null}
      </Host>
    );
  }
}
