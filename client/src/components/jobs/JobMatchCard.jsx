import React from "react";
import { MapPin, Building2, DollarSign, Clock } from "lucide-react";
import Card from "../common/Card";
import Button from "../common/Button";

const JobMatchCard = ({ job, matchPercentage = 0, onViewDetails }) => {
  const {
    title,
    company,
    location,
    salary,
    type,
    requiredSkills
  } = job;

  return (
    <Card glass hover className="relative overflow-hidden text-white">
      {/* Match Badge */}
      <div className="absolute top-4 right-4">
        <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
          {matchPercentage}% Match
        </div>
      </div>

      <div className="pr-24">
        {/* Title */}
        <h3 className="text-xl font-bold mb-2">
          {title || "Untitled Position"}
        </h3>

        {/* Company */}
        <div className="flex items-center text-purple-200 mb-3">
          <Building2 size={16} className="mr-2" />
          <span>{company || "Unknown Company"}</span>
        </div>

        {/* Job Info */}
        <div className="space-y-2 mb-4 text-sm text-purple-200">
          {location && (
            <div className="flex items-center">
              <MapPin size={14} className="mr-2" />
              <span>{location}</span>
            </div>
          )}

          {salary && (
            <div className="flex items-center">
              <DollarSign size={14} className="mr-2" />
              <span>{salary}</span>
            </div>
          )}

          {type && (
            <div className="flex items-center">
              <Clock size={14} className="mr-2" />
              <span>{type}</span>
            </div>
          )}
        </div>

        {/* Match Progress */}
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-purple-200">Match Score</span>
            <span className="font-semibold">{matchPercentage}%</span>
          </div>

          <div className="w-full bg-white/20 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full transition-all duration-700"
              style={{ width: `${matchPercentage}%` }}
            />
          </div>
        </div>

        {/* Skills */}
        {requiredSkills && requiredSkills.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {requiredSkills.slice(0, 4).map((skill, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-md text-xs font-medium"
              >
                {skill}
              </span>
            ))}

            {requiredSkills.length > 4 && (
              <span className="px-2 py-1 bg-white/10 rounded-md text-xs">
                +{requiredSkills.length - 4} more
              </span>
            )}
          </div>
        )}

        {/* Action */}
        <Button
          variant="primary"
          size="sm"
          className="w-full"
          onClick={onViewDetails}
        >
          View Details
        </Button>
      </div>
    </Card>
  );
};

export default JobMatchCard;