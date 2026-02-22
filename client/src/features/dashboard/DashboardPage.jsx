import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import apiClient from "../../services/apiClient";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import SkillChip from "../../components/resume/SkillChip";
import SkillGapChart from "../../components/recommendations/SkillGapChart";
import LearningPathTimeline from "../../components/recommendations/LearningPathTimeline";
import {
  Upload,
  TrendingUp,
  BookOpen,
  Briefcase,
  Loader,
  AlertCircle
} from "lucide-react";

const DashboardPage = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    skills: [],
    jobMatches: [],
    missingSkills: [],
    recommendedCourses: [],
    stats: {
      totalJobs: 0,
      skillsAnalyzed: 0,
      coursesRecommended: 0
    }
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    fetchDashboardData();
  }, [isAuthenticated]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
  
      const [jobsRes, skillGapRes, learningRes] = await Promise.all([
        apiClient.get("/recommendations/jobs"),
        apiClient.get("/recommendations/skill-gap/123"), // temporary job id
        apiClient.get("/recommendations/learning-path/123")
      ]);
  
      setDashboardData({
        skills: [],
        jobMatches: jobsRes.data,
        skillGaps: skillGapRes.data.missingSkills || [],
        recommendedCourses: learningRes.data.courses || [],
        stats: {
          totalJobs: jobsRes.data.length,
          skillsAnalyzed: 0,
          coursesRecommended: learningRes.data.courses?.length || 0
        }
      });
  
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load dashboard");
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-violet-800 to-indigo-900 flex items-center justify-center">
        <Loader className="animate-spin text-purple-400" size={48} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-violet-800 to-indigo-900 pt-20 px-4 pb-12">
      <div className="max-w-7xl mx-auto text-white">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {user?.name || "User"} 👋
          </h1>
          <p className="text-purple-200">
            Here's your AI-powered career dashboard
          </p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-400/30 text-red-300 px-4 py-3 rounded-xl mb-6 flex items-center">
            <AlertCircle className="mr-2" size={20} />
            {error}
          </div>
        )}

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <Card className="bg-white/10 backdrop-blur-lg border border-white/20 text-white">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-purple-200 text-sm">Jobs Matched</p>
                <p className="text-3xl font-bold">
                  {dashboardData.stats.totalJobs}
                </p>
              </div>
              <Briefcase className="text-purple-400" size={36} />
            </div>
          </Card>

          <Card className="bg-white/10 backdrop-blur-lg border border-white/20 text-white">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-purple-200 text-sm">Skills Analyzed</p>
                <p className="text-3xl font-bold">
                  {dashboardData.stats.skillsAnalyzed}
                </p>
              </div>
              <TrendingUp className="text-pink-400" size={36} />
            </div>
          </Card>

          <Card className="bg-white/10 backdrop-blur-lg border border-white/20 text-white">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-purple-200 text-sm">Courses Recommended</p>
                <p className="text-3xl font-bold">
                  {dashboardData.stats.coursesRecommended}
                </p>
              </div>
              <BookOpen className="text-green-400" size={36} />
            </div>
          </Card>
        </div>

        {/* Upload Resume */}
        <div className="mb-10">
          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate("/upload")}
            className="flex items-center"
          >
            <Upload className="mr-2" size={20} />
            Upload Resume
          </Button>
        </div>

        {/* Skills */}
        <Card className="bg-white/10 backdrop-blur-lg border border-white/20 mb-10">
          <h2 className="text-xl font-semibold mb-4">Your Skills</h2>
          <div className="flex flex-wrap gap-2">
            {dashboardData.skills.map((skill, idx) => (
              <SkillChip key={idx} skill={skill} level="advanced" />
            ))}
          </div>
        </Card>

        {/* Skill Gaps */}
        {dashboardData.missingSkills.length > 0 && (
          <div className="mb-10">
            <SkillGapChart missingSkills={dashboardData.missingSkills} />
          </div>
        )}

        {/* Learning Path */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">
            Recommended Learning Path
          </h2>
          <LearningPathTimeline
            courses={dashboardData.recommendedCourses}
          />
        </div>

      </div>
    </div>
  );
};

export default DashboardPage;