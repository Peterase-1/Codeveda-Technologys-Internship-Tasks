/**
 * Smart LMS Learning Card Component
 * A specialized card component for displaying learning content with progress tracking
 */

import React, { forwardRef, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  Star,
  Lock,
  CheckCircle,
  Play,
  BookOpen,
  Award,
  Users
} from 'lucide-react';
import { cn, formatDuration, getInitials } from '../../utils';
import { LearningCardProps } from '../../types';

const LearningCard = forwardRef<HTMLDivElement, LearningCardProps>(
  (
    {
      title,
      description,
      image,
      progress = 0,
      difficulty = 'beginner',
      duration,
      rating,
      tags = [],
      status = 'not-started',
      onClick,
      actions,
      className,
      testId,
      ...props
    },
    ref
  ) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const cardId = useRef(`learning-card-${Math.random().toString(36).substr(2, 9)}`).current;

    // Focus management for accessibility
    useEffect(() => {
      if (cardRef.current && props.autoFocus) {
        cardRef.current.focus();
      }
    }, [props.autoFocus]);

    const handleClick = () => {
      if (status !== 'locked' && onClick) {
        onClick();
      }
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (status !== 'locked' && onClick) {
          onClick();
        }
      }
    };

    const getDifficultyColor = (difficulty: string) => {
      switch (difficulty) {
        case 'beginner':
          return 'text-green-600 bg-green-100';
        case 'intermediate':
          return 'text-yellow-600 bg-yellow-100';
        case 'advanced':
          return 'text-red-600 bg-red-100';
        default:
          return 'text-gray-600 bg-gray-100';
      }
    };

    const getStatusIcon = () => {
      switch (status) {
        case 'completed':
          return <CheckCircle className="w-5 h-5 text-green-600" />;
        case 'in-progress':
          return <Play className="w-5 h-5 text-blue-600" />;
        case 'locked':
          return <Lock className="w-5 h-5 text-gray-400" />;
        default:
          return <BookOpen className="w-5 h-5 text-gray-400" />;
      }
    };

    const getStatusText = () => {
      switch (status) {
        case 'completed':
          return 'Completed';
        case 'in-progress':
          return 'In Progress';
        case 'locked':
          return 'Locked';
        default:
          return 'Not Started';
      }
    };

    const baseClasses = cn(
      'relative bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden',
      'transition-all duration-300 hover:shadow-xl',
      {
        'cursor-pointer hover:scale-105': status !== 'locked' && onClick,
        'cursor-not-allowed opacity-60': status === 'locked',
        'ring-2 ring-blue-500': status === 'in-progress',
      },
      className
    );

    return (
      <motion.div
        ref={ref || cardRef}
        id={cardId}
        className={baseClasses}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        tabIndex={status !== 'locked' ? 0 : -1}
        role={onClick ? 'button' : 'article'}
        aria-label={`${title} - ${getStatusText()}`}
        aria-describedby={`${cardId}-description`}
        data-testid={testId}
        whileHover={status !== 'locked' ? { y: -4 } : {}}
        transition={{ duration: 0.2 }}
        {...props}
      >
        {/* Image Section */}
        {image && (
          <div className="relative h-48 overflow-hidden">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute top-4 right-4">
              <div className="flex items-center space-x-2">
                {getStatusIcon()}
                <span className="text-sm font-medium text-white bg-black bg-opacity-50 px-2 py-1 rounded">
                  {getStatusText()}
                </span>
              </div>
            </div>
            {progress > 0 && (
              <div className="absolute bottom-0 left-0 right-0 bg-gray-200 h-1">
                <motion.div
                  className="bg-blue-600 h-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
              </div>
            )}
          </div>
        )}

        {/* Content Section */}
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
                {title}
              </h3>
              {description && (
                <p
                  id={`${cardId}-description`}
                  className="text-sm text-gray-600 line-clamp-2"
                >
                  {description}
                </p>
              )}
            </div>
            {rating && (
              <div className="flex items-center ml-4">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm font-medium text-gray-700 ml-1">
                  {rating.toFixed(1)}
                </span>
              </div>
            )}
          </div>

          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {tags.slice(0, 3).map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 text-xs font-medium text-gray-600 bg-gray-100 rounded-full"
                >
                  {tag}
                </span>
              ))}
              {tags.length > 3 && (
                <span className="px-2 py-1 text-xs font-medium text-gray-500 bg-gray-50 rounded-full">
                  +{tags.length - 3} more
                </span>
              )}
            </div>
          )}

          {/* Metadata */}
          <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <Award className="w-4 h-4 mr-1" />
                <span className={cn('px-2 py-1 rounded-full text-xs font-medium', getDifficultyColor(difficulty))}>
                  {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                </span>
              </div>
              {duration && (
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  <span>{duration}</span>
                </div>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          {progress > 0 && (
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                <span>Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  className="bg-blue-600 h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
              </div>
            </div>
          )}

          {/* Actions */}
          {actions && (
            <div className="flex items-center justify-between">
              {actions}
            </div>
          )}
        </div>

        {/* Accessibility: Screen reader only content */}
        <div className="sr-only">
          <p>Learning content: {title}</p>
          <p>Status: {getStatusText()}</p>
          <p>Difficulty: {difficulty}</p>
          {progress > 0 && <p>Progress: {Math.round(progress)}%</p>}
          {rating && <p>Rating: {rating} stars</p>}
        </div>
      </motion.div>
    );
  }
);

LearningCard.displayName = 'LearningCard';

export default LearningCard;
