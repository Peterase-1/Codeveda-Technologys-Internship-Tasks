"""
Analytics models for Smart LMS.
"""
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone

User = get_user_model()


class LearningAnalytics(models.Model):
    """
    Learning analytics data for users.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='learning_analytics')
    
    # Learning metrics
    total_learning_time = models.DurationField(default=timezone.timedelta)
    sessions_completed = models.PositiveIntegerField(default=0)
    courses_started = models.PositiveIntegerField(default=0)
    courses_completed = models.PositiveIntegerField(default=0)
    
    # Performance metrics
    average_quiz_score = models.FloatField(default=0.0)
    completion_rate = models.FloatField(default=0.0)
    engagement_score = models.FloatField(default=0.0)
    retention_rate = models.FloatField(default=0.0)
    
    # Learning patterns
    preferred_learning_times = models.JSONField(default=list, blank=True)
    most_productive_days = models.JSONField(default=list, blank=True)
    learning_velocity = models.FloatField(default=1.0)
    attention_span = models.DurationField(blank=True, null=True)
    
    # AI insights
    ai_recommendations_accepted = models.PositiveIntegerField(default=0)
    ai_insights_implemented = models.PositiveIntegerField(default=0)
    personalized_content_views = models.PositiveIntegerField(default=0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    last_calculated = models.DateTimeField(blank=True, null=True)
    
    class Meta:
        db_table = 'learning_analytics'
        verbose_name = 'Learning Analytics'
        verbose_name_plural = 'Learning Analytics'
    
    def __str__(self):
        return f"Analytics for {self.user.full_name}"


class PerformanceMetric(models.Model):
    """
    Individual performance metrics.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='performance_metrics')
    metric_type = models.CharField(max_length=50)
    metric_value = models.FloatField()
    metric_unit = models.CharField(max_length=20, blank=True, null=True)
    
    # Context
    course_id = models.PositiveIntegerField(blank=True, null=True)
    lesson_id = models.PositiveIntegerField(blank=True, null=True)
    assessment_id = models.PositiveIntegerField(blank=True, null=True)
    
    # Metadata
    metadata = models.JSONField(default=dict, blank=True)
    
    # Timestamps
    recorded_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'performance_metrics'
        verbose_name = 'Performance Metric'
        verbose_name_plural = 'Performance Metrics'
        ordering = ['-recorded_at']
    
    def __str__(self):
        return f"{self.user.full_name} - {self.metric_type}: {self.metric_value}"


class LearningSession(models.Model):
    """
    Individual learning sessions.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='learning_sessions')
    
    # Session details
    session_type = models.CharField(max_length=50)  # course, quiz, reading, video, etc.
    content_id = models.PositiveIntegerField()
    content_title = models.CharField(max_length=200)
    
    # Duration and engagement
    start_time = models.DateTimeField()
    end_time = models.DateTimeField(blank=True, null=True)
    duration = models.DurationField(blank=True, null=True)
    engagement_score = models.FloatField(default=0.0)
    
    # Progress
    progress_start = models.FloatField(default=0.0)
    progress_end = models.FloatField(default=0.0)
    progress_delta = models.FloatField(default=0.0)
    
    # Performance
    quiz_score = models.FloatField(blank=True, null=True)
    completion_status = models.CharField(max_length=20, default='incomplete')
    
    # Context
    device_type = models.CharField(max_length=20, blank=True, null=True)
    browser = models.CharField(max_length=50, blank=True, null=True)
    location = models.CharField(max_length=100, blank=True, null=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'learning_sessions'
        verbose_name = 'Learning Session'
        verbose_name_plural = 'Learning Sessions'
        ordering = ['-start_time']
    
    def __str__(self):
        return f"{self.user.full_name} - {self.session_type} - {self.content_title}"


class EngagementEvent(models.Model):
    """
    User engagement events for analytics.
    """
    EVENT_TYPES = [
        ('click', 'Click'),
        ('scroll', 'Scroll'),
        ('hover', 'Hover'),
        ('focus', 'Focus'),
        ('blur', 'Blur'),
        ('play', 'Play'),
        ('pause', 'Pause'),
        ('complete', 'Complete'),
        ('abandon', 'Abandon'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='engagement_events')
    session = models.ForeignKey(LearningSession, on_delete=models.CASCADE, related_name='events')
    
    # Event details
    event_type = models.CharField(max_length=20, choices=EVENT_TYPES)
    element_id = models.CharField(max_length=100, blank=True, null=True)
    element_type = models.CharField(max_length=50, blank=True, null=True)
    
    # Timing
    timestamp = models.DateTimeField(auto_now_add=True)
    time_on_page = models.DurationField(blank=True, null=True)
    
    # Context
    page_url = models.URLField(blank=True, null=True)
    scroll_position = models.PositiveIntegerField(blank=True, null=True)
    viewport_size = models.CharField(max_length=20, blank=True, null=True)
    
    # Metadata
    metadata = models.JSONField(default=dict, blank=True)
    
    class Meta:
        db_table = 'engagement_events'
        verbose_name = 'Engagement Event'
        verbose_name_plural = 'Engagement Events'
        ordering = ['-timestamp']
    
    def __str__(self):
        return f"{self.user.full_name} - {self.event_type} - {self.timestamp}"


class LearningPathAnalytics(models.Model):
    """
    Analytics for learning paths.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='path_analytics')
    path_id = models.PositiveIntegerField()
    path_name = models.CharField(max_length=200)
    
    # Progress metrics
    total_steps = models.PositiveIntegerField(default=0)
    completed_steps = models.PositiveIntegerField(default=0)
    current_step = models.PositiveIntegerField(default=0)
    progress_percentage = models.FloatField(default=0.0)
    
    # Time metrics
    time_spent = models.DurationField(default=timezone.timedelta)
    estimated_time = models.DurationField(blank=True, null=True)
    time_efficiency = models.FloatField(default=0.0)
    
    # Performance metrics
    average_step_score = models.FloatField(default=0.0)
    difficulty_rating = models.FloatField(default=0.0)
    satisfaction_rating = models.FloatField(default=0.0)
    
    # Status
    status = models.CharField(max_length=20, default='active')
    started_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(blank=True, null=True)
    last_accessed = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'learning_path_analytics'
        verbose_name = 'Learning Path Analytics'
        verbose_name_plural = 'Learning Path Analytics'
        ordering = ['-started_at']
    
    def __str__(self):
        return f"{self.user.full_name} - {self.path_name} ({self.progress_percentage}%)"
