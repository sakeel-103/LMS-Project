# video_progress/serializers.py
from rest_framework import serializers
from .models import VideoProgress

class VideoProgressSerializer(serializers.ModelSerializer):
    video_name = serializers.CharField(source="video.name", read_only=True)

    class Meta:
        model = VideoProgress
        fields = ['id', 'student', 'video', 'course', 'video_name', 'watched_seconds', 'video_duration', 'updated_at']
        read_only_fields = ['student', 'updated_at']
