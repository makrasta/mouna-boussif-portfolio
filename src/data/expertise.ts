/**
 * Expertise and toolkit data for the homepage.
 *
 * Add, remove, or rename skills and tools here without touching layout code.
 */

export type ExpertiseSkill = {
  id: string;
  title: string;
  description: string;
};

export type ToolkitCategory = {
  id: string;
  title: string;
  tools: readonly string[];
};

export const expertiseSkills: readonly ExpertiseSkill[] = [
  {
    id: "creative-research",
    title: "Creative Research",
    description:
      "Uncovering product truths, category patterns, and competitive whitespace before a single line is written.",
  },
  {
    id: "audience-customer-insights",
    title: "Audience & Customer Insights",
    description:
      "Mapping real customer language, desires, and hesitations so every message feels grounded in lived experience.",
  },
  {
    id: "creative-angle-development",
    title: "Creative Angle Development",
    description:
      "Shaping distinct entry points and positioning hooks that give an offer a clear reason to matter.",
  },
  {
    id: "direct-response-copywriting",
    title: "Direct Response Copywriting",
    description:
      "Structuring persuasive copy that guides readers naturally from initial curiosity to clear action.",
  },
  {
    id: "ugc-video-scriptwriting",
    title: "UGC & Video Scriptwriting",
    description:
      "Writing conversational, story-driven scripts with deliberate pacing, hooks, and visual cues for human delivery.",
  },
  {
    id: "advertising-concepts",
    title: "Advertising Concepts",
    description:
      "Translating strategic insight into original campaign ideas built to earn attention in crowded feeds.",
  },
  {
    id: "awareness-level-strategy",
    title: "Awareness-Level Strategy",
    description:
      "Calibrating framing and narrative depth to meet audiences at problem-, solution-, or product-aware stages.",
  },
  {
    id: "static-ad-copywriting",
    title: "Static Ad Copywriting",
    description:
      "Distilling an angle into sharp headlines and visual-copy pairings that communicate value at a glance.",
  },
];

export const toolkitCategories: readonly ToolkitCategory[] = [
  {
    id: "research-intelligence",
    title: "RESEARCH & INTELLIGENCE",
    tools: ["Meta Ads Library", "GetHookd", "Google Trends"],
  },
  {
    id: "creative-production",
    title: "CREATIVE & PRODUCTION",
    tools: ["Claude", "Canva", "CapCut", "ElevenLabs"],
  },
  {
    id: "organization-collaboration",
    title: "ORGANIZATION & COLLABORATION",
    tools: ["Trello", "Frame.io", "Notion" , "Evernote"],
  },
];
