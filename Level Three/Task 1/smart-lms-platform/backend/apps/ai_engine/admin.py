from django.contrib import admin
from .models import AIProfile, LearningRecommendation, AdaptiveContent, AIInsight, LearningPathAI, AIAssessment


@admin.register(AIProfile)
class AIProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'success_probability', 'recommended_difficulty', 'learning_velocity', 'last_analysis')
    list_filter = ('recommended_difficulty', 'last_analysis')
    search_fields = ('user__email', 'user__first_name', 'user__last_name')
    readonly_fields = ('created_at', 'updated_at', 'last_analysis')


@admin.register(LearningRecommendation)
class LearningRecommendationAdmin(admin.ModelAdmin):
    list_display = ('user', 'title', 'recommendation_type', 'confidence_score', 'priority', 'is_active', 'is_accepted')
    list_filter = ('recommendation_type', 'is_active', 'is_accepted', 'is_completed', 'created_at')
    search_fields = ('user__email', 'title', 'description')
    readonly_fields = ('created_at', 'accepted_at', 'completed_at')


@admin.register(AdaptiveContent)
class AdaptiveContentAdmin(admin.ModelAdmin):
    list_display = ('user', 'content_type', 'original_content_id', 'difficulty_adjustment', 'engagement_score', 'created_at')
    list_filter = ('content_type', 'created_at')
    search_fields = ('user__email', 'adaptation_reasoning')
    readonly_fields = ('created_at', 'updated_at')


@admin.register(AIInsight)
class AIInsightAdmin(admin.ModelAdmin):
    list_display = ('user', 'insight_type', 'title', 'confidence_level', 'impact_score', 'is_read', 'is_implemented')
    list_filter = ('insight_type', 'is_read', 'is_implemented', 'created_at')
    search_fields = ('user__email', 'title', 'description')
    readonly_fields = ('created_at', 'read_at', 'implemented_at')


@admin.register(LearningPathAI)
class LearningPathAIAdmin(admin.ModelAdmin):
    list_display = ('user', 'name', 'estimated_duration', 'confidence_score', 'is_active', 'is_completed', 'completion_rate')
    list_filter = ('is_active', 'is_completed', 'created_at')
    search_fields = ('user__email', 'name', 'description')
    readonly_fields = ('created_at', 'updated_at', 'completed_at')


@admin.register(AIAssessment)
class AIAssessmentAdmin(admin.ModelAdmin):
    list_display = ('user', 'title', 'difficulty_level', 'total_questions', 'score', 'is_completed', 'is_graded')
    list_filter = ('difficulty_level', 'is_completed', 'is_graded', 'created_at')
    search_fields = ('user__email', 'title', 'description')
    readonly_fields = ('created_at', 'completed_at', 'graded_at')
