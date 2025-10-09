"""
Serializers for accounts app.
"""
from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password
from django.contrib.auth import authenticate
from .models import User, UserProfile, LearningPath, UserActivity, UserNotification


class UserSerializer(serializers.ModelSerializer):
    """
    Serializer for User model.
    """
    full_name = serializers.ReadOnlyField()
    
    class Meta:
        model = User
        fields = [
            'id', 'username', 'email', 'first_name', 'last_name', 'full_name',
            'role', 'bio', 'avatar', 'date_of_birth', 'phone_number',
            'learning_style', 'preferred_language', 'timezone',
            'ai_profile', 'learning_goals', 'skill_level',
            'total_points', 'current_streak', 'longest_streak',
            'created_at', 'updated_at', 'last_login_ip'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'last_login_ip']


class UserRegistrationSerializer(serializers.ModelSerializer):
    """
    Serializer for user registration.
    """
    password = serializers.CharField(write_only=True, validators=[validate_password])
    password_confirm = serializers.CharField(write_only=True)
    
    class Meta:
        model = User
        fields = [
            'username', 'email', 'first_name', 'last_name', 'password',
            'password_confirm', 'role', 'learning_style', 'skill_level',
            'learning_goals'
        ]
    
    def validate(self, attrs):
        """Validate password confirmation."""
        if attrs['password'] != attrs['password_confirm']:
            raise serializers.ValidationError("Passwords don't match")
        return attrs
    
    def create(self, validated_data):
        """Create new user."""
        validated_data.pop('password_confirm')
        password = validated_data.pop('password')
        user = User.objects.create_user(**validated_data)
        user.set_password(password)
        user.save()
        return user


class UserProfileSerializer(serializers.ModelSerializer):
    """
    Serializer for UserProfile model.
    """
    user = UserSerializer(read_only=True)
    
    class Meta:
        model = UserProfile
        fields = [
            'id', 'user', 'total_learning_time', 'courses_completed',
            'certificates_earned', 'average_quiz_score', 'completion_rate',
            'engagement_score', 'difficulty_preference', 'pace_preference',
            'content_preferences', 'profile_visibility',
            'learning_analytics_shared', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class LearningPathSerializer(serializers.ModelSerializer):
    """
    Serializer for LearningPath model.
    """
    user = UserSerializer(read_only=True)
    
    class Meta:
        model = LearningPath
        fields = [
            'id', 'user', 'name', 'description', 'ai_generated',
            'difficulty_level', 'estimated_duration', 'objectives',
            'skills_to_develop', 'is_active', 'progress_percentage',
            'current_step', 'created_at', 'updated_at', 'completed_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class UserActivitySerializer(serializers.ModelSerializer):
    """
    Serializer for UserActivity model.
    """
    user = UserSerializer(read_only=True)
    activity_type_display = serializers.CharField(source='get_activity_type_display', read_only=True)
    
    class Meta:
        model = UserActivity
        fields = [
            'id', 'user', 'activity_type', 'activity_type_display',
            'description', 'course_id', 'lesson_id', 'quiz_id',
            'metadata', 'duration', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']


class UserNotificationSerializer(serializers.ModelSerializer):
    """
    Serializer for UserNotification model.
    """
    user = UserSerializer(read_only=True)
    notification_type_display = serializers.CharField(source='get_notification_type_display', read_only=True)
    
    class Meta:
        model = UserNotification
        fields = [
            'id', 'user', 'notification_type', 'notification_type_display',
            'title', 'message', 'action_url', 'action_text',
            'is_read', 'is_important', 'created_at', 'read_at'
        ]
        read_only_fields = ['id', 'created_at']


class AIProfileSerializer(serializers.Serializer):
    """
    Serializer for AI profile data.
    """
    learning_patterns = serializers.JSONField()
    skill_assessment = serializers.JSONField()
    learning_recommendations = serializers.JSONField()
    difficulty_preference = serializers.CharField()
    pace_preference = serializers.CharField()
    content_preferences = serializers.ListField(child=serializers.CharField())


class LearningAnalyticsSerializer(serializers.Serializer):
    """
    Serializer for learning analytics data.
    """
    total_activities = serializers.IntegerField()
    recent_activities = serializers.IntegerField()
    current_streak = serializers.IntegerField()
    longest_streak = serializers.IntegerField()
    average_quiz_score = serializers.FloatField()
    completion_rate = serializers.FloatField()
    engagement_score = serializers.FloatField()
    total_points = serializers.IntegerField()
    learning_time = serializers.CharField()
    courses_completed = serializers.IntegerField()
    certificates_earned = serializers.IntegerField()
