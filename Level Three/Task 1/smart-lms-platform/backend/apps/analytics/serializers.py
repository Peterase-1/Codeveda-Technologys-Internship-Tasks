"""
Serializers for analytics app.
"""
from rest_framework import serializers
from .models import LearningAnalytics, PerformanceMetric, LearningSession, EngagementEvent, LearningPathAnalytics


class LearningAnalyticsSerializer(serializers.ModelSerializer):
    """
    Serializer for Learning Analytics model.
    """
    user = serializers.StringRelatedField(read_only=True)
    
    class Meta:
        model = LearningAnalytics
        fields = [
            'id', 'user', 'total_learning_time', 'sessions_completed',
            'courses_started', 'courses_completed', 'average_quiz_score',
            'completion_rate', 'engagement_score', 'retention_rate',
            'preferred_learning_times', 'most_productive_days',
            'learning_velocity', 'attention_span', 'ai_recommendations_accepted',
            'ai_insights_implemented', 'personalized_content_views',
            'created_at', 'updated_at', 'last_calculated'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'last_calculated']


class PerformanceMetricSerializer(serializers.ModelSerializer):
    """
    Serializer for Performance Metric model.
    """
    user = serializers.StringRelatedField(read_only=True)
    
    class Meta:
        model = PerformanceMetric
        fields = [
            'id', 'user', 'metric_type', 'metric_value', 'metric_unit',
            'course_id', 'lesson_id', 'assessment_id', 'metadata',
            'recorded_at'
        ]
        read_only_fields = ['id', 'recorded_at']


class LearningSessionSerializer(serializers.ModelSerializer):
    """
    Serializer for Learning Session model.
    """
    user = serializers.StringRelatedField(read_only=True)
    
    class Meta:
        model = LearningSession
        fields = [
            'id', 'user', 'session_type', 'content_id', 'content_title',
            'start_time', 'end_time', 'duration', 'engagement_score',
            'progress_start', 'progress_end', 'progress_delta',
            'quiz_score', 'completion_status', 'device_type',
            'browser', 'location', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']


class EngagementEventSerializer(serializers.ModelSerializer):
    """
    Serializer for Engagement Event model.
    """
    user = serializers.StringRelatedField(read_only=True)
    session = LearningSessionSerializer(read_only=True)
    event_type_display = serializers.CharField(source='get_event_type_display', read_only=True)
    
    class Meta:
        model = EngagementEvent
        fields = [
            'id', 'user', 'session', 'event_type', 'event_type_display',
            'element_id', 'element_type', 'timestamp', 'time_on_page',
            'page_url', 'scroll_position', 'viewport_size', 'metadata'
        ]
        read_only_fields = ['id', 'timestamp']


class LearningPathAnalyticsSerializer(serializers.ModelSerializer):
    """
    Serializer for Learning Path Analytics model.
    """
    user = serializers.StringRelatedField(read_only=True)
    
    class Meta:
        model = LearningPathAnalytics
        fields = [
            'id', 'user', 'path_id', 'path_name', 'total_steps',
            'completed_steps', 'current_step', 'progress_percentage',
            'time_spent', 'estimated_time', 'time_efficiency',
            'average_step_score', 'difficulty_rating', 'satisfaction_rating',
            'status', 'started_at', 'completed_at', 'last_accessed'
        ]
        read_only_fields = ['id', 'started_at', 'completed_at', 'last_accessed']
