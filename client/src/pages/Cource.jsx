import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import HeaderSection from "../components/Courses/HeaderSection";
import CategoryFilters from "../components/Courses/CategoryFilters";
import CourseSections from "../components/Courses/CourseSections";
import DevelopmentSection from "../components/courses/DevelopmentSection";
import AIMLSection from "../components/Courses/AIMLSection";
import TestimonialsSection from "../components/courses/TestimonialsSection";
import AssessmentPortal from "../components/Courses/AssessmentPortal";
import axios from 'axios';
import { toast } from 'react-toastify';
import BannerSection from '../components/Courses/BannerSection';

const CoursePage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filteredCourses, setFilteredCourses] = useState([])
  const [isLoading, setIsLoading] = useState(true);
  const [currentTagline, setCurrentTagline] = useState(0);
  const [courses, setCourses] = useState([]);

  const [liveCourses, setLiveCourses] = useState([])

  const navigate = useNavigate();
  const taglines = [
    'Elevate your skills with immersive learning',
    'Master coding with expert-led courses',
    'Unlock your potential with TrackAdemy',
  ];

  const categories = [
    'All',
    'Data Structures',
    'Web Development',
    'Machine Learning',
    'Mobile Development',
    'Cloud Computing',
  ];

  const fetchCourses = async () => {
    try {
      const res = await axios.get('/api/v1/course_class/courses/');
      if (res.status != 200) {
        toast.error('Failed to fetch cource.')
        return
      }
      setCourses(res.data);
    } catch (error) {
      console.error(error)
      toast.error(error?.response?.data?.detail || 'Failed to fetch cources.')
    }
  };
  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    const taglineInterval = setInterval(() => {
      setCurrentTagline((prev) => (prev + 1) % taglines.length);
    }, 5000);
    return () => {
      clearTimeout(timer);
      clearInterval(taglineInterval);
    };
  }, []);

  useEffect(() => {
    const filtered = selectedCategory === 'All' ? courses : courses.filter((course) => course.category === selectedCategory);
    setFilteredCourses(filtered)
  }, [selectedCategory, courses])

  useEffect(() => {
    if (!Array.isArray(filteredCourses)) {
      setLiveCourses([])
      return
    }

    const live = filteredCourses?.filter((course) => course.schedule && course.schedule.type === 'Live');

    setLiveCourses(live)
  }, [filteredCourses])

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 pt-6 w-full overflow-x-hidden">
      <HeaderSection
        currentTagline={currentTagline}
        taglines={taglines}
      />

      <div className="px-2 sm:px-6 py-8 max-w-7xl mx-auto w-full no-horizontal-scroll">
        <CategoryFilters
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          categories={categories}
        />

        <CourseSections
          isLoading={isLoading}
          filteredCourses={filteredCourses}
          liveCourses={liveCourses}
        />

        <BannerSection navigate={navigate} />

        <DevelopmentSection navigate={navigate} />

        <AIMLSection navigate={navigate} />

        <TestimonialsSection />

        <AssessmentPortal navigate={navigate} />
      </div>
    </div>
  );
};

export default CoursePage;