import React from "react";
import JobMatchCard from "./JobMatchCard";

const JobList = ({ jobs, onJobClick, loading = false }) => {
  // 🔹 Loading State
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 animate-pulse"
          >
            <div className="h-6 bg-white/20 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-white/20 rounded w-1/2 mb-2"></div>
            <div className="h-4 bg-white/20 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    );
  }

  // 🔹 Empty State
  if (!jobs || jobs.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-10 max-w-lg mx-auto">
          <p className="text-purple-100 text-xl font-semibold">
            No job matches found
          </p>
          <p className="text-purple-200 text-sm mt-3">
            Upload your resume to unlock personalized AI job recommendations.
          </p>
        </div>
      </div>
    );
  }

  // 🔹 Job Grid
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {jobs.map((job) => (
        <JobMatchCard
          key={job._id || job.jobId || job.id}
          job={job}
          matchPercentage={job.matchPercentage ?? 0}
          onViewDetails={() => onJobClick(job)}
        />
      ))}
    </div>
  );
};

export default JobList;