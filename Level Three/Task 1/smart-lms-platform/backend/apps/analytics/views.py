"""
Views for analytics app.
"""
from rest_framework import viewsets, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from django.db.models import Avg, Count, Sum, Q
from django.utils import timezone
from datetime import timedelta

from .models import LearningAnalytics, PerformanceMetric, LearningSession, EngagementEvent, LearningPathAnalytics
from .serializers import (
    LearningAnalyticsSerializer, PerformanceMetricSerializer, LearningSessionSerializer,
    EngagementEventSerializer, LearningPathAnalyticsSerializer
)

User = get_user_model()


class LearningAnalyticsViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for Learning Analytics model.
    """
    queryset = LearningAnalytics.objects.none()  # Empty queryset for now
    serializer_class = LearningAnalyticsSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Filter analytics based on user."""
        return LearningAnalytics.objects.filter(user=self.request.user)


class PerformanceMetricViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Performance Metric model.
    """
    queryset = PerformanceMetric.objects.none()  # Empty queryset for now
    serializer_class = PerformanceMetricSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Filter metrics based on user."""
        return PerformanceMetric.objects.filter(user=self.request.user)


class LearningSessionViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Learning Session model.
    """
    queryset = LearningSession.objects.none()  # Empty queryset for now
    serializer_class = LearningSessionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Filter sessions based on user."""
        return LearningSession.objects.filter(user=self.request.user)


class EngagementEventViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for Engagement Event model.
    """
    queryset = EngagementEvent.objects.none()  # Empty queryset for now
    serializer_class = EngagementEventSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Filter events based on user."""
        return EngagementEvent.objects.filter(user=self.request.user)


class LearningPathAnalyticsViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Learning Path Analytics model.
    """
    queryset = LearningPathAnalytics.objects.none()  # Empty queryset for now
    serializer_class = LearningPathAnalyticsSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Filter path analytics based on user."""
        return LearningPathAnalytics.objects.filter(user=self.request.user)


class AnalyticsDashboardView(APIView):
    """
    Analytics dashboard data.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        """Get dashboard analytics for current user."""
        user = request.user
        
        # Get or create analytics record
        analytics, created = LearningAnalytics.objects.get_or_create(user=user)
        
        # Calculate recent activity
        last_week = timezone.now() - timedelta(days=7)
        recent_sessions = LearningSession.objects.filter(
            user=user,
            start_time__gte=last_week
        )
        
        # Learning time this week
        total_learning_time = sum(
            session.duration.total_seconds() if session.duration else 0
            for session in recent_sessions
        )
        
        # Engagement score
        engagement_events = EngagementEvent.objects.filter(
            user=user,
            timestamp__gte=last_week
        )
        engagement_score = min(100, engagement_events.count() / 10 * 100)
        
        # Performance metrics
        recent_quizzes = PerformanceMetric.objects.filter(
            user=user,
            metric_type='quiz_score',
            recorded_at__gte=last_week
        )
        average_quiz_score = recent_quizzes.aggregate(Avg('metric_value'))['metric_value__avg'] or 0
        
        # Learning streaks
        current_streak = user.current_streak
        longest_streak = user.longest_streak
        
        dashboard_data = {
            'total_learning_time': str(timedelta(seconds=int(total_learning_time))),
            'sessions_this_week': recent_sessions.count(),
            'engagement_score': round(engagement_score, 1),
            'average_quiz_score': round(average_quiz_score, 1),
            'current_streak': current_streak,
            'longest_streak': longest_streak,
            'courses_completed': analytics.courses_completed,
            'completion_rate': analytics.completion_rate,
            'retention_rate': analytics.retention_rate,
        }
        
        return Response(dashboard_data)


class UserProgressView(APIView):
    """
    User learning progress data.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        """Get user progress data."""
        user = request.user
        
        # Get learning sessions for the last 30 days
        last_month = timezone.now() - timedelta(days=30)
        sessions = LearningSession.objects.filter(
            user=user,
            start_time__gte=last_month
        ).order_by('start_time')
        
        # Group by date
        daily_progress = {}
        for session in sessions:
            date = session.start_time.date()
            if date not in daily_progress:
                daily_progress[date] = {
                    'date': date,
                    'sessions': 0,
                    'learning_time': 0,
                    'progress': 0
                }
            
            daily_progress[date]['sessions'] += 1
            if session.duration:
                daily_progress[date]['learning_time'] += session.duration.total_seconds()
            daily_progress[date]['progress'] += session.progress_delta
        
        # Convert to list and format
        progress_data = list(daily_progress.values())
        for item in progress_data:
            item['learning_time'] = str(timedelta(seconds=int(item['learning_time'])))
            item['date'] = item['date'].isoformat()
        
        return Response({
            'daily_progress': progress_data,
            'total_sessions': sessions.count(),
            'total_learning_time': str(timedelta(seconds=sum(
                session.duration.total_seconds() if session.duration else 0
                for session in sessions
            )))
        })


