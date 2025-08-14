import React, { useEffect, useRef, useState } from 'react'
import axios from 'axios'

const VideoWithProgress = ({ material, course }) => {
  const videoRef = useRef(null)
  const [progressPercent, setProgressPercent] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  const handleTimeUpdate = async () => {
    const video = videoRef.current
    if (!video.duration) return

    const watched_seconds = video.currentTime
    const video_duration = video.duration

    if (watched_seconds % 0.01 < 0.1) {
      try {
        await axios.post('/api/v1/video-progress/', {
          video: material.id,
          watched_seconds,
          video_duration,
          course
        })
      } catch (error) {
        console.error('Failed to update progress', error)
      }
    }
  }

  useEffect(() => {
    const fetchCurrentProgress = async () => {
      setIsLoading(true)
      try {
        const { data } = await axios.get(`/api/v1/video-progress/?video=${material?.id}`)
        if (data[0]) {
          const percent = Math.ceil((data[0].watched_seconds / data[0].video_duration) * 100)
          setProgressPercent(percent)
          if (videoRef.current) {
            videoRef.current.currentTime = data[0].watched_seconds
          }
        }
      } catch (error) {
        console.error(error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchCurrentProgress()
  }, [material])

  return (
    <div className="mx-auto bg-white rounded-xl shadow-md overflow-hidden w-50">
      <div className="relative">
        <video
          ref={videoRef}
          width="100%"
          controls
          className="w-full"
          onTimeUpdate={handleTimeUpdate}
          poster={material.thumbnail}
        >
          <source src={material.file} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm font-medium text-gray-700">{progressPercent}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-teal-600 h-2.5 rounded-full"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>

    </div>
  )
}

export default VideoWithProgress