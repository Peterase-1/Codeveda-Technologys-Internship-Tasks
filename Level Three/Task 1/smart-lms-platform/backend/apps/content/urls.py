"""
URL patterns for content app.
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'content', views.ContentViewSet)
router.register(r'media', views.MediaViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('upload/', views.UploadContentView.as_view(), name='upload-content'),
    path('search/', views.SearchContentView.as_view(), name='search-content'),
]
