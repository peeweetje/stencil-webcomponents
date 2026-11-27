import React, { useEffect, useRef } from 'react';
import { defineCustomElements } from 'stencil-components/loader';
import './Input.scss';

// Declare custom web component types for TypeScript
declare global {
  interface HTMLPvInputComponentElement extends HTMLElement {
    label: string;
    value: string;
    placeholder: string;
    type: 'text' | 'password' | 'email' | 'number' | 'search' | 'tel' | 'url';
    size: 'small' | 'medium' | 'large';
    disabled: boolean;
    required: boolean;
    readonly: boolean;
    invalid: boolean;
    errorMessage: string;
    helperText: string;
    fullWidth: boolean;
    name: string;
    setFocus: () => Promise<void>;
  }

  interface HTMLElementTagNameMap {
    'pv-input-component': HTMLPvInputComponentElement;
  }

  namespace JSX {
    interface IntrinsicElements {
      'pv-input-component': React.DetailedHTMLProps<React.HTMLAttributes<HTMLPvInputComponentElement>, HTMLPvInputComponentElement> & {
        label?: string;
        value?: string;
        placeholder?: string;
        type?: 'text' | 'password' | 'email' | 'number' | 'search' | 'tel' | 'url';
        size?: 'small' | 'medium' | 'large';
        disabled?: boolean;
        required?: boolean;
        readonly?: boolean;
        invalid?: boolean;
        'error-message'?: string;
        'helper-text'?: string;
        'full-width'?: boolean;
        name?: string;
        ref?: React.Ref<HTMLPvInputComponentElement>;
      };
    }
  }
}

export interface InputProps {
  /** Input label */
  label?: string;
  /** Input value (controlled) */
  value?: string;
  /** Default value for uncontrolled usage */
  defaultValue?: string;
  /** Placeholder text */
  placeholder?: string;
  /** Native input type */
  type?: 'text' | 'password' | 'email' | 'number' | 'search' | 'tel' | 'url';
  /** Input size */
  size?: 'small' | 'medium' | 'large';
  /** Disabled state */
  disabled?: boolean;
  /** Required state */
  required?: boolean;
  /** Readonly state */
  readonly?: boolean;
  /** Error state */
  invalid?: boolean;
  /** Error message */
  errorMessage?: string;
  /** Helper text */
  helperText?: string;
  /** Full width */
  fullWidth?: boolean;
  /** Native name for forms */
  name?: string;
  /** Change handler receiving the new value */
  onChange?: (value: string) => void;
  /** Blur handler */
  onBlur?: () => void;
  /** Focus handler */
  onFocus?: () => void;
}

export const Input: React.FC<InputProps> = ({
  label = '',
  value,
  defaultValue = '',
  placeholder = '',
  type = 'text',
  size = 'medium',
  disabled = false,
  required = false,
  readonly = false,
  invalid = false,
  errorMessage = '',
  helperText = '',
  fullWidth = false,
  name = '',
  onChange,
  onBlur,
  onFocus,
}) => {
  const inputRef = useRef<HTMLPvInputComponentElement>(null);

  useEffect(() => {
    defineCustomElements(window);
  }, []);

  // Keep uncontrolled default in sync on mount
  useEffect(() => {
    if (inputRef.current && value === undefined && defaultValue) {
      inputRef.current.value = defaultValue;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const element = inputRef.current;
    if (!element) return;
    const handleChange = (e: Event) => onChange?.((e as CustomEvent<string>).detail);
    const handleBlur = () => onBlur?.();
    const handleFocus = () => onFocus?.();
    element.addEventListener('inputChange', handleChange);
    element.addEventListener('inputBlur', handleBlur);
    element.addEventListener('inputFocus', handleFocus);
    return () => {
      element.removeEventListener('inputChange', handleChange);
      element.removeEventListener('inputBlur', handleBlur);
      element.removeEventListener('inputFocus', handleFocus);
    };
  }, [onChange, onBlur, onFocus]);

  return React.createElement('pv-input-component', {
    ref: inputRef,
    label,
    ...(value !== undefined ? { value } : {}),
    placeholder,
    type,
    size,
    disabled,
    required,
    readonly,
    invalid,
    'error-message': errorMessage,
    'helper-text': helperText,
    'full-width': fullWidth,
    name,
  });
};
