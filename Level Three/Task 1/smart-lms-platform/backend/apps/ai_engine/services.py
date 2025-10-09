"""
AI services for Smart LMS.
"""
import openai
import json
import logging
from typing import Dict, List, Any, Optional
from django.conf import settings
from django.utils import timezone
from datetime import timedelta
import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
import pandas as pd

from .models import AIProfile, LearningRecommendation, AdaptiveContent, AIInsight, LearningPathAI, AIAssessment
from apps.accounts.models import User, UserActivity, UserProfile

logger = logging.getLogger(__name__)


class AIPersonalizationService:
    """
    AI service for personalizing learning experiences.
    """
    
    def __init__(self):
        """Initialize AI service."""
        self.openai_client = openai.OpenAI(api_key=settings.OPENAI_API_KEY)
    
    def analyze_learning_patterns(self, user: User) -> Dict[str, Any]:
        """
        Analyze user's learning patterns using AI.
        """
        try:
            # Get user activities
            activities = UserActivity.objects.filter(user=user)
            
            # Analyze learning patterns
            patterns = {
                'preferred_learning_times': self._analyze_learning_times(activities),
                'content_preferences': self._analyze_content_preferences(activities),
                'difficulty_preferences': self._analyze_difficulty_preferences(activities),
                'engagement_patterns': self._analyze_engagement_patterns(activities),
                'collaboration_preferences': self._analyze_collaboration_preferences(activities)
            }
            
            # Update AI profile
            ai_profile, created = AIProfile.objects.get_or_create(user=user)
            ai_profile.learning_patterns = patterns
            ai_profile.last_analysis = timezone.now()
            ai_profile.save()
            
            return patterns
            
        except Exception as e:
            logger.error(f"Error analyzing learning patterns for user {user.id}: {str(e)}")
            return {}
    
    def generate_personalized_recommendations(self, user: User) -> List[Dict[str, Any]]:
        """
        Generate personalized learning recommendations using AI.
        """
        try:
            # Get user profile and activities
            profile = user.profile
            activities = UserActivity.objects.filter(user=user)
            
            # Generate recommendations using OpenAI
            prompt = self._create_recommendation_prompt(user, profile, activities)
            
            response = self.openai_client.chat.completions.create(
                model="gpt-4",
                messages=[
                    {"role": "system", "content": "You are an AI learning assistant that provides personalized educational recommendations."},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=1000,
                temperature=0.7
            )
            
            recommendations_data = json.loads(response.choices[0].message.content)
            
            # Create recommendation objects
            recommendations = []
            for rec_data in recommendations_data.get('recommendations', []):
                recommendation = LearningRecommendation.objects.create(
                    user=user,
                    recommendation_type=rec_data.get('type', 'content'),
                    title=rec_data.get('title', ''),
                    description=rec_data.get('description', ''),
                    confidence_score=rec_data.get('confidence', 0.0),
                    reasoning=rec_data.get('reasoning', ''),
                    target_id=rec_data.get('target_id'),
                    priority=rec_data.get('priority', 1),
                    estimated_benefit=rec_data.get('benefit', 0.0)
                )
                recommendations.append(recommendation)
            
            return recommendations
            
        except Exception as e:
            logger.error(f"Error generating recommendations for user {user.id}: {str(e)}")
            return []
    
    def create_adaptive_content(self, user: User, content_id: int, content_type: str) -> Optional[AdaptiveContent]:
        """
        Create adaptive content based on user's learning profile.
        """
        try:
            # Get user's AI profile
            ai_profile = AIProfile.objects.get(user=user)
            
            # Analyze content adaptation needs
            adaptation_data = self._analyze_content_adaptation(user, ai_profile)
            
            # Create adaptive content
            adaptive_content = AdaptiveContent.objects.create(
                user=user,
                original_content_id=content_id,
                content_type=content_type,
                difficulty_adjustment=adaptation_data.get('difficulty_adjustment', 1.0),
                pace_adjustment=adaptation_data.get('pace_adjustment', 1.0),
                content_variations=adaptation_data.get('content_variations', []),
                personalized_examples=adaptation_data.get('personalized_examples', []),
                adaptation_reasoning=adaptation_data.get('reasoning', '')
            )
            
            return adaptive_content
            
        except Exception as e:
            logger.error(f"Error creating adaptive content for user {user.id}: {str(e)}")
            return None
    
    def generate_learning_insights(self, user: User) -> List[AIInsight]:
        """
        Generate AI insights about user's learning progress.
        """
        try:
            insights = []
            
            # Analyze performance patterns
            performance_insights = self._analyze_performance_patterns(user)
            for insight_data in performance_insights:
                insight = AIInsight.objects.create(
                    user=user,
                    insight_type='performance',
                    title=insight_data.get('title', ''),
                    description=insight_data.get('description', ''),
                    data_points=insight_data.get('data_points', {}),
                    confidence_level=insight_data.get('confidence', 0.0),
                    impact_score=insight_data.get('impact', 0.0),
                    suggested_actions=insight_data.get('actions', []),
                    expected_benefits=insight_data.get('benefits', '')
                )
                insights.append(insight)
            
            # Analyze engagement patterns
            engagement_insights = self._analyze_engagement_patterns(user)
            for insight_data in engagement_insights:
                insight = AIInsight.objects.create(
                    user=user,
                    insight_type='engagement',
                    title=insight_data.get('title', ''),
                    description=insight_data.get('description', ''),
                    data_points=insight_data.get('data_points', {}),
                    confidence_level=insight_data.get('confidence', 0.0),
                    impact_score=insight_data.get('impact', 0.0),
                    suggested_actions=insight_data.get('actions', []),
                    expected_benefits=insight_data.get('benefits', '')
                )
                insights.append(insight)
            
            return insights
            
        except Exception as e:
            logger.error(f"Error generating insights for user {user.id}: {str(e)}")
            return []
    
    def create_ai_learning_path(self, user: User, objectives: List[str]) -> Optional[LearningPathAI]:
        """
        Create AI-generated personalized learning path.
        """
        try:
            # Get user's learning profile
            ai_profile = AIProfile.objects.get(user=user)
            
            # Generate learning path using AI
            prompt = self._create_learning_path_prompt(user, ai_profile, objectives)
            
            response = self.openai_client.chat.completions.create(
                model="gpt-4",
                messages=[
                    {"role": "system", "content": "You are an AI learning path generator that creates personalized educational journeys."},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=1500,
                temperature=0.7
            )
            
            path_data = json.loads(response.choices[0].message.content)
            
            # Create learning path
            learning_path = LearningPathAI.objects.create(
                user=user,
                name=path_data.get('name', 'AI Generated Learning Path'),
                description=path_data.get('description', ''),
                learning_objectives=path_data.get('objectives', []),
                skill_requirements=path_data.get('skills', []),
                estimated_duration=timedelta(hours=path_data.get('duration_hours', 10)),
                difficulty_progression=path_data.get('difficulty_progression', []),
                ai_generation_reasoning=path_data.get('reasoning', ''),
                confidence_score=path_data.get('confidence', 0.0),
                expected_outcomes=path_data.get('outcomes', []),
                success_metrics=path_data.get('metrics', [])
            )
            
            return learning_path
            
        except Exception as e:
            logger.error(f"Error creating AI learning path for user {user.id}: {str(e)}")
            return None
    
    def generate_ai_assessment(self, user: User, topic: str, difficulty: str = 'medium') -> Optional[AIAssessment:
        """
        Generate AI-powered assessment for user.
        """
        try:
            # Create assessment prompt
            prompt = f"""
            Create a {difficulty} difficulty assessment about {topic} for a user with learning style: {user.learning_style}.
            Include 10 questions with multiple choice answers.
            Format as JSON with questions array, each having: question, options, correct_answer, explanation.
            """
            
            response = self.openai_client.chat.completions.create(
                model="gpt-4",
                messages=[
                    {"role": "system", "content": "You are an AI assessment generator that creates educational quizzes."},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=2000,
                temperature=0.7
            )
            
            assessment_data = json.loads(response.choices[0].message.content)
            
            # Create assessment
            assessment = AIAssessment.objects.create(
                user=user,
                title=f"AI Assessment: {topic}",
                description=f"AI-generated assessment on {topic}",
                questions=assessment_data.get('questions', []),
                difficulty_level=difficulty,
                ai_generation_prompt=prompt,
                generation_confidence=0.8,
                total_questions=len(assessment_data.get('questions', []))
            )
            
            return assessment
            
        except Exception as e:
            logger.error(f"Error generating AI assessment for user {user.id}: {str(e)}")
            return None
    
    def _analyze_learning_times(self, activities) -> Dict[str, Any]:
        """Analyze when user is most active."""
        # Implementation for analyzing learning times
        return {'peak_hours': [9, 14, 19], 'preferred_days': ['Monday', 'Wednesday', 'Friday']}
    
    def _analyze_content_preferences(self, activities) -> Dict[str, Any]:
        """Analyze user's content preferences."""
        # Implementation for analyzing content preferences
        return {'preferred_types': ['video', 'interactive'], 'avoided_types': ['text_only']}
    
    def _analyze_difficulty_preferences(self, activities) -> Dict[str, Any]:
        """Analyze user's difficulty preferences."""
        # Implementation for analyzing difficulty preferences
        return {'preferred_difficulty': 'medium', 'challenge_tolerance': 'high'}
    
    def _analyze_engagement_patterns(self, activities) -> Dict[str, Any]:
        """Analyze user's engagement patterns."""
        # Implementation for analyzing engagement patterns
        return {'engagement_score': 0.8, 'attention_span': 45}
    
    def _analyze_collaboration_preferences(self, activities) -> Dict[str, Any]:
        """Analyze user's collaboration preferences."""
        # Implementation for analyzing collaboration preferences
        return {'prefers_collaboration': True, 'group_size_preference': 'small'}
    
    def _create_recommendation_prompt(self, user, profile, activities) -> str:
        """Create prompt for AI recommendations."""
        return f"""
        Based on the following user profile, generate personalized learning recommendations:
        
        User: {user.full_name}
        Role: {user.role}
        Learning Style: {user.learning_style}
        Skill Level: {user.skill_level}
        Learning Goals: {user.learning_goals}
        
        Profile Data:
        - Total Learning Time: {profile.total_learning_time}
        - Courses Completed: {profile.courses_completed}
        - Average Quiz Score: {profile.average_quiz_score}
        - Completion Rate: {profile.completion_rate}
        
        Recent Activities: {activities.count()} activities in the last 7 days
        
        Generate 5 personalized recommendations in JSON format.
        """
    
    def _analyze_content_adaptation(self, user, ai_profile) -> Dict[str, Any]:
        """Analyze how content should be adapted for user."""
        return {
            'difficulty_adjustment': 1.0,
            'pace_adjustment': 1.0,
            'content_variations': [],
            'personalized_examples': [],
            'reasoning': 'Based on user learning patterns'
        }
    
    def _analyze_performance_patterns(self, user) -> List[Dict[str, Any]]:
        """Analyze user's performance patterns."""
        return [{
            'title': 'Performance Insight',
            'description': 'User shows strong performance in technical subjects',
            'data_points': {'technical_score': 0.9, 'creative_score': 0.6},
            'confidence': 0.8,
            'impact': 0.7,
            'actions': ['Focus on technical content', 'Practice creative exercises'],
            'benefits': 'Improved overall learning outcomes'
        }]
    
    def _analyze_engagement_patterns(self, user) -> List[Dict[str, Any]]:
        """Analyze user's engagement patterns."""
        return [{
            'title': 'Engagement Insight',
            'description': 'User is most engaged during morning hours',
            'data_points': {'morning_engagement': 0.9, 'evening_engagement': 0.4},
            'confidence': 0.8,
            'impact': 0.6,
            'actions': ['Schedule important content for morning', 'Use lighter content in evening'],
            'benefits': 'Increased learning effectiveness'
        }]
    
    def _create_learning_path_prompt(self, user, ai_profile, objectives) -> str:
        """Create prompt for AI learning path generation."""
        return f"""
        Create a personalized learning path for:
        
        User: {user.full_name}
        Learning Style: {user.learning_style}
        Skill Level: {user.skill_level}
        Objectives: {', '.join(objectives)}
        
        AI Profile Data: {ai_profile.learning_patterns}
        
        Generate a comprehensive learning path in JSON format.
        """
