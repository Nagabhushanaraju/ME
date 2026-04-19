/**
 * 🤖 Central AI Agent Hub - ALL AI/Claude integrations
 * 
 * CRITICAL: This file is the single source of truth for all AI interactions.
 * ALL Claude API calls, resume generation, email drafting, and AI features
 * must go through this file.
 */

import Anthropic from "@anthropic-ai/sdk";
import { LATEX_TEMPLATES } from "./latex/templates";

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

/**
 * Portfolio Analysis Type
 */
export interface PortfolioData {
  name: string;
  email: string;
  phone?: string;
  bio: string;
  skills: string[];
  projects: Array<{
    title: string;
    description: string;
    technologies: string[];
  }>;
  experience: Array<{
    company: string;
    role: string;
    duration: string;
    description: string;
  }>;
  education: Array<{
    school: string;
    degree: string;
    field: string;
  }>;
}

/**
 * Resume Analysis Response Type
 */
export interface ResumeAnalysis {
  keyAchievements: string[];
  technicalStrengths: string[];
  professionalBrandStatement: string;
  recommendedSections: string[];
  optimizedContent: {
    summary: string;
    skills: string[];
    achievements: string[];
  };
}

/**
 * Cold Email Template Type
 */
export interface ColdEmailDraft {
  subject: string;
  body: string;
  personalizedHook: string;
  callToAction: string;
}

/**
 * Resume Generation Request
 */
export interface ResumeGenerationRequest {
  portfolio: PortfolioData;
  company?: string;
  role?: string;
  style: "modern" | "minimal" | "creative";
  targetPosition?: string;
}

/**
 * Main function: Analyze portfolio with Claude
 * Extracts key achievements, creates professional brand statement
 */
export async function analyzePortfolioWithClaude(
  portfolio: PortfolioData
): Promise<ResumeAnalysis> {
  const prompt = `
You are an expert career coach and resume writer. Analyze this portfolio and generate a professional resume analysis:

Name: ${portfolio.name}
Email: ${portfolio.email}
Phone: ${portfolio.phone || "Not provided"}

Bio: ${portfolio.bio}

Skills: ${portfolio.skills.join(", ")}

Projects:
${portfolio.projects.map((p) => `- ${p.title}: ${p.description} (${p.technologies.join(", ")})`).join("\n")}

Experience:
${portfolio.experience
  .map(
    (e) =>
      `- ${e.role} at ${e.company} (${e.duration}): ${e.description}`
  )
  .join("\n")}

Education:
${portfolio.education.map((edu) => `- ${edu.degree} in ${edu.field} from ${edu.school}`).join("\n")}

Please provide:
1. Top 5 key achievements from this portfolio (for resume bullets)
2. Top 5 technical strengths
3. A professional brand statement (2-3 sentences)
4. Recommended resume sections
5. Optimized content for each section

Format your response as valid JSON with the following structure:
{
  "keyAchievements": ["achievement1", "achievement2", ...],
  "technicalStrengths": ["strength1", "strength2", ...],
  "professionalBrandStatement": "statement",
  "recommendedSections": ["section1", "section2", ...],
  "optimizedContent": {
    "summary": "summary text",
    "skills": ["skill1", "skill2", ...],
    "achievements": ["achievement1", "achievement2", ...]
  }
}
`;

  try {
    const message = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    // Extract text from response
    const responseText =
      message.content[0].type === "text" ? message.content[0].text : "";

    // Parse JSON from response - CRITICAL: Clean parsing required
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Failed to extract JSON from Claude response");
    }

    const analysis: ResumeAnalysis = JSON.parse(jsonMatch[0]);

    // Validate response structure
    if (
      !analysis.keyAchievements ||
      !analysis.technicalStrengths ||
      !analysis.professionalBrandStatement
    ) {
      throw new Error("Invalid response structure from Claude");
    }

    return analysis;
  } catch (error) {
    console.error("Error analyzing portfolio with Claude:", error);
    throw error;
  }
}

/**
 * Generate LaTeX resume content from analysis
 */
