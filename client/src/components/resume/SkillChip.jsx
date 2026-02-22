import React from "react";

const SkillChip = ({ skill, level = "beginner", className = "" }) => {
  const levelStyles = {
    beginner:
      "bg-green-500/10 text-green-300 border border-green-400/30",
    intermediate:
      "bg-yellow-500/10 text-yellow-300 border border-yellow-400/30",
    advanced:
      "bg-purple-500/10 text-purple-300 border border-purple-400/30",
    expert:
      "bg-pink-500/10 text-pink-300 border border-pink-400/30"
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm ${levelStyles[level] || "bg-white/10 text-purple-200 border border-white/20"} ${className}`}
    >
      {skill}
    </span>
  );
};

export default SkillChip;