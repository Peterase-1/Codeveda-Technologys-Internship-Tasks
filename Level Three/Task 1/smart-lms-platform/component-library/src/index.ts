/**
 * Smart LMS Component Library
 * Main export file for all components and utilities
 */

// Components
export { Button } from './components/Button';
export { LearningCard } from './components/LearningCard';
export { AIAssistant } from './components/AIAssistant';

// Types
export type {
  BaseComponentProps,
  ButtonProps,
  CardProps,
  ProgressProps,
  BadgeProps,
  ModalProps,
  InputProps,
  SelectProps,
  ToastProps,
  LearningCardProps,
  AIAssistantProps,
  GamificationWidgetProps,
  CollaborationPanelProps,
  AccessibilityProps
} from './types';

// Utils
export {
  cn,
  generateId,
  formatDuration,
  formatPercentage,
  formatNumber,
  debounce,
  throttle,
  isEmpty,
  getContrastColor,
  isValidEmail,
  isValidUrl,
  generateRandomColor,
  getInitials,
  truncateText,
  capitalize,
  camelToKebab,
  kebabToCamel,
  getRelativeTime,
  prefersReducedMotion,
  prefersHighContrast,
  prefersDarkMode,
  getAccessibleColor,
  generateAriaId,
  isInViewport,
  smoothScrollTo,
  trapFocus,
  announceToScreenReader
} from './utils';
