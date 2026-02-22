import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import JobList from "../../components/jobs/JobList";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import apiClient from "../../services/apiClient";
import { Search, Filter, Loader, AlertCircle } from "lucide-react";

const JobsPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredJobs, setFilteredJobs] = useState([]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    fetchJobs();
  }, [isAuthenticated]);

  useEffect(() => {
    if (searchTerm) {
      const filtered = jobs.filter(
        (job) =>
          job.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.location?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredJobs(filtered);
    } else {
      setFilteredJobs(jobs);
    }
  }, [searchTerm, jobs]);

  const fetchJobs = async () => {
    try {
      setLoading(true);

      // 🔥 When backend ready:
      // const res = await apiClient.get("/jobs");
      // setJobs(res.data);

      setTimeout(() => {
        const mockJobs = [
          {
            _id: "1",
            title: "Full Stack Developer",
            company: "Tech Corp",
            location: "Remote",
            salary: "$120k - $160k",
            type: "Full-time",
            matchPercentage: 88,
            requiredSkills: ["React", "Node.js", "MongoDB"]
          },
          {
            _id: "2",
            title: "Frontend Engineer",
            company: "StartupXYZ",
            location: "Remote",
            salary: "$90k - $130k",
            type: "Full-time",
            matchPercentage: 92,
            requiredSkills: ["React", "TypeScript", "Redux"]
          }
        ];

        setJobs(mockJobs);
        setFilteredJobs(mockJobs);
        setLoading(false);
      }, 800);
    } catch (err) {
      setError("Failed to load jobs");
      setLoading(false);
    }
  };

  const handleJobClick = (job) => {
    navigate(`/jobs/${job._id}`);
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
            AI Job Recommendations
          </h1>
          <p className="text-purple-200">
            Discover opportunities perfectly matched to your skills
          </p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-400/30 text-red-300 px-4 py-3 rounded-xl mb-6 flex items-center">
            <AlertCircle className="mr-2" size={20} />
            {error}
          </div>
        )}

        {/* Search Bar */}
        <Card className="bg-white/10 backdrop-blur-lg border border-white/20 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-300"
                size={20}
              />
              <input
                type="text"
                placeholder="Search jobs by title, company, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none text-white placeholder-purple-300"
              />
            </div>

            <Button variant="secondary" size="md" className="flex items-center">
              <Filter className="mr-2" size={20} />
              Filters
            </Button>
          </div>
        </Card>

        {/* Job List */}
        <JobList
          jobs={filteredJobs}
          onJobClick={handleJobClick}
          loading={false}
        />

      </div>
    </div>
  );
};

export default JobsPage;