import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const UploadMaterials = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [materials, setMaterials] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [currentUploadType, setCurrentUploadType] = useState(null);

  const fetchCourses = async () => {
    try {
      const res = await axios.get('/api/v1/course_class/courses/');
      if (res.status === 200) {
        setCourses(res.data);
      } else {
        toast.error('Failed to fetch courses');
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to fetch courses');
    }
  };

  const fetchMaterials = async () => {
    if (!selectedCourseId) return;

    try {
      const res = await axios.get(`/api/v1/course_class/materials?course=${selectedCourseId}`);
      if (res.status === 200) {
        setMaterials(res.data);
      }
    } catch (err) {
      console.error('Failed to fetch materials:', err);
      toast.error('Failed to fetch materials');
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    if (selectedCourseId) {
      fetchMaterials();
    }
  }, [selectedCourseId]);

  const handleUpload = async (e, type) => {
    if (!selectedCourseId) {
      toast.error('Please select a course first');
      return;
    }

    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    setCurrentUploadType(type);

    // Determine backend material_type based on file extension
    const ext = file.name.split('.').pop().toLowerCase();
    let materialType = type;
    if (type === 'text' && ext === 'txt') {
      materialType = 'note';
    } else if (type === 'notes' && (ext === 'doc' || ext === 'docx')) {
      materialType = 'note';
    } else if (type === 'notes' && (ext === 'ppt' || ext === 'pptx')) {
      materialType = 'presentation';
    } else if (type === 'pdf' && ext === 'pdf') {
      materialType = 'pdf';
    } else if (type === 'video') {
      materialType = 'video';
    }

    try {
      const formData = new FormData();
      formData.append('name', file.name);
      formData.append('file', file);
      formData.append('material_type', materialType);
      formData.append('course', selectedCourseId);

      await axios.post('/api/v1/course_class/materials/', formData);

      toast.success('File uploaded successfully!');
      fetchMaterials();
    } catch (error) {
      console.error('Upload error:', error);
      if (error.response) {
        const errors = error.response.data;
        Object.keys(errors).forEach(key => {
          toast.error(`${key}: ${errors[key].join(', ')}`);
        });
      } else {
        toast.error('Failed to upload file');
      }
    } finally {
      setIsUploading(false);
      setCurrentUploadType(null);
      e.target.value = '';
    }
  };

  // Add this function
  const handleDelete = async (materialId) => {
    if (!window.confirm('Are you sure you want to delete this material?')) return;
    try {
      await axios.delete(`/api/v1/course_class/materials/${materialId}/`);
      toast.success('Material deleted successfully!');
      fetchMaterials();
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Failed to delete material');
    }
  };

  const uploadOptions = [
    { type: 'video', label: 'Video', accept: 'video/*', icon: videoIcon },
    { type: 'pdf', label: 'Pdf', accept: '.pdf', icon: pdfIcon },
    { type: 'text', label: 'Txt', accept: '.txt,', icon: docIcon },
    { type: 'notes', label: 'Notes', accept: '.doc,.docx,.pptx,.ppt', icon: docIcon },
  ];

  return (
    <div className="sm:mx-0 md:mx-18  p-6">
      <div className='bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100'>
        {/* Header with gradient background */}
        <div className="bg-teal-600 text-white p-6">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold">Upload Cource Materials</h1>
          </div>
          <p className="text-blue-100 mt-2">Upload the materials for the specific cources</p>
        </div>

        {/* Select Course */}
        <div className="mb-6 p-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Select Course</label>
          <select
            value={selectedCourseId}
            onChange={(e) => setSelectedCourseId(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
            disabled={isUploading}
          >
            <option value="">-- Select a Course --</option>
            {courses.length > 0 ? (
              courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))
            ) : (
              <option disabled>No courses available</option>
            )}
          </select>
        </div>

        {/* Upload Material Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 p-6">
          {uploadOptions.map(({ type, label, accept, icon }) => (
            <div
              key={type}
              className={`border-2 border-dashed rounded-lg p-4 cursor-pointer hover:border-teal-400 transition-colors ${selectedCourseId && !isUploading ? 'border-teal-400' : 'border-gray-300'
                }`}
            >
              <label className="flex flex-col items-center justify-center h-full cursor-pointer">
                <input
                  type="file"
                  accept={accept}
                  onChange={(e) => handleUpload(e, type)}
                  className="hidden"
                  disabled={!selectedCourseId || isUploading}
                  multiple={false}
                />
                <div className={`${selectedCourseId && !isUploading ? 'text-teal-600' : 'text-gray-400'} mb-2`}>
                  {icon}
                </div>
                <span className={`font-medium text-center ${selectedCourseId && !isUploading ? 'text-gray-800' : 'text-gray-400'}`}>
                  {label}
                  {isUploading && type === currentUploadType && (
                    <span className="block text-sm text-teal-600 mt-1">Uploading...</span>
                  )}
                </span>
              </label>
            </div>
          ))}
        </div>

        {/* Materials List */}
        {materials.length > 0 && (
          <div className="mt-8 p-6">
            <h3 className="text-lg font-semibold mb-4">Course Materials</h3>
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Uploaded</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Preview</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {materials
                    .filter((material) => String(material.course) === String(selectedCourseId))
                    .map((material) => (
                      <tr key={material.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{material.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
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
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(material.created_at || material.uploaded_at).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {material.material_type === 'video' && material.file ? (
                            <video width="180" controls>
                              <source src={material.file} type="video/mp4" />
                              Your browser does not support the video tag.
                            </video>
                          ) : material.material_type === 'pdf' && material.file ? (
                            <a href={material.file} target="_blank" rel="noopener noreferrer" className="text-teal-600 underline">View PDF</a>
                          ) : material.material_type === 'note' && material.file ? (
                            /\.(docx?|DOCX?)$/.test(material.file)
                              ? <a href={material.file} target="_blank" rel="noopener noreferrer" className="text-teal-600 underline">View Docs</a>
                              : /\.(txt|TXT)$/.test(material.file)
                              ? <a href={material.file} target="_blank" rel="noopener noreferrer" className="text-teal-600 underline">View Note</a>
                              : <a href={material.file} target="_blank" rel="noopener noreferrer" className="text-teal-600 underline">View Note</a>
                          ) : material.material_type === 'presentation' && material.file ? (
                            <a href={material.file} target="_blank" rel="noopener noreferrer" className="text-teal-600 underline">View Presentation</a>
                          ) : (
                            <span className="text-gray-400 text-xs">No preview</span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={() => handleDelete(material.id)}
                            className="text-red-600 hover:text-red-800 font-semibold px-2 py-1 rounded"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Icons (keep the same as in your original code)
const videoIcon = (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);
const pdfIcon = (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
  </svg>
);
const docIcon = (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

export default UploadMaterials;