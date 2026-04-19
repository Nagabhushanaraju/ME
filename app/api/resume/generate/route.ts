/**
 * POST /api/resume/generate
 * Generate a professional resume from portfolio data using Claude AI
 */

import { NextRequest, NextResponse } from "next/server";
import {
  analyzePortfolioWithClaude,
  generateLatexResumeContent,
  generateColdEmailDraft,
  type PortfolioData,
} from "@/lib/aiAgent";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request body
    const { portfolio, style, companyName, roleTarget } = body;

    if (!portfolio || !style) {
      return NextResponse.json(
        { error: "Missing portfolio or style" },
        { status: 400 }
      );
    }

    // Validate style
    if (!["modern", "minimal", "creative"].includes(style)) {
      return NextResponse.json(
        { error: "Invalid style. Must be: modern, minimal, or creative" },
        { status: 400 }
      );
    }

    // Step 1: Analyze portfolio with Claude
    console.log("[Resume Generator] Analyzing portfolio with Claude...");
    const analysis = await analyzePortfolioWithClaude(portfolio);

    // Step 2: Generate LaTeX resume
    console.log("[Resume Generator] Generating LaTeX resume...");
    const latexContent = await generateLatexResumeContent(
      portfolio,
      analysis,
      style
    );

    // Step 3: Generate cold email draft (if company name provided)
    let coldEmailDraft = null;
    if (companyName) {
      console.log("[Resume Generator] Generating cold email draft...");
      coldEmailDraft = await generateColdEmailDraft(
        portfolio,
        analysis,
        companyName,
        roleTarget
      );
    }

    // Return success response
    return NextResponse.json(
      {
        success: true,
        data: {
          analysis,
          latex: latexContent,
          email: coldEmailDraft,
          timestamp: new Date().toISOString(),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Resume Generator] Error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to generate resume",
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/resume/templates
 * Get available resume template styles
 */
export async function GET() {
  return NextResponse.json({
    templates: [
      {
        id: "modern",
        name: "Modern",
        description: "Clean, professional design with color accents",
      },
      {
        id: "minimal",
        name: "Minimal",
        description: "Minimal design, maximum impact",
      },
      {
        id: "creative",
        name: "Creative",
        description: "Creative design with visual elements",
      },
    ],
  });
}
