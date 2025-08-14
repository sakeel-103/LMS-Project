from django.shortcuts import render
from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework import status
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.permissions import IsAuthenticated, AllowAny, IsAuthenticatedOrReadOnly
from rest_framework_simplejwt.authentication import JWTAuthentication
from accounts.models import User
from .models import Course, CourseMaterial, Feedback
from .serializers import CourseSerializer, CourseMaterialSerializer, FeedbackSerializer
from accounts.views import IsVerifiedAdminUser

# Feedback ViewSet
class FeedbackViewSet(viewsets.ModelViewSet):
    queryset = Feedback.objects.all()
    serializer_class = FeedbackSerializer
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        user = self.request.user
        if user and user.is_authenticated:
            serializer.save(user_name=user.first_name)
        else:
            serializer.save()
            
    def get_queryset(self):
        querySet = super().get_queryset()
        verified = self.request.query_params.get('verified')
        
        if verified is not None:
            verified_bool = verified.lower() == 'true'
            querySet = querySet.filter(verified=verified_bool)
        
        return querySet


def is_instructor(user) -> bool:
    """Check if user is an instructor with access"""
    return (
        hasattr(user, 'user_type') and 
        str(user.user_type) == str(User.INSTRUCTOR) and
        hasattr(user, 'has_access') and 
        user.has_access
    )


class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.all()  # type: ignore
    serializer_class = CourseSerializer
    authentication_classes = [JWTAuthentication]
    parser_classes = (MultiPartParser, FormParser)
    
    def get_queryset(self):
        querySet = super().get_queryset()
        isPopular = self.request.query_params.get('isPopular', None)
        category = self.request.query_params.get('category', None)
        
        if isPopular is not None:
            popular = isPopular.lower() == 'true'
            querySet = querySet.filter(isPopular=popular)
            
        if category is not None:
            querySet = querySet.filter(category=category)
            
        return querySet

    def get_permissions(self):
        """Allow public access for listing and retrieving, require auth for create/update/delete"""
        if self.action in ['list', 'retrieve', 'set_popular']:
            permission_classes = [AllowAny]
        else:
            permission_classes = [IsAuthenticated]
        return [permission() for permission in permission_classes]

    def create(self, request, *args, **kwargs) -> Response:
        if not is_instructor(request.user):
            return Response(
                {'detail': 'Only instructors can create courses.'}, 
                status=status.HTTP_403_FORBIDDEN
            )
        return super().create(request, *args, **kwargs)

    def update(self, request, *args, **kwargs) -> Response:
        if not is_instructor(request.user) and not IsVerifiedAdminUser:
            return Response(
                {'detail': 'Only instructors can update courses.'}, 
                status=status.HTTP_403_FORBIDDEN
            )
        return super().update(request, *args, **kwargs)

    def destroy(self, request, *args, **kwargs) -> Response:
        if not is_instructor(request.user):
            return Response(
                {'detail': 'Only instructors can delete courses.'}, 
                status=status.HTTP_403_FORBIDDEN
            )
        return super().destroy(request, *args, **kwargs)
    
    
# Course count
class CourseCountViewSet(viewsets.ViewSet):
    permission_classes = [AllowAny]
    
    def list(self, request):
        queryset = Course.objects.all()
        
        return Response({
            'total_course': queryset.count(),
            'popular_course': queryset.filter(isPopular=True).count()
        })

class CourseMaterialViewSet(viewsets.ModelViewSet):
    # Django models automatically have an 'objects' manager
    queryset = CourseMaterial.objects.all()  # type: ignore
    serializer_class = CourseMaterialSerializer
    parser_classes = (MultiPartParser, FormParser)
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        querySet = super().get_queryset()
        courseId = self.request.query_params.get('course')
        
        if courseId is not None:
            querySet = querySet.filter(course=courseId)
            
        return querySet
    
    def get_serializer_context(self):
        """Add request to serializer context for building absolute URLs"""
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

    def create(self, request, *args, **kwargs) -> Response:
        if not is_instructor(request.user):
            return Response(
                {'detail': 'Only instructors can upload materials.'}, 
                status=status.HTTP_403_FORBIDDEN
            )
        return super().create(request, *args, **kwargs)

    def update(self, request, *args, **kwargs) -> Response:
        if not is_instructor(request.user):
            return Response(
                {'detail': 'Only instructors can edit materials.'}, 
                status=status.HTTP_403_FORBIDDEN
            )
        return super().update(request, *args, **kwargs)

    def destroy(self, request, *args, **kwargs) -> Response:
        if not is_instructor(request.user):
            return Response(
                {'detail': 'Only instructors can delete materials.'}, 
                status=status.HTTP_403_FORBIDDEN
            )
        return super().destroy(request, *args, **kwargs)