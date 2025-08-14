import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import Loading from '../../components/Loading'
import VideoWithProgress from '../../components/Student/VideoWithProgress'
import CertificateButton from '../../components/Student/CertificateButton'

const ExploreCourse = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [course, setCourse] = useState({})
  const [materials, setMaterials] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const fetchCourseDetails = async () => {
    setIsLoading(true)
    try {
      const res = await axios.get(`/api/v1/course_class/courses/${id}`)
      if (res.status === 200) {
        setCourse(res.data)
      }
    } catch (error) {
      console.error(error)
      toast.error(error.response?.data?.message || 'Failed to fetch course details')
    } finally {
      setIsLoading(false)
    }
  }

  const fetchCourseMaterials = async () => {
    setIsLoading(true)
    try {
      const res = await axios.get(`/api/v1/course_class/materials/?course=${id}`)
      if (res.status === 200) {
        setMaterials(res.data)
      }
    } catch (error) {
      console.error(error)
      toast.error(error.response?.data?.message || 'Failed to fetch course materials')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchCourseDetails()
    fetchCourseMaterials()
  }, [id])


  if (isLoading) {
    return <Loading />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-100 text-gray-800 px-6 py-10">

      {/* Feedback Message Icon */}
      <div
        className="fixed bottom-24 left-12 z-50 w-14 h-14 cursor-pointer rounded-full bg-teal-600 flex justify-center items-center shadow-md hover:scale-110 transition-transform duration-300"
        onClick={() => navigate(`/student/course-feedback/${id}`)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-white"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      </div>
      <div className="max-w-5xl mx-auto">
        <header className="mb-12 border-2 border-teal-800 bg-white rounded-xl shadow-lg px-10 py-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-teal-600 tracking-tight mb-4">
            {course.title}
          </h1>
          <p className="text-sm font-extrabold text-gray-600 uppercase tracking-wider mb-4">
            {course.category}
          </p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-2 text-sm text-gray-600">
            <span>
              <strong className="text-gray-800">Instructor:</strong> {course.instructor}
            </span>
            <span>
              <strong className="text-gray-800">Level:</strong> {course.level}
            </span>
            <span>
              <strong className="text-gray-800">Duration:</strong> {course.duration} hrs
            </span>
          </div>
        </header>

        <main className="space-y-10">
          {/* Course Overview Section */}
          <section className="bg-white rounded-xl shadow-lg relative">
            <div className="bg-teal-600 rounded-t-lg shadow-md p-4">
              <h2 className="text-xl font-semibold text-white">Course Overview</h2>
            </div>
            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Course Description</h3>
                <p className="text-gray-700 leading-relaxed">{course.course_description}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Prerequisites</h3>
                <ul className="list-disc list-inside space-y-1">
                  {course.prerequisites && course.prerequisites.split(',').map((item, index) => (
                    <li key={index} className="text-gray-700">
                      {item.trim()}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Course Materials Section */}
          {materials.length > 0 && (
            <section className="bg-white rounded-xl shadow-lg">
              <div className="bg-teal-600 rounded-t-lg shadow-md p-4 flex justify-between items-center">
                <h2 className="text-xl font-semibold text-white">Course Materials</h2>
                <div className="ml-auto">
                  <CertificateButton
                    id={id}
                    totalVideo={materials.filter(material => material?.material_type == 'video').length}
                    courseTitle={course?.title}
                  />
                </div>
              </div>

              <div className="p-6 overflow-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-teal-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-teal-600 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-teal-600 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-teal-600 uppercase tracking-wider">Uploaded</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-teal-600 uppercase tracking-wider">Preview</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {materials
                      .filter(material => material.course == id)
                      .map((material) => (
                        <tr key={material.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{material.name}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            {material.material_type === 'note' && material.file && /\.(docx?|DOCX?)$/.test(material.file)
                              ? 'DOCS'
                              : material.material_type === 'presentation' && material.file && /\.(pptx?|PPTX?)$/.test(material.file)
                                ? 'PPT'
                                : material.material_type === 'note'
                                  ? 'NOTE'
                                  : material.material_type === 'presentation'
                                    ? 'PRESENTATION'
                                    : material.material_type === 'pdf'
                                      ? 'PDF'
                                      : material.material_type === 'video'
                                        ? 'VIDEO'
                                        : material.material_type.toUpperCase()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            {new Date(material.created_at || material.uploaded_at).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {material.material_type === 'video' && material.file ? (
                              <VideoWithProgress material={material} course={id} />
                            ) : material.material_type === 'pdf' && material.file ? (
                              <a href={material.file} target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline">View PDF</a>
                            ) : material.material_type === 'note' && material.file ? (
                              /\.(docx?|DOCX?)$/.test(material.file)
                                ? <a href={material.file} target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline">View Docs</a>
                                : /\.(txt|TXT)$/.test(material.file)
                                  ? <a href={material.file} target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline">View Note</a>
                                  : <a href={material.file} target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline">View Note</a>
                            ) : material.material_type === 'presentation' && material.file ? (
                              <a href={material.file} target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline">View Presentation</a>
                            ) : (
                              <span className="text-gray-400 text-xs">No preview available</span>
                            )}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  )
}

export default ExploreCourse