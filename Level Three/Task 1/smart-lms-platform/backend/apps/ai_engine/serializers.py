"""
Serializers for AI Engine app.
"""
from rest_framework import serializers
from .models import AIProfile, LearningRecommendation, AdaptiveContent, AIInsight, LearningPathAI, AIAssessment


class AIProfileSerializer(serializers.ModelSerializer):
    """
    Serializer for AI Profile model.
    """
    user = serializers.StringRelatedField(read_only=True)
    
    class Meta:
        model = AIProfile
        fields = [
            'id', 'user', 'learning_patterns', 'skill_assessment', 'learning_recommendations',
            'success_probability', 'recommended_difficulty', 'optimal_learning_time',
            'attention_span', 'preferred_content_types', 'difficulty_curve',
            'learning_velocity', 'created_at', 'updated_at', 'last_analysis'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'last_analysis']


class LearningRecommendationSerializer(serializers.ModelSerializer):
    """
    Serializer for Learning Recommendation model.
    """
    user = serializers.StringRelatedField(read_only=True)
    recommendation_type_display = serializers.CharField(source='get_recommendation_type_display', read_only=True)
    
    class Meta:
        model = LearningRecommendation
        fields = [
            'id', 'user', 'recommendation_type', 'recommendation_type_display',
            'title', 'description', 'confidence_score', 'reasoning',
            'ai_model_version', 'target_id', 'priority', 'estimated_benefit',
            'is_active', 'is_accepted', 'is_completed', 'created_at',
            'accepted_at', 'completed_at'
        ]
        read_only_fields = ['id', 'created_at', 'accepted_at', 'completed_at']


class AdaptiveContentSerializer(serializers.ModelSerializer):
    """
    Serializer for Adaptive Content model.
    """
    user = serializers.StringRelatedField(read_only=True)
    
    class Meta:
        model = AdaptiveContent
        fields = [
            'id', 'user', 'original_content_id', 'content_type',
            'difficulty_adjustment', 'pace_adjustment', 'content_variations',
            'personalized_examples', 'engagement_score', 'comprehension_score',
            'retention_score', 'adaptation_reasoning', 'ai_model_version',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class AIInsightSerializer(serializers.ModelSerializer):
    """
    Serializer for AI Insight model.
    """
    user = serializers.StringRelatedField(read_only=True)
    insight_type_display = serializers.CharField(source='get_insight_type_display', read_only=True)
    
    class Meta:
        model = AIInsight
        fields = [
            'id', 'user', 'insight_type', 'insight_type_display', 'title',
            'description', 'data_points', 'confidence_level', 'impact_score',
            'suggested_actions', 'expected_benefits', 'is_read', 'is_implemented',
            'created_at', 'read_at', 'implemented_at'
        ]
        read_only_fields = ['id', 'created_at', 'read_at', 'implemented_at']


class LearningPathAISerializer(serializers.ModelSerializer):
    """
    Serializer for AI Learning Path model.
    """
    user = serializers.StringRelatedField(read_only=True)
    
    class Meta:
        model = LearningPathAI
        fields = [
            'id', 'user', 'name', 'description', 'learning_objectives',
            'skill_requirements', 'estimated_duration', 'difficulty_progression',
            'ai_generation_reasoning', 'confidence_score', 'ai_model_version',
            'expected_outcomes', 'success_metrics', 'is_active', 'is_completed',
            'completion_rate', 'created_at', 'updated_at', 'completed_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'completed_at']


class AIAssessmentSerializer(serializers.ModelSerializer):
    """
    Serializer for AI Assessment model.
    """
    user = serializers.StringRelatedField(read_only=True)
    
    class Meta:
        model = AIAssessment
        fields = [
            'id', 'user', 'title', 'description', 'questions', 'difficulty_level',
            'time_limit', 'ai_generation_prompt', 'ai_model_version',
            'generation_confidence', 'total_questions', 'correct_answers',
            'score', 'time_taken', 'is_completed', 'is_graded', 'created_at',
            'completed_at', 'graded_at'
        ]
        read_only_fields = ['id', 'created_at', 'completed_at', 'graded_at']
