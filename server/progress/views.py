# video_progress/views.py
from rest_framework import generics, permissions
from .models import VideoProgress
from .serializers import VideoProgressSerializer
from rest_framework.response import Response
from rest_framework import status

class VideoProgressListCreateView(generics.ListCreateAPIView):
    serializer_class = VideoProgressSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        querySet = VideoProgress.objects.filter(student=self.request.user)
        videoId = self.request.query_params.get('video', None)
        courseId = self.request.query_params.get('course', None)
        
        if videoId is not None:
            querySet = querySet.filter(video=videoId)
            
        if courseId is not None:
            querySet = querySet.filter(course=courseId)
            
        return querySet

    def perform_create(self, serializer):
        video = serializer.validated_data['video']
        course = serializer.validated_data['course']
        new_watched_seconds = serializer.validated_data['watched_seconds']
        new_video_duration = serializer.validated_data['video_duration']

        try:
            progress = VideoProgress.objects.get(student=self.request.user, video=video)

            if new_watched_seconds > progress.watched_seconds:
                progress.watched_seconds = new_watched_seconds
                progress.video_duration = max(progress.video_duration, new_video_duration)  # keep highest duration
                progress.save()

        except VideoProgress.DoesNotExist:
            VideoProgress.objects.create(
                student=self.request.user,
                video=video,
                course=course,
                watched_seconds=new_watched_seconds,
                video_duration=new_video_duration
            )



class VideoProgressUpdateView(generics.UpdateAPIView):
    queryset = VideoProgress.objects.all()
    serializer_class = VideoProgressSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_update(self, serializer):
        serializer.save(student=self.request.user)
