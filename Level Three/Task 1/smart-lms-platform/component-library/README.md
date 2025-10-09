# Smart LMS Component Library

A comprehensive, accessible, and highly customizable React component library designed specifically for educational technology and learning management systems. Built with TypeScript, Tailwind CSS, and Framer Motion for smooth animations.

## 🚀 Features

### ✅ Accessibility First
- **WCAG 2.1 AA Compliant**: Full accessibility support
- **Screen Reader Support**: Comprehensive ARIA labels and descriptions
- **Keyboard Navigation**: Complete keyboard accessibility
- **High Contrast Mode**: Support for high contrast preferences
- **Reduced Motion**: Respects user motion preferences
- **Color Blind Friendly**: Accessible color combinations

### 🎨 Design System
- **Consistent Design Language**: Unified visual design across all components
- **Responsive Design**: Mobile-first approach with responsive breakpoints
- **Dark Mode Support**: Built-in dark mode compatibility
- **Customizable Themes**: Easy theming and customization
- **Animation System**: Smooth, performant animations with Framer Motion

### 🧠 AI-Powered Components
- **AI Assistant**: Intelligent learning companion with voice interaction
- **Smart Recommendations**: AI-driven content suggestions
- **Adaptive Learning**: Components that adapt to user learning patterns
- **Personalized Content**: Dynamic content based on user preferences

### 🔧 Developer Experience
- **TypeScript Support**: Full type safety and IntelliSense
- **Storybook Documentation**: Interactive component documentation
- **Comprehensive Testing**: Unit tests with Jest and React Testing Library
- **NPM Package**: Easy installation and versioning
- **Tree Shaking**: Optimized bundle size

## 📦 Installation

```bash
npm install @smart-lms/component-library
```

## 🚀 Quick Start

```tsx
import React from 'react';
import { Button, LearningCard, AIAssistant } from '@smart-lms/component-library';

function App() {
  return (
    <div>
      <Button variant="primary" size="lg">
        Get Started
      </Button>
      
      <LearningCard
        title="Introduction to React"
        description="Learn React fundamentals"
        difficulty="beginner"
        progress={75}
        status="in-progress"
      />
      
      <AIAssistant
        isActive={true}
        message="How can I help you learn today?"
        suggestions={['Show me my progress', 'Find new courses', 'Get help']}
      />
    </div>
  );
}
```

## 🎯 Core Components

### Button
Highly accessible button component with multiple variants and states.

```tsx
<Button
  variant="primary"
  size="lg"
  state="loading"
  icon={<Play className="w-4 h-4" />}
  iconPosition="left"
  fullWidth
  onClick={handleClick}
>
  Start Learning
</Button>
```

**Features:**
- Multiple variants: primary, secondary, outline, ghost, danger
- Size options: sm, md, lg, xl
- Loading and disabled states
- Icon support with positioning
- Full accessibility support
- Smooth animations

### LearningCard
Specialized card component for displaying learning content.

```tsx
<LearningCard
  title="Advanced JavaScript"
  description="Master advanced JavaScript concepts"
  image="/course-image.jpg"
  difficulty="intermediate"
  duration="4h 30m"
  progress={65}
  status="in-progress"
  rating={4.8}
  tags={['JavaScript', 'Advanced', 'Programming']}
  onClick={handleCardClick}
/>
```

**Features:**
- Progress tracking with animated progress bars
- Difficulty indicators with color coding
- Status management (not-started, in-progress, completed, locked)
- Rating display with stars
- Tag system for categorization
- Full keyboard navigation
- Screen reader support

### AIAssistant
Intelligent learning assistant with voice interaction.

```tsx
<AIAssistant
  isActive={true}
  message="How can I help you learn today?"
  suggestions={['Show progress', 'Find courses', 'Get help']}
  onMessage={handleMessage}
  onSuggestionClick={handleSuggestion}
  onClose={handleClose}
/>
```

