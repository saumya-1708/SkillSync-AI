import React, { useState } from "react";
import { Upload, FileText, X, CheckCircle2 } from "lucide-react";
import Button from "../common/Button";
import Card from "../common/Card";

const ResumeUploadCard = ({ onUpload, uploading = false }) => {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === "application/pdf") {
        setFile(droppedFile);
      }
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUploadClick = () => {
    if (!file) return;
  
    console.log("SENDING FILE:", file);
    onUpload(file);
  };

  const removeFile = () => {
    setFile(null);
  };

  return (
    <Card glass className="p-8 text-white">
      <h3 className="text-xl font-semibold mb-6">
        Upload Your Resume
      </h3>

      {!file ? (
        <div
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 ${
            dragActive
              ? "border-purple-400 bg-purple-500/10"
              : "border-white/30 hover:border-purple-400"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <Upload className="mx-auto h-12 w-12 text-purple-300 mb-4" />

          <p className="text-purple-200 mb-2">
            Drag & drop your resume here, or{" "}
            <label className="text-pink-400 hover:text-pink-300 cursor-pointer font-medium">
              browse
              <input
                type="file"
                accept="application/pdf"
                onChange={handleChange}
                className="hidden"
              />
            </label>
          </p>

          <p className="text-sm text-purple-300">
            PDF files only (Max 5MB)
          </p>
        </div>
      ) : (
        <div className="border border-purple-400/30 bg-purple-500/10 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FileText className="h-8 w-8 text-purple-300" />
              <div>
                <p className="font-medium text-white">
                  {file.name}
                </p>
                <p className="text-sm text-purple-200">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <CheckCircle2 className="h-5 w-5 text-green-400" />
              <button
                onClick={removeFile}
                className="text-purple-300 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <Button
            variant="primary"
            size="md"
            className="w-full mt-6"
            onClick={handleUploadClick}
            disabled={uploading}
          >
            {uploading ? "Uploading..." : "Upload & Analyze"}
          </Button>
        </div>
      )}
    </Card>
  );
};

export default ResumeUploadCard;