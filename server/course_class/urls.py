from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    CourseViewSet,
    CourseMaterialViewSet,
    FeedbackViewSet,
    CourseCountViewSet
)

router = DefaultRouter()
router.register(r'courses', CourseViewSet, basename='courses')
router.register(r'feedback', FeedbackViewSet, basename='feedback')
router.register(r'materials', CourseMaterialViewSet, basename='course_materials')
router.register(r'course-count', CourseCountViewSet, basename='course-count')

urlpatterns = [
    path('', include(router.urls)),
]