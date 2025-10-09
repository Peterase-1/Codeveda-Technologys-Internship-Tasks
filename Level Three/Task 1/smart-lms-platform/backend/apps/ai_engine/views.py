"""
Views for AI Engine app.
"""
from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth import get_user_model
from django.utils import timezone

from .models import AIProfile, LearningRecommendation, AdaptiveContent, AIInsight, LearningPathAI, AIAssessment
from .serializers import (
    AIProfileSerializer, LearningRecommendationSerializer, AdaptiveContentSerializer,
    AIInsightSerializer, LearningPathAISerializer, AIAssessmentSerializer
)
from .services import AIPersonalizationService

User = get_user_model()


class AIProfileViewSet(viewsets.ModelViewSet):
    """
    ViewSet for AI Profile model.
    """
    queryset = AIProfile.objects.none()  # Empty queryset for now
    serializer_class = AIProfileSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Filter AI profiles based on user."""
        return AIProfile.objects.filter(user=self.request.user)


class LearningRecommendationViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Learning Recommendation model.
    """
    queryset = LearningRecommendation.objects.none()  # Empty queryset for now
    serializer_class = LearningRecommendationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Filter recommendations based on user."""
        return LearningRecommendation.objects.filter(user=self.request.user)
    
    @action(detail=True, methods=['post'])
    def accept(self, request, pk=None):
        """Accept a learning recommendation."""
        recommendation = self.get_object()
        recommendation.is_accepted = True
        recommendation.accepted_at = timezone.now()
        recommendation.save()
        return Response({'message': 'Recommendation accepted'})
    
    @action(detail=True, methods=['post'])
    def complete(self, request, pk=None):
        """Mark recommendation as completed."""
        recommendation = self.get_object()
        recommendation.is_completed = True
        recommendation.completed_at = timezone.now()
        recommendation.save()
        return Response({'message': 'Recommendation completed'})


class AdaptiveContentViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Adaptive Content model.
    """
    queryset = AdaptiveContent.objects.none()  # Empty queryset for now
    serializer_class = AdaptiveContentSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Filter adaptive content based on user."""
        return AdaptiveContent.objects.filter(user=self.request.user)


class AIInsightViewSet(viewsets.ModelViewSet):
    """
    ViewSet for AI Insight model.
    """
    queryset = AIInsight.objects.none()  # Empty queryset for now
    serializer_class = AIInsightSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Filter insights based on user."""
        return AIInsight.objects.filter(user=self.request.user)
    
    @action(detail=True, methods=['post'])
    def mark_as_read(self, request, pk=None):
        """Mark insight as read."""
        insight = self.get_object()
        insight.is_read = True
        insight.read_at = timezone.now()
        insight.save()
        return Response({'message': 'Insight marked as read'})
    
    @action(detail=True, methods=['post'])
    def implement(self, request, pk=None):
        """Mark insight as implemented."""
        insight = self.get_object()
        insight.is_implemented = True
        insight.implemented_at = timezone.now()
        insight.save()
        return Response({'message': 'Insight implemented'})


class LearningPathAIViewSet(viewsets.ModelViewSet):
    """
    ViewSet for AI Learning Path model.
    """
    queryset = LearningPathAI.objects.none()  # Empty queryset for now
    serializer_class = LearningPathAISerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Filter learning paths based on user."""
        return LearningPathAI.objects.filter(user=self.request.user)


class AIAssessmentViewSet(viewsets.ModelViewSet):
    """
    ViewSet for AI Assessment model.
    """
    queryset = AIAssessment.objects.none()  # Empty queryset for now
    serializer_class = AIAssessmentSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Filter assessments based on user."""
        return AIAssessment.objects.filter(user=self.request.user)


class AnalyzeLearningPatternsView(APIView):
    """
    Analyze user's learning patterns using AI.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request):
        """Analyze learning patterns for current user."""
        ai_service = AIPersonalizationService()
        patterns = ai_service.analyze_learning_patterns(request.user)
        
        return Response({
            'message': 'Learning patterns analyzed successfully',
            'patterns': patterns
        })


class GenerateRecommendationsView(APIView):
    """
    Generate personalized learning recommendations.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request):
        """Generate recommendations for current user."""
        ai_service = AIPersonalizationService()
        recommendations = ai_service.generate_personalized_recommendations(request.user)
        
        serializer = LearningRecommendationSerializer(recommendations, many=True)
        return Response({
            'message': 'Recommendations generated successfully',
            'recommendations': serializer.data
        })


class CreateAdaptiveContentView(APIView):
    """
    Create adaptive content for user.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request):
        """Create adaptive content."""
        content_id = request.data.get('content_id')
        content_type = request.data.get('content_type')
        
        if not content_id or not content_type:
            return Response(
                {'error': 'content_id and content_type are required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        ai_service = AIPersonalizationService()
        adaptive_content = ai_service.create_adaptive_content(
            request.user, content_id, content_type
        )
        
        if adaptive_content:
            serializer = AdaptiveContentSerializer(adaptive_content)
            return Response({
                'message': 'Adaptive content created successfully',
                'adaptive_content': serializer.data
            })
        
        return Response(
            {'error': 'Failed to create adaptive content'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


class GenerateInsightsView(APIView):
    """
    Generate AI insights for user.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request):
        """Generate insights for current user."""
        ai_service = AIPersonalizationService()
        insights = ai_service.generate_learning_insights(request.user)
        
        serializer = AIInsightSerializer(insights, many=True)
        return Response({
            'message': 'Insights generated successfully',
            'insights': serializer.data
        })


class CreateLearningPathView(APIView):
    """
    Create AI-generated learning path.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request):
        """Create learning path for user."""
        objectives = request.data.get('objectives', [])
        
        if not objectives:
            return Response(
                {'error': 'objectives are required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        ai_service = AIPersonalizationService()
        learning_path = ai_service.create_ai_learning_path(request.user, objectives)
        
        if learning_path:
            serializer = LearningPathAISerializer(learning_path)
            return Response({
                'message': 'Learning path created successfully',
                'learning_path': serializer.data
            })
        
        return Response(
            {'error': 'Failed to create learning path'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


class GenerateAssessmentView(APIView):
    """
    Generate AI assessment for user.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request):
        """Generate assessment for user."""
        topic = request.data.get('topic')
        difficulty = request.data.get('difficulty', 'medium')
        
        if not topic:
            return Response(
                {'error': 'topic is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        ai_service = AIPersonalizationService()
        assessment = ai_service.generate_ai_assessment(request.user, topic, difficulty)
        
        if assessment:
            serializer = AIAssessmentSerializer(assessment)
            return Response({
                'message': 'Assessment generated successfully',
                'assessment': serializer.data
            })
        
        return Response(
            {'error': 'Failed to generate assessment'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
