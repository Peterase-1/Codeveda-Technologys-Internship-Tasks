"""
Views for accounts app.
"""
from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.tokens import default_token_generator
from django.utils.http import urlsafe_base64_encode, urlsafe_base64_decode
from django.utils.encoding import force_bytes, force_str
from django.core.mail import send_mail
from django.conf import settings
from django.db.models import Q, Count, Avg
from django.utils import timezone
from datetime import timedelta

from .models import User, UserProfile, LearningPath, UserActivity, UserNotification
from .serializers import (
    UserSerializer, UserProfileSerializer, LearningPathSerializer,
    UserActivitySerializer, UserNotificationSerializer, UserRegistrationSerializer,
    AIProfileSerializer, LearningAnalyticsSerializer
)


class UserViewSet(viewsets.ModelViewSet):
    """
    ViewSet for User model.
    """
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Filter users based on role and permissions."""
        user = self.request.user
        if user.role == 'admin':
            return User.objects.all()
        elif user.role == 'instructor':
            return User.objects.filter(role__in=['student', 'parent'])
        else:
            return User.objects.filter(id=user.id)
    
    @action(detail=False, methods=['get'])
    def me(self, request):
        """Get current user information."""
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'])
    def update_learning_style(self, request, pk=None):
        """Update user's learning style preference."""
        user = self.get_object()
        learning_style = request.data.get('learning_style')
        
        if learning_style in dict(User.LEARNING_STYLE_CHOICES):
            user.learning_style = learning_style
            user.save(update_fields=['learning_style'])
            
            # Log activity
            UserActivity.objects.create(
                user=user,
                activity_type='profile_update',
                description=f'Updated learning style to {learning_style}',
                metadata={'learning_style': learning_style}
            )
            
            return Response({'message': 'Learning style updated successfully'})
        
        return Response(
            {'error': 'Invalid learning style'}, 
            status=status.HTTP_400_BAD_REQUEST
        )


class UserProfileViewSet(viewsets.ModelViewSet):
    """
    ViewSet for UserProfile model.
    """
    queryset = UserProfile.objects.all()
    serializer_class = UserProfileSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Filter profiles based on user permissions."""
        user = self.request.user
        if user.role == 'admin':
            return UserProfile.objects.all()
        elif user.role == 'instructor':
            return UserProfile.objects.filter(
                user__role__in=['student', 'parent']
            )
        else:
            return UserProfile.objects.filter(user=user)


class LearningPathViewSet(viewsets.ModelViewSet):
    """
    ViewSet for LearningPath model.
    """
    queryset = LearningPath.objects.all()
    serializer_class = LearningPathSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Filter learning paths based on user."""
        return LearningPath.objects.filter(user=self.request.user)
    
    @action(detail=True, methods=['post'])
    def update_progress(self, request, pk=None):
        """Update learning path progress."""
        learning_path = self.get_object()
        progress = request.data.get('progress', 0)
        step = request.data.get('step', 0)
        
        learning_path.progress_percentage = min(100, max(0, progress))
        learning_path.current_step = step
        
        if progress >= 100:
            learning_path.completed_at = timezone.now()
            learning_path.is_active = False
        
        learning_path.save()
        
        # Log activity
        UserActivity.objects.create(
            user=learning_path.user,
            activity_type='learning_path_progress',
            description=f'Updated progress for {learning_path.name}',
            metadata={
                'learning_path_id': learning_path.id,
                'progress': progress,
                'step': step
            }
        )
        
        return Response({'message': 'Progress updated successfully'})


class UserActivityViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for UserActivity model (read-only).
    """
    queryset = UserActivity.objects.all()
    serializer_class = UserActivitySerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Filter activities based on user."""
        return UserActivity.objects.filter(user=self.request.user)


