/**
 * Type definitions for Smart LMS Component Library
 * Converted to JavaScript with JSDoc comments for type information
 */

/**
 * @typedef {Object} BaseComponentProps
 * @property {string} [className] - Additional CSS classes
 * @property {string} [testId] - Test ID for testing
 * @property {string} [aria-label] - ARIA label for accessibility
 * @property {string} [aria-describedby] - ARIA described by for accessibility
 * @property {boolean} [aria-expanded] - ARIA expanded for accessibility
 * @property {string} [aria-controls] - ARIA controls for accessibility
 * @property {'off'|'polite'|'assertive'} [aria-live] - ARIA live region for accessibility
 */

/**
 * @typedef {Object} ButtonProps
 * @property {'primary'|'secondary'|'outline'|'ghost'|'danger'} [variant] - Button variant
 * @property {'sm'|'md'|'lg'|'xl'} [size] - Button size
 * @property {'default'|'loading'|'disabled'} [state] - Button state
 * @property {React.ReactNode} [icon] - Icon to display
 * @property {'left'|'right'} [iconPosition] - Icon position
 * @property {boolean} [fullWidth] - Full width button
 * @property {function} [onClick] - Click handler
 * @property {'button'|'submit'|'reset'} [type] - Button type
 * @property {string} [loadingText] - Loading text
 * @property {React.ReactNode} [children] - Children
 */

/**
 * @typedef {Object} CardProps
 * @property {'default'|'elevated'|'outlined'|'filled'} [variant] - Card variant
 * @property {'sm'|'md'|'lg'} [size] - Card size
 * @property {boolean} [interactive] - Interactive card
 * @property {React.ReactNode} [header] - Card header
 * @property {React.ReactNode} [children] - Card content
 * @property {React.ReactNode} [footer] - Card footer
 * @property {function} [onClick] - Click handler for interactive cards
 */

/**
 * @typedef {Object} ProgressProps
 * @property {number} value - Progress value (0-100)
 * @property {'sm'|'md'|'lg'} [size] - Progress size
 * @property {'default'|'success'|'warning'|'danger'} [variant] - Progress variant
 * @property {boolean} [showPercentage] - Show percentage
 * @property {boolean} [animated] - Animated progress
 * @property {string} [label] - Progress label
 * @property {string} [description] - Progress description
 */

/**
 * @typedef {Object} BadgeProps
 * @property {'default'|'success'|'warning'|'danger'|'info'} [variant] - Badge variant
 * @property {'sm'|'md'|'lg'} [size] - Badge size
 * @property {React.ReactNode} [children] - Badge content
 * @property {React.ReactNode} [icon] - Icon to display
 * @property {boolean} [dismissible] - Dismissible badge
 * @property {function} [onDismiss] - Dismiss handler
 */

/**
 * @typedef {Object} ModalProps
 * @property {boolean} isOpen - Modal open state
 * @property {function} onClose - Close handler
 * @property {string} [title] - Modal title
 * @property {React.ReactNode} [children] - Modal content
 * @property {'sm'|'md'|'lg'|'xl'|'full'} [size] - Modal size
 * @property {boolean} [closeOnOverlayClick] - Close on overlay click
 * @property {boolean} [closeOnEscape] - Close on escape key
 * @property {boolean} [showCloseButton] - Show close button
 * @property {React.ReactNode} [footer] - Modal footer
 */

/**
 * @typedef {Object} InputProps
 * @property {'text'|'email'|'password'|'number'|'tel'|'url'|'search'} [type] - Input type
 * @property {string} [value] - Input value
 * @property {string} [placeholder] - Input placeholder
 * @property {string} [label] - Input label
 * @property {string} [description] - Input description
 * @property {string} [error] - Input error
 * @property {'default'|'error'|'success'|'warning'} [state] - Input state
 * @property {'sm'|'md'|'lg'} [size] - Input size
 * @property {boolean} [disabled] - Input disabled
 * @property {boolean} [required] - Input required
 * @property {boolean} [readonly] - Input readonly
 * @property {function} [onChange] - Change handler
 * @property {function} [onBlur] - Blur handler
 * @property {function} [onFocus] - Focus handler
 * @property {React.ReactNode} [icon] - Icon to display
 * @property {'left'|'right'} [iconPosition] - Icon position
 */

