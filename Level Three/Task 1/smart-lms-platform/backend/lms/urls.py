"""
URL configuration for Smart LMS project.
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView, SpectacularRedocView

urlpatterns = [
    # Admin
    path('admin/', admin.site.urls),
    
    # API Documentation
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
    path('api/redoc/', SpectacularRedocView.as_view(url_name='schema'), name='redoc'),
    
    # Authentication
    path('api/auth/', include('apps.accounts.urls')),
    path('accounts/', include('allauth.urls')),
    
    # Core Applications
    path('api/courses/', include('apps.courses.urls')),
    path('api/ai/', include('apps.ai_engine.urls')),
    path('api/analytics/', include('apps.analytics.urls')),
    path('api/collaboration/', include('apps.collaboration.urls')),
    path('api/components/', include('apps.components.urls')),
    path('api/gamification/', include('apps.gamification.urls')),
    path('api/assessments/', include('apps.assessments.urls')),
    path('api/content/', include('apps.content.urls')),
    
    # WebSocket routing
    path('ws/', include('apps.collaboration.routing')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
    
    # Debug toolbar
    if 'debug_toolbar' in settings.INSTALLED_APPS:
        import debug_toolbar
        urlpatterns = [
            path('__debug__/', include(debug_toolbar.urls)),
        ] + urlpatterns