class UserNotificationViewSet(viewsets.ModelViewSet):
    """
    ViewSet for UserNotification model.
    """
    queryset = UserNotification.objects.all()
    serializer_class = UserNotificationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Filter notifications based on user."""
        return UserNotification.objects.filter(user=self.request.user)
    
    @action(detail=True, methods=['post'])
    def mark_as_read(self, request, pk=None):
        """Mark notification as read."""
        notification = self.get_object()
        notification.mark_as_read()
        return Response({'message': 'Notification marked as read'})
    
    @action(detail=False, methods=['post'])
    def mark_all_read(self, request):
        """Mark all notifications as read."""
        UserNotification.objects.filter(
            user=request.user,
            is_read=False
        ).update(is_read=True, read_at=timezone.now())
        
        return Response({'message': 'All notifications marked as read'})


class UserRegistrationView(APIView):
    """
    User registration endpoint.
    """
    permission_classes = [permissions.AllowAny]
    
    def post(self, request):
        """Register a new user."""
        serializer = UserRegistrationSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            
            # Create user profile
            UserProfile.objects.create(user=user)
            
            # Log activity
            UserActivity.objects.create(
                user=user,
                activity_type='registration',
                description='User registered successfully'
            )
            
            return Response(
                {'message': 'User registered successfully'},
                status=status.HTTP_201_CREATED
            )
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UserLoginView(APIView):
    """
    User login endpoint.
    """
    permission_classes = [permissions.AllowAny]
    
    def post(self, request):
        """Authenticate user and create session."""
        email = request.data.get('email')
        password = request.data.get('password')
        
        if not email or not password:
            return Response(
                {'error': 'Email and password required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        user = authenticate(request, username=email, password=password)
        if user:
            login(request, user)
            
            # Update last login IP
            user.last_login_ip = self.get_client_ip(request)
            user.save(update_fields=['last_login_ip'])
            
            # Log activity
            UserActivity.objects.create(
                user=user,
                activity_type='login',
                description='User logged in successfully'
            )
            
            return Response({
                'message': 'Login successful',
                'user': UserSerializer(user).data
            })
        
        return Response(
            {'error': 'Invalid credentials'},
            status=status.HTTP_401_UNAUTHORIZED
        )
    
    def get_client_ip(self, request):
        """Get client IP address."""
        x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            ip = x_forwarded_for.split(',')[0]
        else:
            ip = request.META.get('REMOTE_ADDR')
        return ip


class UserLogoutView(APIView):
    """
    User logout endpoint.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request):
        """Logout user and destroy session."""
        user = request.user
        
        # Log activity
        UserActivity.objects.create(
            user=user,
            activity_type='logout',
            description='User logged out successfully'
        )
        
        logout(request)
        return Response({'message': 'Logout successful'})


class UserProfileDetailView(APIView):
    """
    Get and update user profile.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        """Get current user profile."""
        profile, created = UserProfile.objects.get_or_create(user=request.user)
        serializer = UserProfileSerializer(profile)
        return Response(serializer.data)
    
    def put(self, request):
        """Update user profile."""
        profile, created = UserProfile.objects.get_or_create(user=request.user)
        serializer = UserProfileSerializer(profile, data=request.data, partial=True)
        
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class AIProfileView(APIView):
    """
    AI-powered user profile management.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        """Get AI-generated user profile."""
        user = request.user
        ai_profile = user.ai_profile
        
        return Response({
            'ai_profile': ai_profile,
            'learning_style': user.learning_style,
            'skill_level': user.skill_level,
            'learning_goals': user.learning_goals
        })
    
    def post(self, request):
        """Update AI profile based on learning data."""
        user = request.user
        ai_data = request.data.get('ai_data', {})
        
        user.update_ai_profile(ai_data)
        
        # Log activity
        UserActivity.objects.create(
            user=user,
            activity_type='ai_profile_update',
            description='AI profile updated based on learning data',
            metadata=ai_data
        )
        
        return Response({'message': 'AI profile updated successfully'})


class LearningAnalyticsView(APIView):
    """
    Learning analytics for user.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        """Get learning analytics for current user."""
        user = request.user
        profile = user.profile
        
        # Calculate analytics
        total_activities = UserActivity.objects.filter(user=user).count()
        recent_activities = UserActivity.objects.filter(
            user=user,
            created_at__gte=timezone.now() - timedelta(days=7)
        ).count()
        
        # Learning streak
        current_streak = user.current_streak
        longest_streak = user.longest_streak
        
        # Performance metrics
        avg_quiz_score = profile.average_quiz_score
        completion_rate = profile.completion_rate
        engagement_score = profile.engagement_score
        
        analytics_data = {
            'total_activities': total_activities,
            'recent_activities': recent_activities,
            'current_streak': current_streak,
            'longest_streak': longest_streak,
            'average_quiz_score': avg_quiz_score,
            'completion_rate': completion_rate,
            'engagement_score': engagement_score,
            'total_points': user.total_points,
            'learning_time': str(profile.total_learning_time),
            'courses_completed': profile.courses_completed,
            'certificates_earned': profile.certificates_earned
        }
        
        return Response(analytics_data)


class MarkAllNotificationsReadView(APIView):
    """
    Mark all notifications as read.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request):
        """Mark all user notifications as read."""
        UserNotification.objects.filter(
            user=request.user,
            is_read=False
        ).update(is_read=True, read_at=timezone.now())
        
        return Response({'message': 'All notifications marked as read'})
