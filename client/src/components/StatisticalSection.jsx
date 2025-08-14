import React from 'react'
import { Monitor, User, GraduationCap, BadgeCheck } from "lucide-react";

const StatisticalSection = ({ studentCnt, instructorCnt, courseCnt, popularCourseCnt }) => {

  return (
    <div>
      <section className="container mx-auto py-16 text-center bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Our Impact</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto px-4">
          {[
            {
              icon: <Monitor className="text-teal-600 w-10 h-10" />,
              value: courseCnt,
              label: "Online Courses",
              bg: "bg-green-100",
            },
            {
              icon: <User className="text-teal-600 w-10 h-10" />,
              value: instructorCnt,
              label: "Expert Tutors",
              bg: "bg-blue-100",
            },
            {
              icon: <GraduationCap className="text-teal-600 w-10 h-10" />,
              value: studentCnt,
              label: "Online Students",
              bg: "bg-purple-100",
            },
            {
              icon: <BadgeCheck className="text-teal-600 w-10 h-10" />,
              value: popularCourseCnt,
              label: "Popular Courses",
              bg: "bg-teal-100",
            },
          ].map((stat, index) => {
            return (
              <div
                key={index}
                className={`${stat.bg} flex items-center gap-4 p-6 rounded-lg shadow-sm transform transition-all duration-300 hover:-translate-y-1`}
              >
                {stat.icon}
                <div className="text-left">
                  <h4 className="text-2xl font-bold text-gray-800">
                    {stat.value}
                  </h4>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  )
}

export default StatisticalSection