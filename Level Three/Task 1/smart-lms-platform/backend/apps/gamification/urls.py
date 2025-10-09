"""
URL patterns for gamification app.
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'achievements', views.AchievementViewSet)
router.register(r'leaderboards', views.LeaderboardViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('points/', views.UserPointsView.as_view(), name='user-points'),
    path('streak/', views.UserStreakView.as_view(), name='user-streak'),
]
