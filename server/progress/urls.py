# video_progress/urls.py
from django.urls import path
from .views import VideoProgressListCreateView, VideoProgressUpdateView

urlpatterns = [
    path('', VideoProgressListCreateView.as_view(), name='video-progress-list-create'),
    path('<int:pk>/', VideoProgressUpdateView.as_view(), name='video-progress-update'),
]
