"use client";

import { useState } from "react";
import { generateText } from "ai";
import { createDeepSeek } from "@ai-sdk/deepseek";

function getDeepSeekClient() {
  return createDeepSeek({
    apiKey: "sk-48987c1a1dc246ecb1b52a01647e8b16",
  });
}

export default function StartupValidationPage() {
  const [form, setForm] = useState({
    businessIdea: "",
    targetCustomer: "",
    yourBackground: "",
    capitalAvailable: "",
    timeAvailable: "",
    riskTolerance: "",
    existingAudience: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");

    try {
      const { text } = await generateText({
        model: getDeepSeekClient()("deepseek-chat"),
        system: `You are a lean startup advisor and entrepreneurship mentor with expertise in business idea validation, customer discovery, and MVP design. You help aspiring entrepreneurs stress-test their ideas before investing significant time and money. Draw from The Lean Startup methodology (Ries), Business Model Canvas, Customer Development, and design thinking frameworks. Be direct, practical, and brutally honest about what matters. Format output with clear markdown headers and structured sections.`,
        prompt: `Generate a comprehensive entrepreneurship and business idea validation plan based on the following information:

**Business Idea / Problem You're Solving:** ${form.businessIdea || "Not specified"}
**Target Customer Description:** ${form.targetCustomer || "Not specified"}
**Your Background & Why You're Suited to Build This:** ${form.yourBackground || "Not specified"}
**Capital Available to Invest:** ${form.capitalAvailable || "Not specified"}
**Time Available (side project vs. full-time):** ${form.timeAvailable || "Not specified"}
**Risk Tolerance:** ${form.riskTolerance || "Not specified"}
**Existing Customers or Audience:** ${form.existingAudience || "Not specified"}

Please generate a complete business validation package including:

# Entrepreneurship & Business Idea Validation Plan

## 1. Validated Problem Statement
A reframed, sharpened problem statement using the "jobs-to-be-done" framework — what job are customers hiring your product to do?

## 2. Key Assumptions & Test Plan for Each
List the 5-7 biggest assumptions underlying your business model and how to test each one cheaply and quickly.

## 3. Customer Persona (Refined)
A detailed customer persona including demographics, behaviors, pain points, and how they currently solve the problem.

## 4. MVP Scope
- Minimum Viable Product: the absolute simplest thing you can build to test the core assumption
- Recommended MVP: what you'd build if you had a bit more time/resources

## 5. Customer Discovery Interview Guide (5-7 Questions)
Open-ended, unbiased interview questions to validate or invalidate your key assumptions with real customers.

## 6. Competitor Analysis Brief
Analysis of existing solutions, their weaknesses, and where the opportunity lies.

## 7. Pricing Strategy Options
3-4 different pricing approaches with trade-offs for this type of product/market.

## 8. Financial Viability Indicators
What the financials need to look like for this to be sustainable. Key metrics to track early.

## 9. 90-Day Validation Roadmap
A week-by-week plan for validating the business idea before investing heavily.

## 10. Go/No-Go Decision Criteria
The specific conditions that must be met for you to proceed, pivot, or kill the idea.
`,
      });
      setOutput(text);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen text-white"
      style={{ background: "linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%)" }}
    >
      <header className="border-b border-purple-500/20 px-6 py-5">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold text-purple-300">
            🚀 Entrepreneurship & Business Idea Validation Planner
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Stress-test your business idea before investing time and money
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-6 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Business Idea / Problem You're Solving *
              </label>
              <textarea
                name="businessIdea"
                value={form.businessIdea}
                onChange={handleChange}
                required
                rows={3}
                placeholder="Describe your business idea and the specific problem it solves..."
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Target Customer Description *
              </label>
              <textarea
                name="targetCustomer"
                value={form.targetCustomer}
                onChange={handleChange}
                required
                rows={2}
                placeholder="Who is your ideal customer? Demographics, role, industry, company size..."
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Your Background & Why You're Suited to Build This *
              </label>
              <textarea
                name="yourBackground"
                value={form.yourBackground}
                onChange={handleChange}
                required
                rows={2}
                placeholder="What's your relevant experience? Why do you specifically see this opportunity?"
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Capital Available to Invest *
              </label>
              <select
                name="capitalAvailable"
                value={form.capitalAvailable}
                onChange={handleChange}
                required
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              >
                <option value="">Select budget</option>
                <option value="0-500">$0 – $500 (bootstrap)</option>
                <option value="500-5000">$500 – $5,000</option>
                <option value="5000-20000">$5,000 – $20,000</option>
                <option value="20000-100000">$20,000 – $100,000</option>
                <option value="100000+">$100,000+</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Time Available *
              </label>
              <select
                name="timeAvailable"
                value={form.timeAvailable}
                onChange={handleChange}
                required
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              >
                <option value="">Select availability</option>
                <option value="side project 5-10 hrs">Side project (5-10 hrs/week)</option>
                <option value="side project 10-20 hrs">Side project (10-20 hrs/week)</option>
                <option value="half-time">Half-time (20 hrs/week)</option>
                <option value="full-time">Full-time founder</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Risk Tolerance *
              </label>
              <select
                name="riskTolerance"
                value={form.riskTolerance}
                onChange={handleChange}
                required
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              >
                <option value="">Select risk tolerance</option>
                <option value="low">Low — need a safety net first</option>
                <option value="moderate">Moderate — comfortable with some uncertainty</option>
                <option value="high">High — willing to go all in</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Existing Customers or Audience?
              </label>
              <textarea
                name="existingAudience"
                value={form.existingAudience}
                onChange={handleChange}
                rows={2}
                placeholder="Do you already have potential customers, an email list, social following, or network to tap into?"
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors text-sm"
          >
            {loading ? "Validating Your Business Idea..." : "Validate My Business Idea"}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-500/50 rounded-lg text-red-300 text-sm">
            {error}
          </div>
        )}

        {output && (
          <div className="bg-gray-900/50 border border-purple-500/30 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-purple-300 mb-4">Your Validation Plan</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
