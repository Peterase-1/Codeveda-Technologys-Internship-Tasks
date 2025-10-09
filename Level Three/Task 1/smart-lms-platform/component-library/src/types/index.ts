/**
 * Type definitions for Smart LMS Component Library
 */

export interface BaseComponentProps {
  /** Additional CSS classes */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** ARIA label for accessibility */
  'aria-label'?: string;
  /** ARIA described by for accessibility */
  'aria-describedby'?: string;
  /** ARIA expanded for accessibility */
  'aria-expanded'?: boolean;
  /** ARIA controls for accessibility */
  'aria-controls'?: string;
  /** ARIA live region for accessibility */
  'aria-live'?: 'off' | 'polite' | 'assertive';
}

export interface ButtonProps extends BaseComponentProps {
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  /** Button size */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Button state */
  state?: 'default' | 'loading' | 'disabled';
  /** Icon to display */
  icon?: React.ReactNode;
  /** Icon position */
  iconPosition?: 'left' | 'right';
  /** Full width button */
  fullWidth?: boolean;
  /** Click handler */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Button type */
  type?: 'button' | 'submit' | 'reset';
  /** Loading text */
  loadingText?: string;
  /** Children */
  children?: React.ReactNode;
}

export interface CardProps extends BaseComponentProps {
  /** Card variant */
  variant?: 'default' | 'elevated' | 'outlined' | 'filled';
  /** Card size */
  size?: 'sm' | 'md' | 'lg';
  /** Interactive card */
  interactive?: boolean;
  /** Card header */
  header?: React.ReactNode;
  /** Card content */
  children?: React.ReactNode;
  /** Card footer */
  footer?: React.ReactNode;
  /** Click handler for interactive cards */
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
}

export interface ProgressProps extends BaseComponentProps {
  /** Progress value (0-100) */
  value: number;
  /** Progress size */
  size?: 'sm' | 'md' | 'lg';
  /** Progress variant */
  variant?: 'default' | 'success' | 'warning' | 'danger';
  /** Show percentage */
  showPercentage?: boolean;
  /** Animated progress */
  animated?: boolean;
  /** Progress label */
  label?: string;
  /** Progress description */
  description?: string;
}

export interface BadgeProps extends BaseComponentProps {
  /** Badge variant */
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  /** Badge size */
  size?: 'sm' | 'md' | 'lg';
  /** Badge content */
  children?: React.ReactNode;
  /** Icon to display */
  icon?: React.ReactNode;
  /** Dismissible badge */
  dismissible?: boolean;
  /** Dismiss handler */
  onDismiss?: () => void;
}

export interface ModalProps extends BaseComponentProps {
  /** Modal open state */
  isOpen: boolean;
  /** Close handler */
  onClose: () => void;
  /** Modal title */
  title?: string;
  /** Modal content */
  children?: React.ReactNode;
  /** Modal size */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Close on overlay click */
  closeOnOverlayClick?: boolean;
  /** Close on escape key */
  closeOnEscape?: boolean;
  /** Show close button */
  showCloseButton?: boolean;
  /** Modal footer */
  footer?: React.ReactNode;
}

export interface InputProps extends BaseComponentProps {
  /** Input type */
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';
  /** Input value */
  value?: string;
  /** Input placeholder */
  placeholder?: string;
  /** Input label */
  label?: string;
  /** Input description */
  description?: string;
  /** Input error */
  error?: string;
  /** Input state */
  state?: 'default' | 'error' | 'success' | 'warning';
  /** Input size */
  size?: 'sm' | 'md' | 'lg';
  /** Input disabled */
  disabled?: boolean;
  /** Input required */
  required?: boolean;
  /** Input readonly */
  readonly?: boolean;
  /** Change handler */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** Icon to display */
  icon?: React.ReactNode;
  /** Icon position */
  iconPosition?: 'left' | 'right';
}

