import Job from "../models/Job.js";

/* =============================
   CREATE JOB
============================= */
export const createJob = async (req, res, next) => {
  try {
    const job = await Job.create(req.body);
    res.status(201).json(job);
  } catch (err) {
    next(err);
  }
};

/* =============================
   GET ALL JOBS
============================= */
export const getAllJobs = async (req, res, next) => {
  try {
    const jobs = await Job.find();
    res.json(jobs);
  } catch (err) {
    next(err);
  }
};

/* =============================
   GET SINGLE JOB
============================= */
export const getJobById = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.json(job);
  } catch (err) {
    next(err);
  }
};

/* =============================
   UPDATE JOB
============================= */
export const updateJob = async (req, res, next) => {
  try {
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.json(job);
  } catch (err) {
    next(err);
  }
};

/* =============================
   DELETE JOB
============================= */
export const deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.json({ message: "Job deleted successfully" });
  } catch (err) {
    next(err);
  }
};

/* =============================
   SEARCH JOBS
============================= */
export const searchJobs = async (req, res, next) => {
    try {
      const { keyword } = req.query;
  
      if (!keyword) {
        return res.json(await Job.find());
      }
  
      const jobs = await Job.find({
        $or: [
          { title: { $regex: keyword, $options: "i" } },
          { company: { $regex: keyword, $options: "i" } },
          { location: { $regex: keyword, $options: "i" } }
        ]
      });
  
      res.json(jobs);
    } catch (err) {
      next(err);
    }
  };