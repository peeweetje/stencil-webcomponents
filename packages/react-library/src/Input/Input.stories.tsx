import React, { useState } from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'password', 'email', 'number', 'search', 'tel', 'url'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    label: 'Name',
    placeholder: 'Enter your name',
    helperText: 'This is helper text',
  },
};

export const Controlled: Story = {
  render: args => {
    const [value, setValue] = useState('Hello');
    return (
      <>
        <Input {...args} label="Controlled" value={value} onChange={setValue} />
        <p style={{ marginTop: 8 }}>Value: {value}</p>
      </>
    );
  },
};

export const Required: Story = {
  args: {
    label: 'Email',
    type: 'email',
    placeholder: 'you@example.com',
    required: true,
  },
};

export const Invalid: Story = {
  args: {
    label: 'Username',
    value: 'taken-name',
    invalid: true,
    errorMessage: 'This username is already taken',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled',
    placeholder: "Can't type here",
    disabled: true,
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Input size="small" label="Small" placeholder="Small input" />
      <Input size="medium" label="Medium" placeholder="Medium input" />
      <Input size="large" label="Large" placeholder="Large input" />
    </div>
  ),
};

export const FullWidth: Story = {
  args: {
    label: 'Full width',
    placeholder: 'Stretches to container',
    fullWidth: true,
  },
};
