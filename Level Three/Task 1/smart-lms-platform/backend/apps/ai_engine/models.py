"""
AI Engine models for Smart LMS.
"""
from django.db import models
from django.utils import timezone
from django.contrib.auth import get_user_model

User = get_user_model()


class AIProfile(models.Model):
    """
    AI-generated user learning profile.
    """
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='ai_profile_model')
    
    # Learning patterns
    learning_patterns = models.JSONField(default=dict, blank=True)
    skill_assessment = models.JSONField(default=dict, blank=True)
    learning_recommendations = models.JSONField(default=list, blank=True)
    
    # AI predictions
    success_probability = models.FloatField(default=0.0)
    recommended_difficulty = models.CharField(max_length=20, default='medium')
    optimal_learning_time = models.TimeField(blank=True, null=True)
    attention_span = models.DurationField(blank=True, null=True)
    
    # Content preferences (AI-generated)
    preferred_content_types = models.JSONField(default=list, blank=True)
    difficulty_curve = models.JSONField(default=dict, blank=True)
    learning_velocity = models.FloatField(default=1.0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    last_analysis = models.DateTimeField(blank=True, null=True)
    
    class Meta:
        db_table = 'ai_profiles'
        verbose_name = 'AI Profile'
        verbose_name_plural = 'AI Profiles'
    
    def __str__(self):
        return f"AI Profile for {self.user.full_name}"


class LearningRecommendation(models.Model):
    """
    AI-generated learning recommendations.
    """
    RECOMMENDATION_TYPES = [
        ('course', 'Course'),
        ('content', 'Content'),
        ('activity', 'Activity'),
        ('collaboration', 'Collaboration'),
        ('assessment', 'Assessment'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='recommendations')
    recommendation_type = models.CharField(max_length=20, choices=RECOMMENDATION_TYPES)
    title = models.CharField(max_length=200)
    description = models.TextField()
    
    # AI confidence and reasoning
    confidence_score = models.FloatField(default=0.0)
    reasoning = models.TextField(blank=True, null=True)
    ai_model_version = models.CharField(max_length=50, default='v1.0')
    
    # Recommendation data
    target_id = models.PositiveIntegerField(blank=True, null=True)  # ID of recommended item
    priority = models.PositiveIntegerField(default=1)
    estimated_benefit = models.FloatField(default=0.0)
    
    # Status
    is_active = models.BooleanField(default=True)
    is_accepted = models.BooleanField(default=False)
    is_completed = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    accepted_at = models.DateTimeField(blank=True, null=True)
    completed_at = models.DateTimeField(blank=True, null=True)
    
    class Meta:
        db_table = 'learning_recommendations'
        verbose_name = 'Learning Recommendation'
        verbose_name_plural = 'Learning Recommendations'
        ordering = ['-priority', '-confidence_score']
    
    def __str__(self):
        return f"{self.user.full_name} - {self.title}"


class AdaptiveContent(models.Model):
    """
    AI-adapted content based on user learning patterns.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='adaptive_content')
    original_content_id = models.PositiveIntegerField()
    content_type = models.CharField(max_length=50)
    
    # AI adaptations
    difficulty_adjustment = models.FloatField(default=1.0)
    pace_adjustment = models.FloatField(default=1.0)
    content_variations = models.JSONField(default=list, blank=True)
    personalized_examples = models.JSONField(default=list, blank=True)
    
    # Learning effectiveness
    engagement_score = models.FloatField(default=0.0)
    comprehension_score = models.FloatField(default=0.0)
    retention_score = models.FloatField(default=0.0)
    
    # AI metadata
    adaptation_reasoning = models.TextField(blank=True, null=True)
    ai_model_version = models.CharField(max_length=50, default='v1.0')
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'adaptive_content'
        verbose_name = 'Adaptive Content'
        verbose_name_plural = 'Adaptive Content'
        unique_together = ['user', 'original_content_id', 'content_type']
    
    def __str__(self):
        return f"Adaptive Content for {self.user.full_name}"


class AIInsight(models.Model):
    """
    AI-generated insights about user learning.
    """
    INSIGHT_TYPES = [
        ('performance', 'Performance'),
        ('engagement', 'Engagement'),
        ('difficulty', 'Difficulty'),
        ('collaboration', 'Collaboration'),
        ('time_management', 'Time Management'),
        ('learning_style', 'Learning Style'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='ai_insights')
    insight_type = models.CharField(max_length=20, choices=INSIGHT_TYPES)
    title = models.CharField(max_length=200)
    description = models.TextField()
    
    # Insight data
    data_points = models.JSONField(default=dict, blank=True)
    confidence_level = models.FloatField(default=0.0)
    impact_score = models.FloatField(default=0.0)
    
    # Recommendations
    suggested_actions = models.JSONField(default=list, blank=True)
    expected_benefits = models.TextField(blank=True, null=True)
    
    # Status
    is_read = models.BooleanField(default=False)
    is_implemented = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    read_at = models.DateTimeField(blank=True, null=True)
    implemented_at = models.DateTimeField(blank=True, null=True)
    
    class Meta:
        db_table = 'ai_insights'
        verbose_name = 'AI Insight'
        verbose_name_plural = 'AI Insights'
        ordering = ['-impact_score', '-created_at']
    
    def __str__(self):
        return f"{self.user.full_name} - {self.title}"


class LearningPathAI(models.Model):
    """
    AI-generated personalized learning paths.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='ai_learning_paths')
    name = models.CharField(max_length=200)
    description = models.TextField()
    
    # AI-generated content
    learning_objectives = models.JSONField(default=list, blank=True)
    skill_requirements = models.JSONField(default=list, blank=True)
    estimated_duration = models.DurationField()
    difficulty_progression = models.JSONField(default=list, blank=True)
    
    # AI metadata
    ai_generation_reasoning = models.TextField(blank=True, null=True)
    confidence_score = models.FloatField(default=0.0)
    ai_model_version = models.CharField(max_length=50, default='v1.0')
    
    # Learning outcomes
    expected_outcomes = models.JSONField(default=list, blank=True)
    success_metrics = models.JSONField(default=list, blank=True)
    
    # Status
    is_active = models.BooleanField(default=True)
    is_completed = models.BooleanField(default=False)
    completion_rate = models.FloatField(default=0.0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    completed_at = models.DateTimeField(blank=True, null=True)
    
    class Meta:
        db_table = 'learning_path_ai'
        verbose_name = 'AI Learning Path'
        verbose_name_plural = 'AI Learning Paths'
        ordering = ['-created_at']
    
    def __str__(self):
        return f"AI Learning Path for {self.user.full_name} - {self.name}"


class AIAssessment(models.Model):
    """
    AI-generated assessments and quizzes.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='ai_assessments')
    title = models.CharField(max_length=200)
    description = models.TextField()
    
    # Assessment content
    questions = models.JSONField(default=list, blank=True)
    difficulty_level = models.CharField(max_length=20, default='medium')
    time_limit = models.DurationField(blank=True, null=True)
    
    # AI generation
    ai_generation_prompt = models.TextField(blank=True, null=True)
    ai_model_version = models.CharField(max_length=50, default='v1.0')
    generation_confidence = models.FloatField(default=0.0)
    
    # Assessment results
    total_questions = models.PositiveIntegerField(default=0)
    correct_answers = models.PositiveIntegerField(default=0)
    score = models.FloatField(default=0.0)
    time_taken = models.DurationField(blank=True, null=True)
    
    # Status
    is_completed = models.BooleanField(default=False)
    is_graded = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(blank=True, null=True)
    graded_at = models.DateTimeField(blank=True, null=True)
    
    class Meta:
        db_table = 'ai_assessments'
        verbose_name = 'AI Assessment'
        verbose_name_plural = 'AI Assessments'
        ordering = ['-created_at']
    
    def __str__(self):
        return f"AI Assessment for {self.user.full_name} - {self.title}"
