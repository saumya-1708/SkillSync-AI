import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import { Loader } from "lucide-react";

const JobDetailsPage = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    // Temporary mock data
    setTimeout(() => {
      setJob({
        title: "Senior Full Stack Developer",
        company: "Tech Corp",
        description:
          "We are looking for a skilled developer experienced in MERN stack.",
        requiredSkills: ["React", "Node.js", "MongoDB", "Express"]
      });
      setLoading(false);
    }, 800);
  }, [id, isAuthenticated, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pt-16 px-4 py-10">
      <div className="max-w-3xl mx-auto">
        <Card>
          <h1 className="text-2xl font-bold mb-2">{job.title}</h1>
          <p className="text-gray-600 mb-4">{job.company}</p>
          <p className="mb-6">{job.description}</p>

          <div className="flex flex-wrap gap-2 mb-6">
            {job.requiredSkills.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-blue-100 text-blue-800 rounded-md text-sm"
              >
                {skill}
              </span>
            ))}
          </div>

          <Button onClick={() => navigate(-1)}>Go Back</Button>
        </Card>
      </div>
    </div>
  );
};

export default JobDetailsPage;