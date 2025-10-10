/**
 * Optimized AI Assistant Component
 * Performance-optimized with debouncing and memoization
 */

import React, { memo, useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Custom hook for debouncing
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  React.useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

// Memoized message component
const Message = memo(({ message, isUser }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
  >
    <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${isUser
        ? 'bg-blue-600 text-white'
        : 'bg-gray-100 text-gray-900'
      }`}>
      <p className="text-sm">{message}</p>
    </div>
  </motion.div>
));

// Memoized typing indicator
const TypingIndicator = memo(() => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="flex justify-start mb-4"
  >
    <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg">
      <div className="flex space-x-1">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
      </div>
    </div>
  </motion.div>
));

// Memoized suggestion chip
const SuggestionChip = memo(({ suggestion, onClick }) => (
  <button
    onClick={onClick}
    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200 transition-colors"
  >
    {suggestion}
  </button>
));

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI learning assistant. How can I help you today?",
      isUser: false,
      timestamp: new Date()
    }
  ]);

  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [suggestions] = useState([
    "What courses do you recommend?",
    "How can I improve my learning?",
    "What's my progress?",
    "Help me with a specific topic"
  ]);

  // Debounced input for performance
  const debouncedInput = useDebounce(inputValue, 300);

  // Memoized suggestions
  const memoizedSuggestions = useMemo(() => suggestions, [suggestions]);

  // Simulate AI response
  const generateAIResponse = useCallback(async (userMessage) => {
    setIsTyping(true);

    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const responses = [
      "That's a great question! Let me help you with that.",
      "I understand you're looking for guidance. Here's what I recommend:",
      "Based on your learning profile, I suggest focusing on:",
      "Great progress! Here are some next steps:",
      "I can help you with that. Let me provide some insights:"
    ];

    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    const newMessage = {
      id: Date.now(),
      text: randomResponse,
      isUser: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setIsTyping(false);
  }, []);

  // Handle message submission
  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();

    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputValue,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Generate AI response
    await generateAIResponse(inputValue);
  }, [inputValue, generateAIResponse]);

  // Handle suggestion click
  const handleSuggestionClick = useCallback((suggestion) => {
    setInputValue(suggestion);
  }, []);

  // Handle input change with performance optimization
  const handleInputChange = useCallback((e) => {
    setInputValue(e.target.value);
  }, []);

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm border border-gray-200 h-[600px] flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center mr-3">
            <span className="text-white font-semibold">AI</span>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">AI Learning Assistant</h2>
            <p className="text-sm text-gray-500">Powered by advanced AI technology</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <Message
              key={message.id}
              message={message.text}
              isUser={message.isUser}
            />
          ))}
        </AnimatePresence>

        {isTyping && <TypingIndicator />}
      </div>

      {/* Suggestions */}
      {messages.length === 1 && (
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <p className="text-sm text-gray-600 mb-3">Try asking:</p>
          <div className="flex flex-wrap gap-2">
            {memoizedSuggestions.map((suggestion, index) => (
              <SuggestionChip
                key={index}
                suggestion={suggestion}
                onClick={() => handleSuggestionClick(suggestion)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <form onSubmit={handleSubmit} className="flex space-x-3">
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="Ask me anything about your learning..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isTyping}
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isTyping ? 'Sending...' : 'Send'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AIAssistant;
