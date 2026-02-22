import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import Hero from "../../components/landing/Hero";
import {
  Search,
  Briefcase,
  GraduationCap,
  TrendingUp,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

const LandingPage = () => {
  return (
    <div className="bg-gradient-to-br from-purple-900 via-violet-800 to-indigo-900 text-white">
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* Features */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center mb-14">
          <h2 className="text-4xl font-bold mb-4">
            Powerful AI Features
          </h2>
          <p className="text-purple-200 text-lg">
            Everything you need to accelerate your career
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {[
            {
              icon: <Search size={32} className="text-pink-400" />,
              title: "Analyze Your Skills",
              desc: "AI extracts and evaluates your strengths instantly"
            },
            {
              icon: <Briefcase size={32} className="text-purple-400" />,
              title: "Smart Job Matching",
              desc: "Get roles tailored to your profile & career goals"
            },
            {
              icon: <GraduationCap size={32} className="text-green-400" />,
              title: "Bridge Skill Gaps",
              desc: "Personalized learning path to grow faster"
            }
          ].map((feature, idx) => (
            <Card
              key={idx}
              hover
              className="bg-white/10 backdrop-blur-lg border border-white/20 text-white text-center p-8"
            >
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">
                {feature.title}
              </h3>
              <p className="text-purple-200">
                {feature.desc}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center mb-14">
          <h2 className="text-4xl font-bold mb-4">
            How It Works
          </h2>
          <p className="text-purple-200 text-lg">
            3 simple steps to unlock opportunities
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto text-center">
          {[
            { step: "1", title: "Upload Resume" },
            { step: "2", title: "AI Analysis" },
            { step: "3", title: "Get Matches" }
          ].map((item) => (
            <div key={item.step}>
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                {item.step}
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-purple-200">
                Smart automation guiding your career journey
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          {[
            { icon: <TrendingUp size={28} />, value: "10K+", label: "Jobs Matched" },
            { icon: <CheckCircle2 size={28} />, value: "5K+", label: "Skills Analyzed" },
            { icon: <GraduationCap size={28} />, value: "2.5K+", label: "Courses Recommended" }
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8"
            >
              <div className="flex justify-center mb-4 text-purple-300">
                {stat.icon}
              </div>
              <div className="text-4xl font-bold mb-2">
                {stat.value}
              </div>
              <p className="text-purple-200">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-4">
        <h2 className="text-4xl font-bold mb-6">
          Ready to Discover Your Dream Job?
        </h2>
        <p className="text-purple-200 text-lg mb-8">
          Join thousands using AI to transform their careers.
        </p>

        <Link to="/register">
          <Button variant="primary" size="lg" className="mx-auto flex items-center">
            Get Started Free
            <ArrowRight className="ml-2" size={20} />
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/20 py-10 text-center text-purple-300">
        <p>© 2026 SkillSync AI. Built with AI-powered career intelligence.</p>
      </footer>
    </div>
  );
};

export default LandingPage;