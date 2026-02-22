import Job from "../models/Job.js";
import Resume from "../models/Resume.js";

/* =============================
   JOB RECOMMENDATIONS
============================= */
export const getJobRecommendations = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ user: req.user.id });

    if (!resume) {
      return res.status(404).json({ message: "No resume found" });
    }

    const userSkills = resume.extractedSkills || [];
    const jobs = await Job.find();

    const scoredJobs = jobs.map((job) => {
      const requiredSkills = job.requiredSkills || [];

      const matchCount = requiredSkills.filter((skill) =>
        userSkills.includes(skill)
      ).length;

      const matchPercentage =
        requiredSkills.length > 0
          ? Math.round((matchCount / requiredSkills.length) * 100)
          : 0;

      return {
        ...job.toObject(),
        matchPercentage,
      };
    });

    res.json(scoredJobs);
  } catch (err) {
    next(err);
  }
};

/* =============================
   SKILL GAP FOR SPECIFIC JOB
============================= */
export const getSkillGap = async (req, res, next) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);
    const resume = await Resume.findOne({ user: req.user.id });

    if (!job || !resume) {
      return res.status(404).json({ message: "Job or Resume not found" });
    }

    const userSkills = resume.extractedSkills || [];
    const requiredSkills = job.requiredSkills || [];

    const missingSkills = requiredSkills.filter(
      (skill) => !userSkills.includes(skill)
    );

    res.json({
      jobId,
      missingSkills,
    });
  } catch (err) {
    next(err);
  }
};

/* =============================
   LEARNING PATH FOR JOB
============================= */
export const getLearningPath = async (req, res, next) => {
  try {
    const { jobId } = req.params;

    // Mock courses (can be improved later with AI integration)
    const mockCourses = [
      {
        title: "Advanced Node.js",
        description: "Deep dive into backend development",
        provider: "Udemy",
        duration: "10 hours",
        level: "Intermediate",
        link: "#",
      },
      {
        title: "MongoDB Complete Guide",
        description: "Master MongoDB database",
        provider: "Coursera",
        duration: "6 weeks",
        level: "Beginner",
        link: "#",
      },
    ];

    res.json({
      jobId,
      courses: mockCourses,
    });
  } catch (err) {
    next(err);
  }
};