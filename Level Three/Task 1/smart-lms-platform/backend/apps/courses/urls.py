"""
URL patterns for courses app.
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'courses', views.CourseViewSet)
router.register(r'lessons', views.LessonViewSet)
router.register(r'modules', views.ModuleViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('enroll/', views.EnrollCourseView.as_view(), name='enroll-course'),
    path('progress/', views.CourseProgressView.as_view(), name='course-progress'),
]
