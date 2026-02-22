import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import ResumeUploadCard from "../../components/resume/ResumeUploadCard";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import SkillChip from "../../components/resume/SkillChip";
import apiClient from "../../services/apiClient";

import {
  CheckCircle2,
  AlertCircle,
  ArrowRight
} from "lucide-react";

const ResumeUploadPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated]);

  const handleUpload = async (file) => {
    try {
      setUploading(true);
      setError("");
  
      console.log("FILE TYPE:", typeof file);
      console.log("FILE INSTANCE:", file instanceof File);
  
      const formData = new FormData();
      formData.append("file", file);
  
      const res = await apiClient.post(
        "http://localhost:8000/extract-skills",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );
  
      setAnalysisResult({
        extractedSkills: res.data.extracted_skills,
        jobMatches: 12,
        skillGaps: 3,
        coursesRecommended: 5
      });
  
      setUploaded(true);
  
    } catch (err) {
      console.error(err);
      setError("Failed to upload resume");
    } finally {
      setUploading(false);
    }
  };

  const handleContinue = () => {
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-violet-800 to-indigo-900 pt-20 px-4 pb-12 text-white">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-3">
            Upload Your Resume
          </h1>
          <p className="text-purple-200">
            Let AI analyze your skills and unlock opportunities
          </p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-400/30 text-red-300 px-4 py-3 rounded-xl mb-6 flex items-center">
            <AlertCircle className="mr-2" size={20} />
            {error}
          </div>
        )}

        {!uploaded ? (
          <ResumeUploadCard onUpload={handleUpload} uploading={uploading} />
        ) : (
          <div className="space-y-8">

            {/* Success */}
            <Card className="bg-white/10 backdrop-blur-lg border border-white/20 text-white">
              <div className="flex items-center space-x-4">
                <CheckCircle2 className="text-green-400" size={32} />
                <div>
                  <h3 className="text-lg font-semibold">
                    Resume Analyzed Successfully!
                  </h3>
                  <p className="text-purple-200 text-sm">
                    Your skills have been extracted and matched.
                  </p>
                </div>
              </div>
            </Card>

            {/* Skills Extracted */}
            <Card className="bg-white/10 backdrop-blur-lg border border-white/20">
              <h2 className="text-xl font-semibold mb-4">
                Skills Extracted
              </h2>

              <div className="flex flex-wrap gap-2 mb-8">
                {analysisResult.extractedSkills.map((skill, idx) => (
                  <SkillChip key={idx} skill={skill} level="advanced" />
                ))}
              </div>

              {/* Stats */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white/10 rounded-xl p-6 text-center border border-white/20">
                  <p className="text-3xl font-bold text-pink-400">
                    {analysisResult.jobMatches}
                  </p>
                  <p className="text-purple-200 text-sm">
                    Jobs Matched
                  </p>
                </div>

                <div className="bg-white/10 rounded-xl p-6 text-center border border-white/20">
                  <p className="text-3xl font-bold text-purple-400">
                    {analysisResult.skillGaps}
                  </p>
                  <p className="text-purple-200 text-sm">
                    Skill Gaps Identified
                  </p>
                </div>

                <div className="bg-white/10 rounded-xl p-6 text-center border border-white/20">
                  <p className="text-3xl font-bold text-green-400">
                    {analysisResult.coursesRecommended}
                  </p>
                  <p className="text-purple-200 text-sm">
                    Courses Recommended
                  </p>
                </div>
              </div>

              <Button
                variant="primary"
                size="lg"
                className="w-full flex items-center justify-center"
                onClick={handleContinue}
              >
                View Dashboard
                <ArrowRight className="ml-2" size={20} />
              </Button>

            </Card>

          </div>
        )}

      </div>
    </div>
  );
};

export default ResumeUploadPage;