**Features:**
- Voice input with speech recognition
- Real-time conversation interface
- Personalized suggestions
- Typing indicators
- Message history
- Accessibility announcements
- Smooth animations

## 🎨 Theming and Customization

### CSS Variables
Customize the design system using CSS variables:

```css
:root {
  --color-primary: #3b82f6;
  --color-secondary: #6b7280;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-danger: #ef4444;
  --border-radius: 0.5rem;
  --shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1);
}
```

### Tailwind CSS Integration
The library is built with Tailwind CSS and can be customized:

```js
// tailwind.config.js
module.exports = {
  content: [
    './node_modules/@smart-lms/component-library/dist/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          900: '#1e3a8a',
        },
      },
    },
  },
}
```

## ♿ Accessibility Features

### ARIA Support
All components include comprehensive ARIA support:

```tsx
<Button
  aria-label="Save your progress"
  aria-describedby="save-description"
  aria-expanded={isExpanded}
  aria-controls="progress-panel"
>
  Save Progress
</Button>
```

### Keyboard Navigation
Full keyboard support for all interactive elements:

- **Tab**: Navigate between elements
- **Enter/Space**: Activate buttons and cards
- **Arrow Keys**: Navigate within components
- **Escape**: Close modals and overlays

### Screen Reader Support
Comprehensive screen reader compatibility:

- Semantic HTML structure
- ARIA labels and descriptions
- Live regions for dynamic content
- Focus management
- Announcements for state changes

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### Storybook
```bash
npm run storybook
```

### Accessibility Testing
```bash
npm run test:a11y
```

## 📚 Documentation

### Storybook
Interactive component documentation with live examples:

```bash
npm run storybook
```

### API Documentation
Comprehensive API documentation for all components:

- Props and their types
- Usage examples
- Accessibility guidelines
- Best practices

## 🔧 Development

### Setup
```bash
git clone https://github.com/smart-lms/component-library.git
cd component-library
npm install
```

### Development Server
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Publish
```bash
npm run publish
```

## 📦 Bundle Size

The library is optimized for minimal bundle impact:

- **Tree Shaking**: Only import what you use
- **Code Splitting**: Components are split for optimal loading
- **Minimal Dependencies**: Carefully selected dependencies
- **ESM Support**: Modern module format support

## 🌟 Advanced Features

### AI Integration
Components designed for AI-powered learning experiences:

- Smart content recommendations
- Adaptive learning paths
- Personalized user interfaces
- Intelligent progress tracking

### Real-time Collaboration
Components for collaborative learning:

- Live user presence
- Shared annotations
- Real-time updates
- Collaborative editing

### Analytics Integration
Built-in analytics support:

- User interaction tracking
- Learning progress analytics
- Performance metrics
- Engagement measurement

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Guidelines
- Follow TypeScript best practices
- Maintain accessibility standards
- Write comprehensive tests
- Update documentation
- Follow semantic versioning

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [Storybook](https://smart-lms-components.netlify.app)
- **Issues**: [GitHub Issues](https://github.com/smart-lms/component-library/issues)
- **Discussions**: [GitHub Discussions](https://github.com/smart-lms/component-library/discussions)
- **Email**: support@smart-lms.com

## 🔮 Roadmap

### Upcoming Features
- **Mobile Components**: Optimized mobile components
- **Advanced Animations**: More sophisticated animations
- **Theme Builder**: Visual theme customization tool
- **Component Generator**: AI-powered component generation
- **Performance Monitoring**: Built-in performance tracking

### Long-term Vision
- **AI-Powered Components**: Self-adapting components
- **Voice Interface**: Voice-controlled interactions
- **AR/VR Support**: Extended reality components
- **Blockchain Integration**: Decentralized learning components

---

**Built with ❤️ for the future of education**

*This component library represents the cutting edge of educational technology, combining accessibility, performance, and innovation to create the best possible learning experiences.*
