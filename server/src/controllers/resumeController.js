import axios from "axios";
import Resume from "../models/Resume.js";
import FormData from "form-data";

export const getMyResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ user: req.user.id });

    if (!resume) {
      return res.status(404).json({ message: "No resume found" });
    }

    res.json(resume);
  } catch (err) {
    next(err);
  }
};

export const uploadResume = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // 🔥 Send file to Python AI Service
    const formData = new FormData();
    formData.append("file", req.file.buffer, req.file.originalname);

    const aiResponse = await axios.post(
      "http://localhost:8000/extract-skills",
      formData,
      {
        headers: formData.getHeaders()
      }
    );

    const extractedSkills = aiResponse.data.extracted_skills;

    // 🔥 Save in MongoDB
    const resume = await Resume.create({
      user: req.user.id,
      extractedSkills,
      originalFileName: req.file.originalname
    });

    res.status(200).json({
      success: true,
      extractedSkills
    });

  } catch (err) {
    next(err);
  }
};