export interface SelectProps extends BaseComponentProps {
  /** Select options */
  options: Array<{
    value: string | number;
    label: string;
    disabled?: boolean;
  }>;
  /** Select value */
  value?: string | number;
  /** Select placeholder */
  placeholder?: string;
  /** Select label */
  label?: string;
  /** Select description */
  description?: string;
  /** Select error */
  error?: string;
  /** Select state */
  state?: 'default' | 'error' | 'success' | 'warning';
  /** Select size */
  size?: 'sm' | 'md' | 'lg';
  /** Select disabled */
  disabled?: boolean;
  /** Select required */
  required?: boolean;
  /** Change handler */
  onChange?: (value: string | number) => void;
  /** Multiple selection */
  multiple?: boolean;
  /** Searchable select */
  searchable?: boolean;
}

export interface ToastProps {
  /** Toast ID */
  id: string;
  /** Toast type */
  type?: 'success' | 'error' | 'warning' | 'info';
  /** Toast title */
  title?: string;
  /** Toast message */
  message: string;
  /** Toast duration */
  duration?: number;
  /** Toast position */
  position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
  /** Toast actions */
  actions?: Array<{
    label: string;
    onClick: () => void;
  }>;
  /** Dismiss handler */
  onDismiss?: () => void;
}

export interface LearningCardProps extends BaseComponentProps {
  /** Card title */
  title: string;
  /** Card description */
  description?: string;
  /** Card image */
  image?: string;
  /** Card progress */
  progress?: number;
  /** Card difficulty */
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  /** Card duration */
  duration?: string;
  /** Card rating */
  rating?: number;
  /** Card tags */
  tags?: string[];
  /** Card status */
  status?: 'not-started' | 'in-progress' | 'completed' | 'locked';
  /** Click handler */
  onClick?: () => void;
  /** Card actions */
  actions?: React.ReactNode;
}

export interface AIAssistantProps extends BaseComponentProps {
  /** Assistant state */
  isActive: boolean;
  /** Assistant message */
  message?: string;
  /** Assistant suggestions */
  suggestions?: string[];
  /** Message handler */
  onMessage?: (message: string) => void;
  /** Suggestion handler */
  onSuggestionClick?: (suggestion: string) => void;
  /** Close handler */
  onClose?: () => void;
}

export interface GamificationWidgetProps extends BaseComponentProps {
  /** User points */
  points: number;
  /** User level */
  level: number;
  /** User streak */
  streak: number;
  /** User achievements */
  achievements?: Array<{
    id: string;
    name: string;
    description: string;
    icon: React.ReactNode;
    earned: boolean;
    earnedAt?: Date;
  }>;
  /** Show leaderboard */
  showLeaderboard?: boolean;
  /** Leaderboard data */
  leaderboard?: Array<{
    rank: number;
    name: string;
    points: number;
    avatar?: string;
  }>;
}

export interface CollaborationPanelProps extends BaseComponentProps {
  /** Panel title */
  title: string;
  /** Online users */
  onlineUsers: Array<{
    id: string;
    name: string;
    avatar?: string;
    status: 'online' | 'away' | 'busy';
  }>;
  /** Chat messages */
  messages: Array<{
    id: string;
    user: string;
    message: string;
    timestamp: Date;
    type: 'text' | 'system' | 'action';
  }>;
  /** Message handler */
  onSendMessage?: (message: string) => void;
  /** User status handler */
  onStatusChange?: (status: 'online' | 'away' | 'busy') => void;
  /** Panel collapsed */
  collapsed?: boolean;
  /** Toggle handler */
  onToggle?: () => void;
}

export interface AccessibilityProps {
  /** Screen reader text */
  srText?: string;
  /** Keyboard navigation */
  tabIndex?: number;
  /** Focus management */
  autoFocus?: boolean;
  /** High contrast mode */
  highContrast?: boolean;
  /** Reduced motion */
  reducedMotion?: boolean;
  /** Color blind friendly */
  colorBlindFriendly?: boolean;
}
