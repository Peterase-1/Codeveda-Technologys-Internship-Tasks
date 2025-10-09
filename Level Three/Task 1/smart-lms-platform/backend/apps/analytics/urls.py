"""
URL patterns for analytics app.
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'learning-analytics', views.LearningAnalyticsViewSet)
router.register(r'performance-metrics', views.PerformanceMetricViewSet)
router.register(r'learning-sessions', views.LearningSessionViewSet)
router.register(r'engagement-events', views.EngagementEventViewSet)
router.register(r'path-analytics', views.LearningPathAnalyticsViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('dashboard/', views.AnalyticsDashboardView.as_view(), name='analytics-dashboard'),
    path('user-progress/', views.UserProgressView.as_view(), name='user-progress'),
    path('learning-insights/', views.LearningInsightsView.as_view(), name='learning-insights'),
    path('performance-report/', views.PerformanceReportView.as_view(), name='performance-report'),
]
