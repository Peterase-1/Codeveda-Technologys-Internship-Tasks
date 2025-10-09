"""
URL patterns for accounts app.
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'users', views.UserViewSet)
router.register(r'profiles', views.UserProfileViewSet)
router.register(r'learning-paths', views.LearningPathViewSet)
router.register(r'activities', views.UserActivityViewSet)
router.register(r'notifications', views.UserNotificationViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('register/', views.UserRegistrationView.as_view(), name='user-registration'),
    path('login/', views.UserLoginView.as_view(), name='user-login'),
    path('logout/', views.UserLogoutView.as_view(), name='user-logout'),
    path('profile/', views.UserProfileDetailView.as_view(), name='user-profile'),
    path('ai-profile/', views.AIProfileView.as_view(), name='ai-profile'),
    path('learning-analytics/', views.LearningAnalyticsView.as_view(), name='learning-analytics'),
    path('notifications/mark-all-read/', views.MarkAllNotificationsReadView.as_view(), name='mark-all-notifications-read'),
]
