"""
User models for Smart LMS.
"""
from django.contrib.auth.models import AbstractUser
from django.db import models
from django.utils import timezone


class User(AbstractUser):
    """
    Extended user model with learning-specific fields.
    """
    ROLE_CHOICES = [
        ('student', 'Student'),
        ('instructor', 'Instructor'),
        ('admin', 'Administrator'),
        ('parent', 'Parent'),
    ]
    
    LEARNING_STYLE_CHOICES = [
        ('visual', 'Visual'),
        ('auditory', 'Auditory'),
        ('kinesthetic', 'Kinesthetic'),
        ('reading', 'Reading/Writing'),
    ]
    
    # Basic profile information
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='student')
    bio = models.TextField(blank=True, null=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True)
    date_of_birth = models.DateField(blank=True, null=True)
    phone_number = models.CharField(max_length=20, blank=True, null=True)
    
    # Learning preferences
    learning_style = models.CharField(
        max_length=20, 
        choices=LEARNING_STYLE_CHOICES, 
        default='visual'
    )
    preferred_language = models.CharField(max_length=10, default='en')
    timezone = models.CharField(max_length=50, default='UTC')
    
    # AI-powered personalization
    ai_profile = models.JSONField(default=dict, blank=True)
    learning_goals = models.TextField(blank=True, null=True)
    skill_level = models.CharField(max_length=20, default='beginner')
    
    # Gamification
    total_points = models.PositiveIntegerField(default=0)
    current_streak = models.PositiveIntegerField(default=0)
    longest_streak = models.PositiveIntegerField(default=0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    last_login_ip = models.GenericIPAddressField(blank=True, null=True)
    
    class Meta:
        db_table = 'users'
        verbose_name = 'User'
        verbose_name_plural = 'Users'
    
    def __str__(self):
        return f"{self.get_full_name()} ({self.email})"
    
    @property
    def full_name(self):
        return f"{self.first_name} {self.last_name}".strip()
    
    def update_ai_profile(self, data):
        """Update AI-powered user profile."""
        self.ai_profile.update(data)
        self.save(update_fields=['ai_profile'])


class UserProfile(models.Model):
    """
    Extended user profile with learning analytics.
    """
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    
    # Learning analytics
    total_learning_time = models.DurationField(default=timezone.timedelta)
    courses_completed = models.PositiveIntegerField(default=0)
    certificates_earned = models.PositiveIntegerField(default=0)
    
    # Performance metrics
    average_quiz_score = models.FloatField(default=0.0)
    completion_rate = models.FloatField(default=0.0)
    engagement_score = models.FloatField(default=0.0)
    
    # Learning preferences (AI-generated)
    difficulty_preference = models.CharField(max_length=20, default='medium')
    pace_preference = models.CharField(max_length=20, default='normal')
    content_preferences = models.JSONField(default=list, blank=True)
    
    # Social learning
    study_groups = models.ManyToManyField('self', blank=True, symmetrical=False)
    mentors = models.ManyToManyField('self', blank=True, symmetrical=False)
    
    # Privacy settings
    profile_visibility = models.CharField(max_length=20, default='public')
    learning_analytics_shared = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'user_profiles'
        verbose_name = 'User Profile'
        verbose_name_plural = 'User Profiles'
    
    def __str__(self):
        return f"{self.user.full_name} Profile"


class LearningPath(models.Model):
    """
    AI-generated personalized learning paths.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='learning_paths')
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True, null=True)
    
    # AI-generated content
    ai_generated = models.BooleanField(default=False)
    difficulty_level = models.CharField(max_length=20, default='beginner')
    estimated_duration = models.DurationField()
    
    # Learning objectives
    objectives = models.JSONField(default=list, blank=True)
    skills_to_develop = models.JSONField(default=list, blank=True)
    
    # Progress tracking
    is_active = models.BooleanField(default=True)
    progress_percentage = models.FloatField(default=0.0)
    current_step = models.PositiveIntegerField(default=0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    completed_at = models.DateTimeField(blank=True, null=True)
    
    class Meta:
        db_table = 'learning_paths'
        verbose_name = 'Learning Path'
        verbose_name_plural = 'Learning Paths'
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.full_name} - {self.name}"


class UserActivity(models.Model):
    """
    Track user learning activities for analytics.
    """
    ACTIVITY_TYPES = [
        ('login', 'Login'),
        ('course_start', 'Course Started'),
        ('course_complete', 'Course Completed'),
        ('quiz_taken', 'Quiz Taken'),
        ('content_viewed', 'Content Viewed'),
        ('collaboration', 'Collaboration'),
        ('achievement', 'Achievement Earned'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='activities')
    activity_type = models.CharField(max_length=20, choices=ACTIVITY_TYPES)
    description = models.TextField()
    
    # Context data
    course_id = models.PositiveIntegerField(blank=True, null=True)
    lesson_id = models.PositiveIntegerField(blank=True, null=True)
    quiz_id = models.PositiveIntegerField(blank=True, null=True)
    
    # Metadata
    metadata = models.JSONField(default=dict, blank=True)
    duration = models.DurationField(blank=True, null=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'user_activities'
        verbose_name = 'User Activity'
        verbose_name_plural = 'User Activities'
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.full_name} - {self.get_activity_type_display()}"


class UserNotification(models.Model):
    """
    User notifications and alerts.
    """
    NOTIFICATION_TYPES = [
        ('achievement', 'Achievement'),
        ('course_update', 'Course Update'),
        ('deadline', 'Deadline Reminder'),
        ('collaboration', 'Collaboration'),
        ('ai_insight', 'AI Insight'),
        ('system', 'System'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notifications')
    notification_type = models.CharField(max_length=20, choices=NOTIFICATION_TYPES)
    title = models.CharField(max_length=200)
    message = models.TextField()
    
    # Action data
    action_url = models.URLField(blank=True, null=True)
    action_text = models.CharField(max_length=100, blank=True, null=True)
    
    # Status
    is_read = models.BooleanField(default=False)
    is_important = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    read_at = models.DateTimeField(blank=True, null=True)
    
    class Meta:
        db_table = 'user_notifications'
        verbose_name = 'User Notification'
        verbose_name_plural = 'User Notifications'
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.full_name} - {self.title}"
    
    def mark_as_read(self):
        """Mark notification as read."""
        self.is_read = True
        self.read_at = timezone.now()
        self.save(update_fields=['is_read', 'read_at'])
