
const QuizForm = ({ formData, handleChange, handleSubmit, isEditing, onCancel, cources }) => {

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Course Selection */}
      <div className="space-y-1">
        <label htmlFor="course" className="block text-sm font-medium text-gray-700">
          Course <span className="text-red-500">*</span>
        </label>
        <select
          name="course"
          id="course"
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
          value={formData.course || ''}
          onChange={(e) => handleChange('course', e.target.value)}
          required
        >
          <option value="" disabled>Select a course</option>
          {cources.map(course => (
            <option key={course.id} value={course.id}>
              {course.title}
            </option>
          ))}
        </select>
      </div>

      {/* Title */}
      <div className="space-y-1">
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
          Quiz Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
          placeholder="Enter quiz title"
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          required
        />
      </div>

      {/* Description */}
      <div className="space-y-1">
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          id="description"
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
          placeholder="Enter quiz description"
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          rows={3}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Start Date/Time */}
        <div className="space-y-1">
          <label htmlFor="start_time" className="block text-sm font-medium text-gray-700">
            Start Date & Time <span className="text-red-500">*</span>
          </label>
          <input
            type="datetime-local"
            id="start_time"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
            value={formData.start_time}
            onChange={(e) => handleChange('start_time', e.target.value)}
            required
          />
        </div>

        {/* End Date/Time */}
        <div className="space-y-1">
          <label htmlFor="end_time" className="block text-sm font-medium text-gray-700">
            End Date & Time <span className="text-red-500">*</span>
          </label>
          <input
            type="datetime-local"
            id="end_time"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
            value={formData.end_time}
            onChange={(e) => handleChange('end_time', e.target.value)}
            required
          />
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex space-x-3 pt-4">
        <button
          type="submit"
          className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
        >
          {isEditing ? 'Update Quiz' : 'Create Quiz'}
        </button>

        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default QuizForm;