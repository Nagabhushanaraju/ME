"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { type PortfolioData } from "@/lib/aiAgent";

export default function ResumeGeneratorPage() {
  const [formData, setFormData] = useState<PortfolioData>({
    name: "Nagabhushana Raju S",
    email: "nagabhushana.raju@example.com",
    phone: "+91-XXXXXXXXXX",
    bio: "AI/ML Engineer & Software Developer",
    skills: [
      "Python",
      "React",
      "Next.js",
      "Machine Learning",
      "Deep Learning",
      "TypeScript",
    ],
    projects: [
      {
        title: "Multimodal AI for Disease Detection",
        description: "Healthcare AI system using deep learning",
        technologies: ["Python", "ResNet", "BERT"],
      },
      {
        title: "Sign Language Interpreter",
        description: "Real-time sign language detection and interpretation",
        technologies: ["Computer Vision", "JavaScript", "Python"],
      },
    ],
    experience: [
      {
        company: "Getskilled (GyaanKool)",
        role: "Software Development Intern",
        duration: "Apr 2025 - Aug 2025",
        description:
          "Engineered data pipelines for multimodal ML system supporting disease detection workflows",
      },
    ],
    education: [
      {
        school: "MITM, Mysuru",
        degree: "B.Tech",
        field: "Computer Science Engineering (Data Science)",
      },
    ],
  });

  const [style, setStyle] = useState<"modern" | "minimal" | "creative">(
    "modern"
  );
  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/resume/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          portfolio: formData,
          style,
          companyName: companyName || undefined,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to generate resume");
      }

      const data = await response.json();
      setResult(data.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen bg-bg text-text px-4 py-12">
      <motion.div
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            AI Resume Generator
          </h1>
          <p className="text-lg text-muted">
            Generate professional resumes powered by Claude AI
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          variants={itemVariants}
          onSubmit={handleSubmit}
          className="bg-surface/70 rounded-3xl border border-line p-8 mb-8"
        >
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <input
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="rounded-xl border border-line bg-bg/40 px-4 py-3 text-text"
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="rounded-xl border border-line bg-bg/40 px-4 py-3 text-text"
            />
            <input
              type="tel"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="rounded-xl border border-line bg-bg/40 px-4 py-3 text-text"
            />
            <input
              type="text"
              placeholder="Professional Title"
              value={formData.bio}
              onChange={(e) =>
                setFormData({ ...formData, bio: e.target.value })
              }
              className="rounded-xl border border-line bg-bg/40 px-4 py-3 text-text"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">
              Resume Style
            </label>
            <div className="grid grid-cols-3 gap-4">
              {(["modern", "minimal", "creative"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStyle(s)}
                  className={`py-2 px-4 rounded-lg border transition-colors ${
                    style === s
                      ? "bg-accent border-accent text-black"
                      : "border-line bg-surface text-text hover:border-accent"
                  }`}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <input
              type="text"
              placeholder="Target Company (optional)"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full rounded-xl border border-line bg-bg/40 px-4 py-3 text-text"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-black disabled:opacity-60 hover:shadow-lg transition-shadow"
          >
            {loading ? "Generating..." : "Generate Resume"}
          </button>
        </motion.form>

        {/* Error */}
        {error && (
          <motion.div
            variants={itemVariants}
            className="bg-red-500/10 border border-red-500 rounded-xl p-4 mb-8 text-red-500"
          >
            {error}
          </motion.div>
        )}

        {/* Results */}
        {result && (
          <motion.div variants={containerVariants} className="space-y-6">
            {/* Analysis */}
            <motion.div
              variants={itemVariants}
              className="bg-surface/70 rounded-3xl border border-line p-8"
            >
              <h2 className="text-2xl font-bold mb-4">Professional Analysis</h2>
              <p className="text-lg font-semibold text-accent mb-4">
                {result.analysis.professionalBrandStatement}
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-2">Key Achievements</h3>
                  <ul className="space-y-2">
                    {result.analysis.keyAchievements.map(
                      (a: string, i: number) => (
                        <li key={i} className="text-sm text-muted">
                          • {a}
                        </li>
                      )
                    )}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Technical Strengths</h3>
                  <ul className="space-y-2">
                    {result.analysis.technicalStrengths.map(
                      (s: string, i: number) => (
                        <li key={i} className="text-sm text-muted">
                          • {s}
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* LaTeX Preview */}
            <motion.div
              variants={itemVariants}
              className="bg-surface/70 rounded-3xl border border-line p-8"
            >
              <h2 className="text-2xl font-bold mb-4">LaTeX Resume</h2>
              <pre className="bg-bg/50 p-4 rounded-lg overflow-auto text-xs text-muted max-h-64">
                {result.latex}
              </pre>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(result.latex);
                  alert("Copied to clipboard!");
                }}
                className="mt-4 px-4 py-2 bg-accent text-black rounded-lg font-semibold hover:shadow-lg transition-shadow"
              >
                Copy LaTeX
              </button>
            </motion.div>

            {/* Cold Email */}
            {result.email && (
              <motion.div
                variants={itemVariants}
                className="bg-surface/70 rounded-3xl border border-line p-8"
              >
                <h2 className="text-2xl font-bold mb-4">Cold Email Draft</h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-accent mb-2">
                      Subject
                    </p>
                    <p className="text-lg">{result.email.subject}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-accent mb-2">
                      Body
                    </p>
                    <p className="text-sm whitespace-pre-wrap">
                      {result.email.body}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(result.email.body);
                    alert("Email copied to clipboard!");
                  }}
                  className="mt-4 px-4 py-2 bg-accent text-black rounded-lg font-semibold hover:shadow-lg transition-shadow"
                >
                  Copy Email
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