class LearningInsightsView(APIView):
    """
    AI-powered learning insights.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        """Get learning insights for user."""
        user = request.user
        
        # Analyze learning patterns
        analytics = LearningAnalytics.objects.filter(user=user).first()
        if not analytics:
            return Response({'insights': []})
        
        insights = []
        
        # Learning time insights
        if analytics.total_learning_time.total_seconds() > 0:
            avg_session_time = analytics.total_learning_time.total_seconds() / max(analytics.sessions_completed, 1)
            if avg_session_time > 3600:  # More than 1 hour
                insights.append({
                    'type': 'learning_time',
                    'title': 'Long Learning Sessions',
                    'description': 'You tend to have long, focused learning sessions. This is great for deep learning!',
                    'recommendation': 'Consider taking short breaks every 45 minutes to maintain focus.'
                })
        
        # Performance insights
        if analytics.average_quiz_score > 0:
            if analytics.average_quiz_score >= 80:
                insights.append({
                    'type': 'performance',
                    'title': 'Excellent Performance',
                    'description': f'Your average quiz score is {analytics.average_quiz_score:.1f}%. Keep up the great work!',
                    'recommendation': 'Consider taking on more challenging content to continue growing.'
                })
            elif analytics.average_quiz_score < 60:
                insights.append({
                    'type': 'performance',
                    'title': 'Room for Improvement',
                    'description': f'Your average quiz score is {analytics.average_quiz_score:.1f}%.',
                    'recommendation': 'Try reviewing the material before taking quizzes, or ask for help when needed.'
                })
        
        # Engagement insights
        if analytics.engagement_score > 0:
            if analytics.engagement_score >= 80:
                insights.append({
                    'type': 'engagement',
                    'title': 'High Engagement',
                    'description': 'You show excellent engagement with the learning material.',
                    'recommendation': 'Your active learning approach is working well!'
                })
            elif analytics.engagement_score < 50:
                insights.append({
                    'type': 'engagement',
                    'title': 'Low Engagement',
                    'description': 'Your engagement with the material could be improved.',
                    'recommendation': 'Try different learning methods or take breaks to maintain interest.'
                })
        
        return Response({'insights': insights})


class PerformanceReportView(APIView):
    """
    Detailed performance report.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        """Get detailed performance report."""
        user = request.user
        
        # Get performance metrics
        metrics = PerformanceMetric.objects.filter(user=user)
        
        # Group by metric type
        metric_groups = {}
        for metric in metrics:
            if metric.metric_type not in metric_groups:
                metric_groups[metric.metric_type] = []
            metric_groups[metric.metric_type].append(metric.metric_value)
        
        # Calculate statistics
        report = {}
        for metric_type, values in metric_groups.items():
            report[metric_type] = {
                'count': len(values),
                'average': sum(values) / len(values),
                'min': min(values),
                'max': max(values),
                'latest': values[-1] if values else 0
            }
        
        # Learning sessions summary
        sessions = LearningSession.objects.filter(user=user)
        session_summary = {
            'total_sessions': sessions.count(),
            'completed_sessions': sessions.filter(completion_status='completed').count(),
            'average_duration': sessions.aggregate(Avg('duration'))['duration__avg'],
            'total_learning_time': sum(
                session.duration.total_seconds() if session.duration else 0
                for session in sessions
            )
        }
        
        return Response({
            'performance_metrics': report,
            'session_summary': session_summary,
            'generated_at': timezone.now().isoformat()
        })
