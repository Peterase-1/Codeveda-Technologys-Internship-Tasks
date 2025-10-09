"""
Views for courses app.
"""
from rest_framework import viewsets, permissions
from rest_framework.views import APIView
from rest_framework.response import Response


class CourseViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for Course model.
    """
    permission_classes = [permissions.IsAuthenticated]
    queryset = []  # Empty queryset for now
    
    def get_queryset(self):
        """Return courses for current user."""
        return []


class LessonViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for Lesson model.
    """
    permission_classes = [permissions.IsAuthenticated]
    queryset = []  # Empty queryset for now
    
    def get_queryset(self):
        """Return lessons for current user."""
        return []


class ModuleViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for Module model.
    """
    permission_classes = [permissions.IsAuthenticated]
    queryset = []  # Empty queryset for now
    
    def get_queryset(self):
        """Return modules for current user."""
        return []


class EnrollCourseView(APIView):
    """
    Enroll user in a course.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request):
        """Enroll user in course."""
        return Response({'message': 'Course enrollment functionality'})


class CourseProgressView(APIView):
    """
    Get course progress for user.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        """Get course progress."""
        return Response({'message': 'Course progress functionality'})
