"""
URL patterns for AI Engine app.
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'profiles', views.AIProfileViewSet)
router.register(r'recommendations', views.LearningRecommendationViewSet)
router.register(r'adaptive-content', views.AdaptiveContentViewSet)
router.register(r'insights', views.AIInsightViewSet)
router.register(r'learning-paths', views.LearningPathAIViewSet)
router.register(r'assessments', views.AIAssessmentViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('analyze-patterns/', views.AnalyzeLearningPatternsView.as_view(), name='analyze-patterns'),
    path('generate-recommendations/', views.GenerateRecommendationsView.as_view(), name='generate-recommendations'),
    path('create-adaptive-content/', views.CreateAdaptiveContentView.as_view(), name='create-adaptive-content'),
    path('generate-insights/', views.GenerateInsightsView.as_view(), name='generate-insights'),
    path('create-learning-path/', views.CreateLearningPathView.as_view(), name='create-learning-path'),
    path('generate-assessment/', views.GenerateAssessmentView.as_view(), name='generate-assessment'),
]
