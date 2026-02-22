import React from 'react';
import { Link } from 'react-router-dom';
import { Upload, Sparkles, Briefcase, TrendingUp, CheckCircle2, Bot } from 'lucide-react';
import bgImage from "../../assets/image.png";


const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Deep Purple Gradient Background */}
      <div
  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: `url(${bgImage})` }}
></div>
       {/* Dark Overlay for Better Contrast */}
<div className="absolute inset-0 bg-black/50"></div>
      {/* Soft Blurred Circular Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 right-1/3 w-72 h-72 bg-violet-500/15 rounded-full blur-3xl animate-pulse delay-2000"></div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="text-white animate-fade-in">
            {/* Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Discover Your Ideal{' '}
              <span className="bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 bg-clip-text text-transparent">
                Career Path
              </span>{' '}
              with AI
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-purple-100 mb-10 leading-relaxed max-w-xl">
              Upload your resume and unlock intelligent job matching powered by AI. Get
              personalized recommendations and skill development guidance tailored to your career
              goals.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/register">
                <button className="group relative px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold rounded-xl text-lg shadow-2xl hover:scale-105 transition-transform duration-300 hover:shadow-pink-500/50 flex items-center">
                  <Upload className="mr-2" size={24} />
                  Upload Your Resume
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </button>
              </Link>

              <Link to="/#features">
                <button className="px-8 py-4 bg-white/10 backdrop-blur-lg text-white font-semibold rounded-xl text-lg border-2 border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                  Explore Features
                </button>
              </Link>
            </div>
          </div>

          {/* Right Side - Illustration Area */}
          <div className="relative flex items-center justify-center animate-float">
            <div className="relative w-full max-w-lg">
              {/* Main Glassmorphism Container */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-6 space-y-4">
                {/* AI Assistant Avatar */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                      <Bot className="text-white" size={24} />
                    </div>
                    <div>
                      <p className="text-white font-semibold">AI Assistant</p>
                      <p className="text-purple-200 text-sm">Analyzing your profile...</p>
                    </div>
                  </div>
                  <Sparkles className="text-yellow-300 animate-pulse" size={24} />
                </div>

                {/* Job Match Card */}
                <div className="bg-white/15 backdrop-blur-md rounded-xl p-5 border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Briefcase className="text-purple-300" size={20} />
                      <h3 className="text-white font-semibold">Top Match</h3>
                    </div>
                    <div className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                      92% Match
                    </div>
                  </div>
                  <h4 className="text-white text-lg font-semibold mb-2">
                    Senior Full Stack Developer
                  </h4>
                  <p className="text-purple-200 text-sm mb-3">Tech Corp • San Francisco</p>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Node.js', 'MongoDB'].map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-white text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Skill Analysis Panel */}
                <div className="bg-white/15 backdrop-blur-md rounded-xl p-5 border border-white/10">
                  <div className="flex items-center space-x-2 mb-3">
                    <TrendingUp className="text-green-300" size={20} />
                    <h3 className="text-white font-semibold">Skill Analysis</h3>
                  </div>
                  <div className="space-y-2">
                    {[
                      { skill: 'React', level: 85, color: 'from-blue-400 to-blue-600' },
                      { skill: 'Node.js', level: 78, color: 'from-green-400 to-green-600' },
                      { skill: 'MongoDB', level: 72, color: 'from-purple-400 to-purple-600' }
                    ].map((item) => (
                      <div key={item.skill} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-purple-200">{item.skill}</span>
                          <span className="text-white font-semibold">{item.level}%</span>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                          <div
                            className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-1000`}
                            style={{ width: `${item.level}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Success Indicators */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center space-x-2 text-green-300">
                    <CheckCircle2 size={16} />
                    <span className="text-sm">8 Skills Identified</span>
                  </div>
                  <div className="flex items-center space-x-2 text-purple-300">
                    <CheckCircle2 size={16} />
                    <span className="text-sm">12 Jobs Matched</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SVG Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0 z-0">
        <svg
          className="w-full h-24"
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="rgba(233, 213, 255, 0.3)"
          />
          <path
            d="M0 100L60 95C120 90 240 80 360 75C480 70 600 70 720 72.5C840 75 960 80 1080 82.5C1200 85 1320 85 1380 85L1440 85V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="rgba(233, 213, 255, 0.15)"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;