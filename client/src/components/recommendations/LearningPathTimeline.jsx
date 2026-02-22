import React from "react";
import { CheckCircle2, Circle, BookOpen } from "lucide-react";
import Card from "../common/Card";

const LearningPathTimeline = ({ courses = [] }) => {
  if (!courses || courses.length === 0) {
    return (
      <Card glass className="text-center py-10">
        <p className="text-purple-200">
          No learning path generated yet.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-6 relative">
      {courses.map((course, index) => (
        <div key={course._id || index} className="relative">
          
          {/* Timeline Connector Line */}
          {index !== courses.length - 1 && (
            <div className="absolute left-3 top-10 h-full w-0.5 bg-white/20"></div>
          )}

          <Card glass hover className="ml-8">
            <div className="flex items-start space-x-4 relative">

              {/* Timeline Icon */}
              <div className="absolute -left-8 top-1">
                {course.completed ? (
                  <CheckCircle2 className="h-6 w-6 text-green-400" />
                ) : (
                  <Circle className="h-6 w-6 text-purple-300" />
                )}
              </div>

              <div className="flex-1">
                {/* Title */}
                <h4 className="text-lg font-semibold text-white mb-1">
                  {course.courseName || "Recommended Course"}
                </h4>

                {/* Skill Tag */}
                {course.skill && (
                  <span className="inline-block mb-3 px-3 py-1 bg-white/10 border border-white/20 rounded-md text-xs text-purple-200">
                    Skill: {course.skill}
                  </span>
                )}

                {/* Provider */}
                {course.provider && (
                  <div className="flex items-center text-purple-200 text-sm mb-3">
                    <BookOpen size={14} className="mr-2" />
                    {course.provider}
                  </div>
                )}

                {/* Link */}
                {course.link && (
                  <a
                    href={course.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-pink-400 hover:text-pink-300 font-medium text-sm transition-colors"
                  >
                    View Course →
                  </a>
                )}
              </div>
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
};

export default LearningPathTimeline;