/**
 * @typedef {Object} SelectProps
 * @property {Array<{value: string|number, label: string, disabled?: boolean}>} options - Select options
 * @property {string|number} [value] - Select value
 * @property {string} [placeholder] - Select placeholder
 * @property {string} [label] - Select label
 * @property {string} [description] - Select description
 * @property {string} [error] - Select error
 * @property {'default'|'error'|'success'|'warning'} [state] - Select state
 * @property {'sm'|'md'|'lg'} [size] - Select size
 * @property {boolean} [disabled] - Select disabled
 * @property {boolean} [required] - Select required
 * @property {function} [onChange] - Change handler
 * @property {boolean} [multiple] - Multiple selection
 * @property {boolean} [searchable] - Searchable select
 */

/**
 * @typedef {Object} ToastProps
 * @property {string} id - Toast ID
 * @property {'success'|'error'|'warning'|'info'} [type] - Toast type
 * @property {string} [title] - Toast title
 * @property {string} message - Toast message
 * @property {number} [duration] - Toast duration
 * @property {'top-left'|'top-center'|'top-right'|'bottom-left'|'bottom-center'|'bottom-right'} [position] - Toast position
 * @property {Array<{label: string, onClick: function}>} [actions] - Toast actions
 * @property {function} [onDismiss] - Dismiss handler
 */

/**
 * @typedef {Object} LearningCardProps
 * @property {string} title - Card title
 * @property {string} [description] - Card description
 * @property {string} [image] - Card image
 * @property {number} [progress] - Card progress
 * @property {'beginner'|'intermediate'|'advanced'} [difficulty] - Card difficulty
 * @property {string} [duration] - Card duration
 * @property {number} [rating] - Card rating
 * @property {string[]} [tags] - Card tags
 * @property {'not-started'|'in-progress'|'completed'|'locked'} [status] - Card status
 * @property {function} [onClick] - Click handler
 * @property {React.ReactNode} [actions] - Card actions
 */

/**
 * @typedef {Object} AIAssistantProps
 * @property {boolean} isActive - Assistant state
 * @property {string} [message] - Assistant message
 * @property {string[]} [suggestions] - Assistant suggestions
 * @property {function} [onMessage] - Message handler
 * @property {function} [onSuggestionClick] - Suggestion handler
 * @property {function} [onClose] - Close handler
 */

/**
 * @typedef {Object} GamificationWidgetProps
 * @property {number} points - User points
 * @property {number} level - User level
 * @property {number} streak - User streak
 * @property {Array<{id: string, name: string, description: string, icon: React.ReactNode, earned: boolean, earnedAt?: Date}>} [achievements] - User achievements
 * @property {boolean} [showLeaderboard] - Show leaderboard
 * @property {Array<{rank: number, name: string, points: number, avatar?: string}>} [leaderboard] - Leaderboard data
 */

/**
 * @typedef {Object} CollaborationPanelProps
 * @property {string} title - Panel title
 * @property {Array<{id: string, name: string, avatar?: string, status: 'online'|'away'|'busy'}>} onlineUsers - Online users
 * @property {Array<{id: string, user: string, message: string, timestamp: Date, type: 'text'|'system'|'action'}>} messages - Chat messages
 * @property {function} [onSendMessage] - Message handler
 * @property {function} [onStatusChange] - User status handler
 * @property {boolean} [collapsed] - Panel collapsed
 * @property {function} [onToggle] - Toggle handler
 */

/**
 * @typedef {Object} AccessibilityProps
 * @property {string} [srText] - Screen reader text
 * @property {number} [tabIndex] - Keyboard navigation
 * @property {boolean} [autoFocus] - Focus management
 * @property {boolean} [highContrast] - High contrast mode
 * @property {boolean} [reducedMotion] - Reduced motion
 * @property {boolean} [colorBlindFriendly] - Color blind friendly
 */

// Export empty object for compatibility
export { };
