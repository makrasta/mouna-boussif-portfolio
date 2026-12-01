import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ExpertiseSection } from "./ExpertiseSection";

describe("ExpertiseSection", () => {
  it("renders the expertise heading and all eight numbered skills", () => {
    render(<ExpertiseSection />);

    expect(screen.getByText("EXPERTISE")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "What I Bring to the Table" }),
    ).toBeInTheDocument();

    const expectedSkills = [
      "Creative Research",
      "Audience & Customer Insights",
      "Creative Angle Development",
      "Direct Response Copywriting",
      "UGC & Video Scriptwriting",
      "Advertising Concepts",
      "Awareness-Level Strategy",
      "Static Ad Copywriting",
    ];

    expectedSkills.forEach((title, index) => {
      expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
      expect(
        screen.getByText(String(index + 1).padStart(2, "0")),
      ).toBeInTheDocument();
    });
  });

  it("renders the toolkit subsection with all three categories and tools", () => {
    render(<ExpertiseSection />);

    expect(
      screen.getByRole("heading", { name: "The Tools Behind the Work" }),
    ).toBeInTheDocument();

    const expectedCategories = [
      "RESEARCH & INTELLIGENCE",
      "CREATIVE & PRODUCTION",
      "ORGANIZATION & COLLABORATION",
    ];

    expectedCategories.forEach((category) => {
      expect(
        screen.getByRole("heading", { name: category }),
      ).toBeInTheDocument();
    });

    const expectedTools = [
      "Meta Ads Library",
      "GetHookd",
      "Google Trends",
      "Claude",
      "Canva",
      "CapCut",
      "ElevenLabs",
      "Trello",
      "Frame.io",
      "Notion",
    ];

    expectedTools.forEach((tool) => {
      expect(screen.getByText(tool)).toBeInTheDocument();
    });
  });
});
