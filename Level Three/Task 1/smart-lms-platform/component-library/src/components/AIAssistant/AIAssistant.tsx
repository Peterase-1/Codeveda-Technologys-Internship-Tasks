/**
 * Smart LMS AI Assistant Component
 * An intelligent learning assistant with voice interaction and personalized suggestions
 */

import React, { useState, useRef, useEffect, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  Mic,
  MicOff,
  Send,
  X,
  Lightbulb,
  MessageCircle,
  Sparkles
} from 'lucide-react';
import { cn, generateId, announceToScreenReader } from '../../utils';
import { AIAssistantProps } from '../../types';

const AIAssistant = forwardRef<HTMLDivElement, AIAssistantProps>(
  (
    {
      isActive,
      message = '',
      suggestions = [],
      onMessage,
      onSuggestionClick,
      onClose,
      className,
      testId,
      ...props
    },
    ref
  ) => {
    const [isListening, setIsListening] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [conversationHistory, setConversationHistory] = useState<Array<{
      id: string;
      type: 'user' | 'assistant';
      message: string;
      timestamp: Date;
    }>>([]);

    const inputRef = useRef<HTMLInputElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const recognitionRef = useRef<SpeechRecognition | null>(null);
    const assistantId = useRef(generateId('ai-assistant')).current;

    // Initialize speech recognition
    useEffect(() => {
      if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          setInputValue(transcript);
          setIsListening(false);
          announceToScreenReader(`Voice input received: ${transcript}`);
        };

        recognitionRef.current.onerror = () => {
          setIsListening(false);
          announceToScreenReader('Voice recognition error');
        };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };
      }
    }, []);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [conversationHistory]);

    // Focus input when assistant becomes active
    useEffect(() => {
      if (isActive && inputRef.current) {
        inputRef.current.focus();
      }
    }, [isActive]);

    const handleStartListening = () => {
      if (recognitionRef.current && !isListening) {
        setIsListening(true);
        recognitionRef.current.start();
        announceToScreenReader('Voice recognition started');
      }
    };

    const handleStopListening = () => {
      if (recognitionRef.current && isListening) {
        recognitionRef.current.stop();
        setIsListening(false);
        announceToScreenReader('Voice recognition stopped');
      }
    };

    const handleSendMessage = () => {
      if (inputValue.trim() && onMessage) {
        const userMessage = {
          id: generateId('message'),
          type: 'user' as const,
          message: inputValue.trim(),
          timestamp: new Date(),
        };

        setConversationHistory(prev => [...prev, userMessage]);
        onMessage(inputValue.trim());
        setInputValue('');
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
          const assistantMessage = {
            id: generateId('message'),
            type: 'assistant' as const,
            message: message || 'I understand your question. Let me help you with that.',
            timestamp: new Date(),
          };

          setConversationHistory(prev => [...prev, assistantMessage]);
          setIsTyping(false);
          announceToScreenReader('AI response received');
        }, 1500);
      }
    };

    const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        handleSendMessage();
      }
    };

    const handleSuggestionClick = (suggestion: string) => {
      setInputValue(suggestion);
      if (onSuggestionClick) {
        onSuggestionClick(suggestion);
      }
      announceToScreenReader(`Suggestion selected: ${suggestion}`);
    };

    if (!isActive) return null;

    return (
      <motion.div
        ref={ref}
        id={assistantId}
        className={cn(
          'fixed bottom-4 right-4 w-96 max-w-full bg-white rounded-2xl shadow-2xl border border-gray-200',
          'flex flex-col max-h-[600px] z-50',
          className
        )}
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.9 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        role="dialog"
        aria-labelledby={`${assistantId}-title`}
        aria-describedby={`${assistantId}-description`}
        data-testid={testId}
        {...props}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-full">
              <Bot className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 id={`${assistantId}-title`} className="font-semibold text-gray-900">
                AI Learning Assistant
              </h3>
              <p id={`${assistantId}-description`} className="text-sm text-gray-500">
                Your personalized learning companion
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Close AI Assistant"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-80">
          <AnimatePresence>
            {conversationHistory.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  'flex',
                  msg.type === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                <div
                  className={cn(
                    'max-w-xs px-4 py-2 rounded-2xl',
                    msg.type === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  )}
                >
                  <p className="text-sm">{msg.message}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {msg.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing indicator */}
          <AnimatePresence>
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex justify-start"
              >
                <div className="bg-gray-100 px-4 py-2 rounded-2xl">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions */}
        {suggestions.length > 0 && (
          <div className="px-4 py-2 border-t border-gray-200">
            <div className="flex items-center space-x-2 mb-2">
              <Lightbulb className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-medium text-gray-700">Suggestions</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="px-3 py-1 text-xs bg-blue-50 text-blue-700 rounded-full hover:bg-blue-100 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="flex-1 relative">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about your learning..."
                className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                aria-label="Message input"
              />
            </div>
            <div className="flex items-center space-x-1">
              <button
                onClick={isListening ? handleStopListening : handleStartListening}
                className={cn(
                  'p-2 rounded-full transition-colors',
                  isListening
                    ? 'bg-red-100 text-red-600 hover:bg-red-200'
                    : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                )}
                aria-label={isListening ? 'Stop listening' : 'Start voice input'}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Accessibility: Screen reader announcements */}
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {isListening && 'Voice recognition is active'}
          {isTyping && 'AI is typing a response'}
        </div>
      </motion.div>
    );
  }
);

AIAssistant.displayName = 'AIAssistant';

export default AIAssistant;