export async function generateLatexResumeContent(
  portfolio: PortfolioData,
  analysis: ResumeAnalysis,
  style: "modern" | "minimal" | "creative"
): Promise<string> {
  // Prepare data for template
  const templateData = {
    name: portfolio.name,
    email: portfolio.email,
    phone: portfolio.phone || "",
    bio: portfolio.bio,
    achievements: analysis.keyAchievements,
    technicalSkills: analysis.technicalStrengths,
    experience: portfolio.experience.map((e) => ({
      company: e.company,
      role: e.role,
      duration: e.duration,
      achievements: [e.description],
    })),
    education: portfolio.education,
  };

  // Use template from LATEX_TEMPLATES
  const template = LATEX_TEMPLATES[style];
  return template(templateData);
}

/**
 * Generate cold email draft
 */
export async function generateColdEmailDraft(
  portfolio: PortfolioData,
  analysis: ResumeAnalysis,
  companyName?: string,
  roleTarget?: string
): Promise<ColdEmailDraft> {
  const prompt = `
You are an expert at writing cold emails that get responses. Generate a cold email for:

Profile: ${portfolio.name}
Brand: ${analysis.professionalBrandStatement}
Target Company: ${companyName || "Not specified"}
Target Role: ${roleTarget || "Not specified"}

Key Achievements:
${analysis.keyAchievements.join("\n")}

Create a cold email that:
1. Opens with a specific, personalized hook (mention something about the company/role)
2. Briefly highlights the most relevant achievement
3. Shows value alignment
4. Includes clear call to action

Format as JSON:
{
  "subject": "subject line",
  "body": "email body",
  "personalizedHook": "the hook sentence",
  "callToAction": "CTA sentence"
}
`;

  try {
    const message = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 512,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const responseText =
      message.content[0].type === "text" ? message.content[0].text : "";

    // Parse JSON - CRITICAL: Clean parsing
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Failed to extract JSON from email generation");
    }

    const emailDraft: ColdEmailDraft = JSON.parse(jsonMatch[0]);

    // Validate structure
    if (!emailDraft.subject || !emailDraft.body) {
      throw new Error("Invalid email structure");
    }

    return emailDraft;
  } catch (error) {
    console.error("Error generating cold email:", error);
    throw error;
  }
}

/**
 * Generate resume tailored to company requirements
 */
export async function generateTailoredResume(
  portfolio: PortfolioData,
  companyRequirements: string,
  style: "modern" | "minimal" | "creative"
): Promise<string> {
  const prompt = `
You are a resume expert. Tailor this portfolio to the following company requirements:

Company Requirements:
${companyRequirements}

Portfolio:
Name: ${portfolio.name}
Skills: ${portfolio.skills.join(", ")}
Experience: ${portfolio.experience.map((e) => `${e.role} at ${e.company}`).join(", ")}

Generate a tailored analysis that:
1. Highlights the most relevant skills for these requirements
2. Reorders experience to prioritize relevant roles
3. Emphasizes achievement metrics
4. Aligns language with the job description

Format as JSON:
{
  "alignmentScore": 0-100,
  "relevantSkills": ["skill1", ...],
  "prioritizedExperience": ["exp1", ...],
  "keyMetrics": ["metric1", ...],
  "keywords": ["keyword1", ...]
}
`;

  try {
    const message = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const responseText =
      message.content[0].type === "text" ? message.content[0].text : "";

    // Parse response - CRITICAL: Clean JSON extraction
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Failed to extract tailoring response");
    }

    const tailoringData = JSON.parse(jsonMatch[0]);

    // Generate LaTeX with tailored content
    return generateLatexFromTailoredData(
      portfolio,
      tailoringData,
      style
    );
  } catch (error) {
    console.error("Error generating tailored resume:", error);
    throw error;
  }
}

/**
 * Helper: Generate LaTeX from tailored data
 */
function generateLatexFromTailoredData(
  portfolio: PortfolioData,
  tailoredData: any,
  style: string
): string {
  return `\\documentclass{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}

\\title{${portfolio.name}}
\\author{${portfolio.email}}
\\date{}

\\begin{document}
\\maketitle

\\section*{Alignment Score: ${tailoredData.alignmentScore}\\%}

\\section*{Relevant Skills}
${tailoredData.relevantSkills.join(", ")}

\\section*{Key Experience}
${tailoredData.prioritizedExperience.join(" | ")}

\\section*{Quantified Impact}
${tailoredData.keyMetrics.map((m: string) => `\\item ${m}`).join("\n")}

\\end{document}`;
}
