import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import Card from "../common/Card";

const SkillGapChart = ({ missingSkills = [] }) => {
  // Convert backend missingSkills into chart-friendly data
  const data = missingSkills.map((skill) => ({
    name: skill,
    current: 40,     // mock current level (can improve later)
    required: 100    // required level
  }));

  if (!missingSkills || missingSkills.length === 0) {
    return (
      <Card glass className="text-center py-10">
        <p className="text-purple-200">
          🎉 No skill gaps identified. You're job-ready!
        </p>
      </Card>
    );
  }

  return (
    <Card glass className="p-6">
      <h3 className="text-lg font-semibold text-white mb-6">
        Skill Gap Analysis
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          
          <XAxis
            dataKey="name"
            angle={-30}
            textAnchor="end"
            height={80}
            stroke="#d8b4fe"
          />
          
          <YAxis stroke="#d8b4fe" />

          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(30, 27, 75, 0.9)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: "12px",
              color: "white"
            }}
          />

          <Bar
            dataKey="current"
            fill="#a855f7"
            name="Current Level"
            radius={[6, 6, 0, 0]}
          />

          <Bar
            dataKey="required"
            fill="#ec4899"
            name="Required Level"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default SkillGapChart;