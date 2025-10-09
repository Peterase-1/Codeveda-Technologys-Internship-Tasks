import type { Meta, StoryObj } from '@storybook/react';
import { LearningCard } from '../src/components/LearningCard';
import { Button } from '../src/components/Button';
import { Play, BookOpen, CheckCircle } from 'lucide-react';

const meta: Meta<typeof LearningCard> = {
  title: 'Components/LearningCard',
  component: LearningCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A specialized card component for displaying learning content with progress tracking and accessibility features.',
      },
    },
  },
  argTypes: {
    difficulty: {
      control: { type: 'select' },
      options: ['beginner', 'intermediate', 'advanced'],
    },
    status: {
      control: { type: 'select' },
      options: ['not-started', 'in-progress', 'completed', 'locked'],
    },
    progress: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
    },
    rating: {
      control: { type: 'range', min: 0, max: 5, step: 0.1 },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Introduction to React',
    description: 'Learn the fundamentals of React development with hands-on examples and interactive exercises.',
    difficulty: 'beginner',
    duration: '2h 30m',
    rating: 4.5,
    tags: ['React', 'JavaScript', 'Frontend'],
    status: 'not-started',
  },
};

export const InProgress: Story = {
  args: {
    title: 'Advanced TypeScript',
    description: 'Master advanced TypeScript concepts including generics, decorators, and advanced type manipulation.',
    difficulty: 'intermediate',
    duration: '4h 15m',
    rating: 4.8,
    tags: ['TypeScript', 'Advanced', 'Programming'],
    status: 'in-progress',
    progress: 65,
  },
};

export const Completed: Story = {
  args: {
    title: 'Machine Learning Basics',
    description: 'Introduction to machine learning concepts, algorithms, and practical applications.',
    difficulty: 'beginner',
    duration: '6h 45m',
    rating: 4.7,
    tags: ['Machine Learning', 'AI', 'Data Science'],
    status: 'completed',
    progress: 100,
  },
};

export const Locked: Story = {
  args: {
    title: 'Advanced AI Techniques',
    description: 'Explore cutting-edge AI techniques including deep learning, neural networks, and reinforcement learning.',
    difficulty: 'advanced',
    duration: '8h 30m',
    rating: 4.9,
    tags: ['AI', 'Deep Learning', 'Advanced'],
    status: 'locked',
  },
};

export const WithImage: Story = {
  args: {
    title: 'Web Development Masterclass',
    description: 'Complete web development course covering HTML, CSS, JavaScript, and modern frameworks.',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba30e2f74?w=400&h=200&fit=crop',
    difficulty: 'intermediate',
    duration: '12h 30m',
    rating: 4.6,
    tags: ['Web Development', 'HTML', 'CSS', 'JavaScript'],
    status: 'in-progress',
    progress: 45,
  },
};

export const WithActions: Story = {
  args: {
    title: 'Data Structures and Algorithms',
    description: 'Master fundamental data structures and algorithms with practical coding challenges.',
    difficulty: 'intermediate',
    duration: '10h 20m',
    rating: 4.8,
    tags: ['Algorithms', 'Data Structures', 'Programming'],
    status: 'in-progress',
    progress: 30,
    actions: (
      <div className="flex space-x-2">
        <Button size="sm" variant="outline" icon={<BookOpen className="w-4 h-4" />}>
          Resume
        </Button>
        <Button size="sm" variant="primary" icon={<Play className="w-4 h-4" />}>
          Continue
        </Button>
      </div>
    ),
  },
};

export const CompletedWithActions: Story = {
  args: {
    title: 'Python for Data Science',
    description: 'Learn Python programming specifically for data science applications and analysis.',
    difficulty: 'beginner',
    duration: '5h 15m',
    rating: 4.9,
    tags: ['Python', 'Data Science', 'Programming'],
    status: 'completed',
    progress: 100,
    actions: (
      <div className="flex space-x-2">
        <Button size="sm" variant="outline" icon={<BookOpen className="w-4 h-4" />}>
          Review
        </Button>
        <Button size="sm" variant="primary" icon={<CheckCircle className="w-4 h-4" />}>
          Certificate
        </Button>
      </div>
    ),
  },
};

export const Difficulties: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <LearningCard
        title="Beginner Course"
        description="Perfect for those just starting out"
        difficulty="beginner"
        duration="2h"
        status="not-started"
      />
      <LearningCard
        title="Intermediate Course"
        description="For those with some experience"
        difficulty="intermediate"
        duration="4h"
        status="in-progress"
        progress={50}
      />
      <LearningCard
        title="Advanced Course"
        description="For experienced learners"
        difficulty="advanced"
        duration="8h"
        status="locked"
      />
    </div>
  ),
};

export const ProgressVariations: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <LearningCard
        title="Just Started"
        description="Beginning of the learning journey"
        difficulty="beginner"
        status="in-progress"
        progress={5}
      />
      <LearningCard
        title="Halfway Through"
        description="Making good progress"
        difficulty="intermediate"
        status="in-progress"
        progress={50}
      />
      <LearningCard
        title="Almost Done"
        description="Nearly completed"
        difficulty="intermediate"
        status="in-progress"
        progress={90}
      />
      <LearningCard
        title="Fully Completed"
        description="Successfully finished"
        difficulty="advanced"
        status="completed"
        progress={100}
      />
    </div>
  ),
};

export const Accessibility: Story = {
  args: {
    title: 'Accessible Learning Content',
    description: 'This card demonstrates full accessibility support with screen reader compatibility and keyboard navigation.',
    difficulty: 'beginner',
    duration: '3h 30m',
    rating: 4.7,
    tags: ['Accessibility', 'WCAG', 'Inclusive Design'],
    status: 'in-progress',
    progress: 75,
    'aria-label': 'Accessible Learning Content - In Progress',
    'aria-describedby': 'card-description',
  },
  render: (args) => (
    <div>
      <LearningCard {...args} />
      <p id="card-description" className="mt-2 text-sm text-gray-600">
        This learning card includes full accessibility features including ARIA labels, keyboard navigation, and screen reader support.
      </p>
    </div>
  ),
};
