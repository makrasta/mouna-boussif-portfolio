/**
 * Scripts library data.
 *
 * Phase 1 uses clearly marked placeholder entries so the design can be reviewed.
 * Replace these with real scripts in the Scripts Library phase; keep the shape stable
 * so the cover, card, and reading-page components keep working.
 */

export type ScriptTone = "burgundy" | "deep" | "rose" | "champagne" | "cream";

export type ScriptSummary = {
  slug: string;
  title: string;
  category: string;
  description: string;
  tone: ScriptTone;
  /** Optional path to a cover image in /public, for example /covers/slug.png */
  coverImage?: string;
  /** Google Drive URL for the script document; leave empty or omit if not linked yet */
  driveUrl?: string;
};

// PLACEHOLDER entries: titles, categories, and descriptions are stand-ins, not real work.
export const featuredScripts: ScriptSummary[] = [
  {
    slug: "placeholder-script-one",
    title: "Script 01",
    category: "Ad Format: UGC ",
    description:
      "Awareness Level: Problem-Aware → Solution-Aware → Product-Aware Creative Angle: The Loss of Independence, from Struggling with Everyday Movements to Regaining Mobility",
    tone: "burgundy",
    driveUrl: "https://docs.google.com/document/d/1jNE16fs6w2FGgqIZW0gPP0POShtP2rPM/edit?usp=sharing&ouid=117356317101488446445&rtpof=true&sd=true  ",
  },
  {
    slug: "placeholder-script-two",
    title: "Script 02 ",
    category: "Ad Format: UGC / Testimonial VSL",
    description:
      " Awareness Level: Problem-Aware → Solution-Aware → Product-AwareCreative Angle: The Cortisol VS Sleep Connection",
    tone: "cream",
    driveUrl: "https://docs.google.com/document/d/16DDbWcbgPCWWj3ucC8HEf92uK5JsfhaP/edit?usp=sharing&ouid=117356317101488446445&rtpof=true&sd=true",
  },
  {
    slug: "placeholder-script-three",
    title: "Script 03 : ",
    category: "Ad Format: UGC / Caregiver son  ",
    description: 
    "Awareness Level: Solution-Aware → Product-AwareCreative Angle: The Fear of Surgery : Finding an Alternative for Someone You Care About ",
    tone: "champagne",
    driveUrl: "https://docs.google.com/document/d/1zmH38EloiJRSq-OK3Be3yo46BJ3r2oV4/edit?usp=sharing&ouid=117356317101488446445&rtpof=true&sd=true",
  },
  {
    slug: "placeholder-script-three",
    title: "Script 04",
    category: "Ad Format: Educational VSL ",
    description:
      "Awareness Level: Problem-Aware → Solution-Aware → Product-AwareCreative Angle: The Four Warning Signs, What's Happening Inside Your Knees?",
    tone: "cream",
    driveUrl: "https://docs.google.com/document/d/1G_A6CgvGJ2Ehv3XpdC3Ooe3-9qg2ChemnKharUpXsgU/edit?usp=sharing",
  },
  {
    slug: "placeholder-script-three",
    title: "Script 05",
    category: "Ad Format: Authority  ",
    description:
      "Awareness Level: Problem-Aware → Solution-Aware → Product-Aware Creative Angle: The Hidden Cause of Hip Pain : Understanding the Three Internal Joint Problems",
    tone: "champagne",
    driveUrl: "https://docs.google.com/document/d/1_bF4yoPsdGbq340DU-MRTjmGCD0Bzf97/edit?usp=sharing&ouid=117356317101488446445&rtpof=true&sd=true",
  },
  {
    slug: "placeholder-script-three",
    title: "Script 06",
    category: "Ad Format: UGC  ",
    description:
      "Awareness Level: Product-Aware Creative Angle: Regaining the Freedom to Move : A Return to Everyday Life",
    tone: "burgundy",
    driveUrl: "https://docs.google.com/document/d/1uceSAfARPsmLcMI6uZN8wkoh2vijoHf-/edit?usp=sharing&ouid=117356317101488446445&rtpof=true&sd=true",
  },
  {
    slug: "placeholder-script-three",
    title: "Script 07",
    category: " Ad Format: UGC / Caregiver Daughter ",
    description:
      "Awareness Level: Solution-Aware → Product-Aware Creative Angle: A Daughter's Search for a Solution, Helping her Dad Regain His Independence",
    tone: "champagne",
    driveUrl: "https://docs.google.com/document/d/1sWd8_aLrnQL7egfq9kK42eHDwhV4k0-i/edit?usp=sharing&ouid=117356317101488446445&rtpof=true&sd=true",
  },
  {
    slug: "placeholder-script-three",
    title: "Script 08",
    category: " Ad Format: UGC / Caregiver Husband  ",
    description:
      "Awareness Level: Problem-Aware → Product-Aware Creative Angle: Emotional storytelling from a husband's perspective, highlighting the impact of chronic knee pain on a loved one's independence and quality of life.",
    tone: "burgundy",
    driveUrl: "https://docs.google.com/document/d/1gXA49njQ8uvyWLRGp0toB8JzW7RbAKkXCSlroy6aV88/edit?usp=sharing",
  },
    {
    slug: "placeholder-script-three",
    title: "Script 09",
    category: " Ad Format: UGC / Caregiver Wife  ",
    description:
      "Awareness Level: Problem-Aware → Product-Aware Creative Angle: Emotional storytelling from a wife's perspective, highlighting the impact of chronic knee pain on her husband's independence, daily routine, and social life.",
    tone: "cream",
    driveUrl: "https://docs.google.com/document/d/1zTeC4E4e9q0CkaQxYE8_uxXSi4FE_42GNBlXGR2WfHk/edit?usp=sharing",
  },
];
