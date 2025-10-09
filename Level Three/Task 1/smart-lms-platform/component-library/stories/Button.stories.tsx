import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../src/components/Button';
import { Play, Download, Settings } from 'lucide-react';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A highly accessible, customizable button component with multiple variants and states.',
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg', 'xl'],
    },
    state: {
      control: { type: 'select' },
      options: ['default', 'loading', 'disabled'],
    },
    iconPosition: {
      control: { type: 'select' },
      options: ['left', 'right'],
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: 'Primary Button',
    variant: 'primary',
    size: 'md',
  },
};

export const Secondary: Story = {
  args: {
    children: 'Secondary Button',
    variant: 'secondary',
    size: 'md',
  },
};

export const Outline: Story = {
  args: {
    children: 'Outline Button',
    variant: 'outline',
    size: 'md',
  },
};

export const Ghost: Story = {
  args: {
    children: 'Ghost Button',
    variant: 'ghost',
    size: 'md',
  },
};

export const Danger: Story = {
  args: {
    children: 'Danger Button',
    variant: 'danger',
    size: 'md',
  },
};

export const WithIcon: Story = {
  args: {
    children: 'Download',
    icon: <Download className="w-4 h-4" />,
    iconPosition: 'left',
    variant: 'primary',
  },
};

export const Loading: Story = {
  args: {
    children: 'Loading Button',
    state: 'loading',
    loadingText: 'Please wait...',
    variant: 'primary',
  },
};

export const Disabled: Story = {
  args: {
    children: 'Disabled Button',
    state: 'disabled',
    variant: 'primary',
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center space-x-4">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra Large</Button>
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button icon={<Play className="w-4 h-4" />} iconPosition="left">
        Play
      </Button>
      <Button icon={<Download className="w-4 h-4" />} iconPosition="right">
        Download
      </Button>
      <Button icon={<Settings className="w-4 h-4" />}>
        Settings
      </Button>
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button state="default">Default</Button>
      <Button state="loading" loadingText="Loading...">
        Loading
      </Button>
      <Button state="disabled">Disabled</Button>
    </div>
  ),
};

export const FullWidth: Story = {
  args: {
    children: 'Full Width Button',
    fullWidth: true,
    variant: 'primary',
  },
  render: (args) => (
    <div className="w-96">
      <Button {...args} />
    </div>
  ),
};

export const Accessibility: Story = {
  args: {
    children: 'Accessible Button',
    'aria-label': 'This button performs an important action',
    'aria-describedby': 'button-description',
    variant: 'primary',
  },
  render: (args) => (
    <div>
      <Button {...args} />
      <p id="button-description" className="mt-2 text-sm text-gray-600">
        This button will save your progress and continue to the next lesson.
      </p>
    </div>
  ),
};
