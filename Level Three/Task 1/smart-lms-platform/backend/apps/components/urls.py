"""
URL patterns for components app.
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'components', views.ComponentViewSet)
router.register(r'stories', views.StoryViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('documentation/', views.ComponentDocumentationView.as_view(), name='component-documentation'),
    path('accessibility/', views.AccessibilityGuideView.as_view(), name='accessibility-guide'),
]
