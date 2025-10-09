"""
URL configuration for Smart LMS project - Basic Configuration
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    # Admin
    path('admin/', admin.site.urls),
    
    # API endpoints
    path('api/auth/', include('apps.accounts.urls')),
    path('api/courses/', include('apps.courses.urls')),
    path('api/ai/', include('apps.ai_engine.urls')),
    path('api/analytics/', include('apps.analytics.urls')),
    path('api/components/', include('apps.components.urls')),
    path('api/gamification/', include('apps.gamification.urls')),
    path('api/assessments/', include('apps.assessments.urls')),
    path('api/content/', include('apps.content.urls')),
    
    # Django Allauth
    path('accounts/', include('allauth.urls')),
    
    # API Root
    path('api/', include('rest_framework.urls')),
]

# Serve media files in development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
