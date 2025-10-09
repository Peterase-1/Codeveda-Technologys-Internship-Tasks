"""
URL patterns for assessments app.
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'assessments', views.AssessmentViewSet)
router.register(r'questions', views.QuestionViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('submit/', views.SubmitAssessmentView.as_view(), name='submit-assessment'),
    path('results/', views.AssessmentResultsView.as_view(), name='assessment-results'),
]
