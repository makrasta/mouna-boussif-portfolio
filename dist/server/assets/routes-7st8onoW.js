import { i as getSafeExternalUrl, n as Button, r as cn } from "./router-BUjkL10H.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/components/site/Eyebrow.tsx
/** Small uppercase label with a champagne rule, used above headings. */
function Eyebrow({ children, className }) {
	return /* @__PURE__ */ jsxs("p", {
		className: cn("eyebrow flex items-center gap-3", className),
		children: [/* @__PURE__ */ jsx("span", {
			"aria-hidden": "true",
			className: "h-px w-8 bg-champagne"
		}), children]
	});
}
// src/components/site/Section.tsx
/** Full-width page band with consistent editorial padding and a centred content column. */
function Section({ className, children, ...props }) {
	return /* @__PURE__ */ jsx("section", {
		className: cn("scroll-mt-24 px-5 py-20 sm:px-8 md:py-28", className),
		...props,
		children: /* @__PURE__ */ jsx("div", {
			className: "mx-auto w-full max-w-content",
			children
		})
	});
}
// src/components/site/SectionHeading.tsx
/** Editorial heading block: eyebrow, serif title, and optional supporting copy. */
function SectionHeading({ eyebrow, title, description, align = "left", className }) {
	const centred = align === "center";
	return /* @__PURE__ */ jsxs("header", {
		className: cn("max-w-reading space-y-6", centred && "mx-auto text-center", className),
		children: [
			eyebrow && /* @__PURE__ */ jsx(Eyebrow, {
				className: cn(centred && "justify-center"),
				children: eyebrow
			}),
			/* @__PURE__ */ jsx("h2", {
				className: "font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl",
				children: title
			}),
			description && /* @__PURE__ */ jsx("p", {
				className: "text-base leading-relaxed text-muted-foreground sm:text-lg",
				children: description
			})
		]
	});
}
// src/data/expertise.ts
var expertiseSkills = [
	{
		id: "creative-research",
		title: "Creative Research",
		description: "Uncovering product truths, category patterns, and competitive whitespace before a single line is written."
	},
	{
		id: "audience-customer-insights",
		title: "Audience & Customer Insights",
		description: "Mapping real customer language, desires, and hesitations so every message feels grounded in lived experience."
	},
	{
		id: "creative-angle-development",
		title: "Creative Angle Development",
		description: "Shaping distinct entry points and positioning hooks that give an offer a clear reason to matter."
	},
	{
		id: "direct-response-copywriting",
		title: "Direct Response Copywriting",
		description: "Structuring persuasive copy that guides readers naturally from initial curiosity to clear action."
	},
	{
		id: "ugc-video-scriptwriting",
		title: "UGC & Video Scriptwriting",
		description: "Writing conversational, story-driven scripts with deliberate pacing, hooks, and visual cues for human delivery."
	},
	{
		id: "advertising-concepts",
		title: "Advertising Concepts",
		description: "Translating strategic insight into original campaign ideas built to earn attention in crowded feeds."
	},
	{
		id: "awareness-level-strategy",
		title: "Awareness-Level Strategy",
		description: "Calibrating framing and narrative depth to meet audiences at problem-, solution-, or product-aware stages."
	},
	{
		id: "static-ad-copywriting",
		title: "Static Ad Copywriting",
		description: "Distilling an angle into sharp headlines and visual-copy pairings that communicate value at a glance."
	}
];
var toolkitCategories = [
	{
		id: "research-intelligence",
		title: "RESEARCH & INTELLIGENCE",
		tools: [
			"Meta Ads Library",
			"GetHookd",
			"Google Trends"
		]
	},
	{
		id: "creative-production",
		title: "CREATIVE & PRODUCTION",
		tools: [
			"Claude",
			"Canva",
			"CapCut",
			"ElevenLabs"
		]
	},
	{
		id: "organization-collaboration",
		title: "ORGANIZATION & COLLABORATION",
		tools: [
			"Trello",
			"Frame.io",
			"Notion",
			"Evernote"
		]
	}
];
// src/components/site/ExpertiseSection.tsx
/** Numbered editorial skill card for the Expertise grid. */
function ExpertiseCard({ skill, index }) {
	const numberLabel = String(index + 1).padStart(2, "0");
	return /* @__PURE__ */ jsxs("li", {
		className: "group flex flex-col border border-line bg-ivory/85 p-6 transition-[border-color,background-color,box-shadow] duration-300 hover:border-burgundy/40 hover:bg-ivory hover:shadow-[0_18px_36px_-28px_rgba(84,26,42,0.45)] motion-reduce:transition-none sm:p-7",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ jsx("span", {
					className: "font-display text-sm tracking-[0.14em] text-burgundy/85 italic transition-colors duration-300 group-hover:text-burgundy motion-reduce:transition-none",
					children: numberLabel
				}), /* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					className: "h-px flex-1 bg-champagne/50 transition-colors duration-300 group-hover:bg-burgundy/35 motion-reduce:transition-none"
				})]
			}),
			/* @__PURE__ */ jsx("h3", {
				className: "mt-5 font-display text-[1.6rem] leading-[1.15] text-ink transition-colors duration-300 group-hover:text-burgundy motion-reduce:transition-none",
				children: skill.title
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-3 text-sm leading-[1.65] text-muted-foreground text-pretty",
				children: skill.description
			})
		]
	});
}
/** Minimal categorized tool list for the Toolkit subsection. */
function ToolkitCategoryGroup({ category }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-col",
		children: [/* @__PURE__ */ jsx("h4", {
			className: "border-b border-champagne/60 pb-3 text-[0.7rem] leading-snug font-semibold tracking-[0.24em] text-burgundy uppercase md:flex md:min-h-11 md:items-end",
			children: category.title
		}), /* @__PURE__ */ jsx("ul", {
			className: "mt-4 flex flex-wrap gap-2.5",
			children: category.tools.map((tool) => /* @__PURE__ */ jsx("li", {
				className: "inline-flex items-center rounded-[2px] border border-line bg-ivory/90 px-3.5 py-2 text-sm font-medium tracking-[0.01em] text-ink/90 transition-[border-color,background-color,color] duration-200 hover:border-burgundy/45 hover:bg-ivory hover:text-burgundy motion-reduce:transition-none",
				children: tool
			}, tool))
		})]
	});
}
/** Editorial Expertise & Toolkit section placed after About on the homepage. */
function ExpertiseSection() {
	return /* @__PURE__ */ jsxs(Section, {
		id: "expertise",
		className: "border-t border-line bg-cream/60",
		children: [
			/* @__PURE__ */ jsx(SectionHeading, {
				eyebrow: "EXPERTISE",
				title: /* @__PURE__ */ jsxs(Fragment, { children: ["What I Bring ", /* @__PURE__ */ jsx("em", {
					className: "text-burgundy italic",
					children: "to the Table"
				})] })
			}),
			/* @__PURE__ */ jsx("ol", {
				className: "mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4",
				children: expertiseSkills.map((skill, index) => /* @__PURE__ */ jsx(ExpertiseCard, {
					skill,
					index
				}, skill.id))
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-16 border-t border-line pt-14 md:mt-20 md:pt-16",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "max-w-reading space-y-3",
					children: [/* @__PURE__ */ jsx(Eyebrow, { children: "Toolkit" }), /* @__PURE__ */ jsxs("h3", {
						className: "font-display text-3xl leading-[1.1] text-ink sm:text-4xl",
						children: [
							"The Tools Behind",
							" ",
							/* @__PURE__ */ jsx("em", {
								className: "text-burgundy italic",
								children: "the Work"
							})
						]
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10",
					children: toolkitCategories.map((category) => /* @__PURE__ */ jsx(ToolkitCategoryGroup, { category }, category.id))
				})]
			})
		]
	});
}
// src/lib/images.ts
function cdnImage(src, { width, height, fit = "cover", position = "center", format = "webp", quality = 80 }) {
	const params = new URLSearchParams({
		url: src,
		w: String(width),
		fit,
		position,
		fm: format,
		q: String(quality)
	});
	if (height) params.set("h", String(height));
	return `/.netlify/images?${params.toString()}`;
}
// src/components/site/ScriptCover.tsx
var toneStyles = {
	burgundy: {
		surface: "bg-burgundy",
		text: "text-ivory",
		frame: "border-champagne/70",
		meta: "text-ivory/80"
	},
	deep: {
		surface: "bg-burgundy-deep",
		text: "text-ivory",
		frame: "border-rose/60",
		meta: "text-ivory/75"
	},
	rose: {
		surface: "bg-rose",
		text: "text-burgundy-deep",
		frame: "border-burgundy-deep/50",
		meta: "text-burgundy-deep/85"
	},
	champagne: {
		surface: "bg-champagne",
		text: "text-ink",
		frame: "border-ink/35",
		meta: "text-ink/75"
	},
	cream: {
		surface: "bg-cream",
		text: "text-burgundy-deep",
		frame: "border-burgundy/45",
		meta: "text-burgundy/85"
	}
};
/** Official Google Drive triangle emblem. */
function GoogleDriveIcon({ className }) {
	return /* @__PURE__ */ jsxs("svg", {
		viewBox: "0 0 87.3 78",
		fill: "none",
		"aria-hidden": "true",
		className,
		children: [
			/* @__PURE__ */ jsx("path", {
				d: "M6.6 66.85l3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8H0c0 1.55.4 3.1 1.2 4.5l5.4 9.35z",
				fill: "#0066DA"
			}),
			/* @__PURE__ */ jsx("path", {
				d: "M43.65 25L29.9 1.2c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44A9.06 9.06 0 0 0 0 53h27.5l16.15-28z",
				fill: "#00AC47"
			}),
			/* @__PURE__ */ jsx("path", {
				d: "M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5H59.798l5.852 11.5 7.9 12.3z",
				fill: "#EA4335"
			}),
			/* @__PURE__ */ jsx("path", {
				d: "M43.65 25L57.4 1.2C56.05.4 54.5 0 52.9 0H34.4c-1.6 0-3.15.45-4.5 1.2l13.75 23.8z",
				fill: "#00832D"
			}),
			/* @__PURE__ */ jsx("path", {
				d: "M59.8 53H27.5L13.75 76.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2L59.8 53z",
				fill: "#2684FC"
			}),
			/* @__PURE__ */ jsx("path", {
				d: "M73.4 26.5l-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25 59.8 53h27.45c0-1.55-.4-3.1-1.2-4.5l-12.65-22z",
				fill: "#FFBA00"
			})
		]
	});
}
/**
* Typographic book-style cover for a script. It is decorative: the surrounding
* link or heading supplies the accessible name.
*/
function ScriptCover({ title, category, tone = "burgundy", coverImage, index, interactive = false, className }) {
	const styles = toneStyles[tone];
	return /* @__PURE__ */ jsxs("div", {
		"aria-hidden": "true",
		className: cn("relative isolate flex aspect-[3/4] w-full flex-col overflow-hidden rounded-[2px] shadow-[0_22px_40px_-28px_rgba(84,26,42,0.6)] transition-[transform,box-shadow] duration-500 ease-out motion-reduce:transition-none", styles.surface, styles.text, className),
		children: [
			coverImage && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("img", {
				src: cdnImage(coverImage, {
					width: 720,
					height: 960
				}),
				alt: "",
				loading: "lazy",
				className: "absolute inset-0 -z-10 h-full w-full object-cover"
			}), /* @__PURE__ */ jsx("span", { className: "absolute inset-0 -z-10 bg-burgundy-deep/35" })] }),
			/* @__PURE__ */ jsx("span", { className: cn("pointer-events-none absolute inset-3 border", styles.frame) }),
			/* @__PURE__ */ jsxs("div", {
				className: "relative flex h-full flex-col justify-between gap-6 p-7 sm:p-8",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-start justify-between gap-4",
						children: [/* @__PURE__ */ jsx("span", {
							className: cn("text-[0.62rem] leading-[1.45] font-semibold tracking-[0.24em] uppercase text-pretty", styles.meta),
							children: category
						}), index && /* @__PURE__ */ jsx("span", {
							className: "shrink-0 whitespace-nowrap font-display text-sm italic opacity-85",
							children: index
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "flex flex-1 items-center justify-center",
						children: /* @__PURE__ */ jsx(GoogleDriveIcon, { className: cn("h-9 w-10 transition-transform duration-300 ease-out motion-reduce:transition-none", interactive ? "opacity-95 group-hover:scale-110 group-hover:opacity-100 group-focus-visible:scale-110 motion-reduce:group-hover:scale-100" : "opacity-85") })
					}),
					/* @__PURE__ */ jsx("p", {
						className: "font-display text-3xl leading-[1.04] text-pretty sm:text-4xl",
						children: title
					})
				]
			})
		]
	});
}
// src/components/site/ScriptCard.tsx
/**
* Editorial script card combining the book-style cover with category, title,
* and description. Links directly to the script's Google Drive document when
* `driveUrl` is provided; otherwise remains static and non-clickable.
*/
function ScriptCard({ script, index }) {
	const driveHref = getSafeExternalUrl(script.driveUrl);
	const edition = `No. ${String(index + 1).padStart(2, "0")}`;
	const content = /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(ScriptCover, {
		title: script.title,
		category: script.category,
		tone: script.tone,
		coverImage: script.coverImage,
		index: edition,
		interactive: Boolean(driveHref),
		className: cn(driveHref && "group-hover:-translate-y-1.5 group-hover:shadow-[0_28px_48px_-24px_rgba(84,26,42,0.55)] group-focus-visible:-translate-y-1.5 motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0")
	}), /* @__PURE__ */ jsxs("div", {
		className: "mt-5 flex flex-1 flex-col text-left",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "text-[0.68rem] leading-[1.45] font-semibold tracking-[0.24em] text-taupe uppercase text-pretty",
				children: script.category
			}),
			/* @__PURE__ */ jsx("h3", {
				className: cn("mt-2 font-display text-2xl leading-[1.18] text-ink text-pretty", driveHref && "transition-colors duration-300 group-hover:text-burgundy group-focus-visible:text-burgundy motion-reduce:transition-none"),
				children: script.title
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-2.5 text-sm leading-relaxed text-muted-foreground text-pretty",
				children: script.description
			}),
			driveHref && /* @__PURE__ */ jsxs("span", {
				className: "mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.68rem] font-semibold tracking-[0.24em] text-burgundy uppercase opacity-0 translate-y-0.5 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-85 motion-reduce:translate-y-0 motion-reduce:transition-none",
				children: [/* @__PURE__ */ jsx("span", { children: "VIEW SCRIPT" }), /* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					className: "transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0",
					children: "↗"
				})]
			})
		]
	})] });
	if (!driveHref) return /* @__PURE__ */ jsx("div", {
		className: "flex h-full flex-col",
		children: content
	});
	return /* @__PURE__ */ jsx("a", {
		href: driveHref,
		target: "_blank",
		rel: "noopener noreferrer",
		className: "group flex h-full flex-col rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background",
		children: content
	});
}
// src/components/site/SocialLinks.tsx
function LinkedInIcon() {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 24 24",
		fill: "currentColor",
		fillRule: "evenodd",
		"aria-hidden": "true",
		className: "size-6",
		children: /* @__PURE__ */ jsx("path", { d: "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" })
	});
}
function WhatsAppIcon() {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 24 24",
		fill: "currentColor",
		fillRule: "evenodd",
		"aria-hidden": "true",
		className: "size-6",
		children: /* @__PURE__ */ jsx("path", { d: "M12.04 2a9.9 9.9 0 0 0-8.48 15.01L2 22l5.15-1.35A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 0 1 0 16.2 8.04 8.04 0 0 1-4.12-1.13l-.3-.18-3.06.8.82-2.98-.2-.31A8.1 8.1 0 0 1 12.04 3.8zm-3.17 4.4c-.2 0-.52.08-.8.38-.27.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.09 3.34 5.15 4.55 2.55 1 3.07.8 3.62.75.55-.05 1.79-.73 2.04-1.44.25-.7.25-1.31.18-1.44-.08-.12-.28-.2-.58-.35-.3-.15-1.79-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.79-1.68-2.09-.18-.3-.02-.46.13-.61.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.66-1.63-.92-2.23-.23-.57-.47-.5-.66-.51h-.56z" })
	});
}
/**
* Horizontal row of LinkedIn and WhatsApp icons for the Contact section.
* Icons link externally when their URL is provided, and remain non-clickable
* when empty.
*/
function SocialLinks({ linkedinUrl, whatsappUrl }) {
	return /* @__PURE__ */ jsx("div", {
		className: "mt-8 flex items-center justify-center gap-5",
		children: [{
			label: "LinkedIn",
			url: linkedinUrl,
			Icon: LinkedInIcon
		}, {
			label: "WhatsApp",
			url: whatsappUrl,
			Icon: WhatsAppIcon
		}].map(({ label, url, Icon }) => {
			const href = getSafeExternalUrl(url);
			if (!href) return /* @__PURE__ */ jsx("span", {
				role: "img",
				"aria-label": label,
				className: "inline-flex size-11 items-center justify-center text-burgundy",
				children: /* @__PURE__ */ jsx(Icon, {})
			}, label);
			return /* @__PURE__ */ jsx("a", {
				href,
				target: "_blank",
				rel: "noopener noreferrer",
				"aria-label": label,
				className: "inline-flex size-11 items-center justify-center rounded-sm text-burgundy transition-[color,transform] duration-200 hover:-translate-y-0.5 hover:text-burgundy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0",
				children: /* @__PURE__ */ jsx(Icon, {})
			}, label);
		})
	});
}
// src/data/scripts.ts
var featuredScripts = [
	{
		slug: "placeholder-script-one",
		title: "Script 01",
		category: "Ad Format: UGC ",
		description: "Awareness Level: Problem-Aware → Solution-Aware → Product-Aware Creative Angle: The Loss of Independence, from Struggling with Everyday Movements to Regaining Mobility",
		tone: "burgundy",
		driveUrl: "https://docs.google.com/document/d/1jNE16fs6w2FGgqIZW0gPP0POShtP2rPM/edit?usp=sharing&ouid=117356317101488446445&rtpof=true&sd=true  "
	},
	{
		slug: "placeholder-script-two",
		title: "Script 02 ",
		category: "Ad Format: UGC / Testimonial VSL",
		description: " Awareness Level: Problem-Aware → Solution-Aware → Product-AwareCreative Angle: The Cortisol VS Sleep Connection",
		tone: "cream",
		driveUrl: "https://docs.google.com/document/d/16DDbWcbgPCWWj3ucC8HEf92uK5JsfhaP/edit?usp=sharing&ouid=117356317101488446445&rtpof=true&sd=true"
	},
	{
		slug: "placeholder-script-three",
		title: "Script 03 : ",
		category: "Ad Format: UGC / Caregiver son  ",
		description: "Awareness Level: Solution-Aware → Product-AwareCreative Angle: The Fear of Surgery : Finding an Alternative for Someone You Care About ",
		tone: "champagne",
		driveUrl: "https://docs.google.com/document/d/1zmH38EloiJRSq-OK3Be3yo46BJ3r2oV4/edit?usp=sharing&ouid=117356317101488446445&rtpof=true&sd=true"
	},
	{
		slug: "placeholder-script-three",
		title: "Script 04",
		category: "Ad Format: Educational VSL ",
		description: "Awareness Level: Problem-Aware → Solution-Aware → Product-AwareCreative Angle: The Four Warning Signs, What's Happening Inside Your Knees?",
		tone: "cream",
		driveUrl: "https://docs.google.com/document/d/1G_A6CgvGJ2Ehv3XpdC3Ooe3-9qg2ChemnKharUpXsgU/edit?usp=sharing"
	},
	{
		slug: "placeholder-script-three",
		title: "Script 05",
		category: "Ad Format: Authority  ",
		description: "Awareness Level: Problem-Aware → Solution-Aware → Product-Aware Creative Angle: The Hidden Cause of Hip Pain : Understanding the Three Internal Joint Problems",
		tone: "champagne",
		driveUrl: "https://docs.google.com/document/d/1_bF4yoPsdGbq340DU-MRTjmGCD0Bzf97/edit?usp=sharing&ouid=117356317101488446445&rtpof=true&sd=true"
	},
	{
		slug: "placeholder-script-three",
		title: "Script 06",
		category: "Ad Format: UGC  ",
		description: "Awareness Level: Product-Aware Creative Angle: Regaining the Freedom to Move : A Return to Everyday Life",
		tone: "burgundy",
		driveUrl: "https://docs.google.com/document/d/1uceSAfARPsmLcMI6uZN8wkoh2vijoHf-/edit?usp=sharing&ouid=117356317101488446445&rtpof=true&sd=true"
	},
	{
		slug: "placeholder-script-three",
		title: "Script 07",
		category: " Ad Format: UGC / Caregiver Daughter ",
		description: "Awareness Level: Solution-Aware → Product-Aware Creative Angle: A Daughter's Search for a Solution, Helping her Dad Regain His Independence",
		tone: "champagne",
		driveUrl: "https://docs.google.com/document/d/1sWd8_aLrnQL7egfq9kK42eHDwhV4k0-i/edit?usp=sharing&ouid=117356317101488446445&rtpof=true&sd=true"
	},
	{
		slug: "placeholder-script-three",
		title: "Script 08",
		category: " Ad Format: UGC / Caregiver Husband  ",
		description: "Awareness Level: Problem-Aware → Product-Aware Creative Angle: Emotional storytelling from a husband's perspective, highlighting the impact of chronic knee pain on a loved one's independence and quality of life.",
		tone: "burgundy",
		driveUrl: "https://docs.google.com/document/d/1gXA49njQ8uvyWLRGp0toB8JzW7RbAKkXCSlroy6aV88/edit?usp=sharing"
	},
	{
		slug: "placeholder-script-three",
		title: "Script 09",
		category: " Ad Format: UGC / Caregiver Wife  ",
		description: "Awareness Level: Problem-Aware → Product-Aware Creative Angle: Emotional storytelling from a wife's perspective, highlighting the impact of chronic knee pain on her husband's independence, daily routine, and social life.",
		tone: "cream",
		driveUrl: "https://docs.google.com/document/d/1zTeC4E4e9q0CkaQxYE8_uxXSi4FE_42GNBlXGR2WfHk/edit?usp=sharing"
	}
];
// src/routes/index.tsx?tsr-split=component
function Home() {
	return /* @__PURE__ */ jsxs("main", { children: [
		/* @__PURE__ */ jsx(Hero, {}),
		/* @__PURE__ */ jsx(ScriptsPreview, {}),
		/* @__PURE__ */ jsx(About, {}),
		/* @__PURE__ */ jsx(ExpertiseSection, {}),
		/* @__PURE__ */ jsx(Contact, {})
	] });
}
var heroImage = "/img/hero-still-life.png";
var heroRatio = 49 / 40;
function Hero() {
	const heroSrc = (width) => cdnImage(heroImage, {
		width,
		height: Math.round(width / heroRatio),
		position: "left"
	});
	return /* @__PURE__ */ jsx("section", {
		className: "relative scroll-mt-24 overflow-hidden px-5 pt-10 pb-16 sm:px-8 md:pt-14 md:pb-24",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto grid w-full max-w-content items-center gap-12 lg:grid-cols-12 lg:gap-14",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "lg:col-span-6",
				children: [
					/* @__PURE__ */ jsx(Eyebrow, { children: "portfolio " }),
					/* @__PURE__ */ jsxs("h1", {
						className: "mt-5 whitespace-nowrap font-display text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[0.94] font-light tracking-[-0.02em] text-ink",
						children: [
							"Mouna",
							" ",
							/* @__PURE__ */ jsx("em", {
								className: "font-normal text-burgundy italic",
								children: "Boussif"
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-6 max-w-[35rem] space-y-4 text-[1.0625rem] leading-[1.65] text-ink/80 md:text-[1.125rem]",
						style: { textAlign: "justify" },
						children: [
							/* @__PURE__ */ jsx("p", { children: "I believe effective communication starts with understanding people. My background in translation, research, and content creation has shaped the way I approach creative work: with curiosity, attention to detail, and a genuine interest in what makes people think, feel, and act." }),
							/* @__PURE__ */ jsx("p", { children: "I turn research, customer insights, and product knowledge into clear creative strategies and persuasive advertising. My work combines strategic thinking with hands-on copywriting." }),
							/* @__PURE__ */ jsx("p", { children: "I develop campaign angles, identify audience motivations, build messaging frameworks, and write video scripts, UGC concepts, and static ads. I enjoy working at the intersection of psychology, storytelling, and marketing, where a strong idea becomes a message people actually care about." })
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-8 flex flex-wrap items-center gap-4",
						children: [/* @__PURE__ */ jsx(Button, {
							asChild: true,
							size: "lg",
							className: "h-12 rounded-none px-8 tracking-wide",
							children: /* @__PURE__ */ jsx("a", {
								href: "#scripts",
								children: "Explore the scripts"
							})
						}), /* @__PURE__ */ jsx(Button, {
							asChild: true,
							size: "lg",
							variant: "outline",
							className: "h-12 rounded-none border-burgundy/40 bg-transparent px-8 tracking-wide text-burgundy-deep hover:bg-cream",
							children: /* @__PURE__ */ jsx("a", {
								href: "#about",
								children: "About ME"
							})
						})]
					})
				]
			}), /* @__PURE__ */ jsxs("figure", {
				className: "relative mr-4 mb-4 max-w-2xl lg:col-span-6 lg:col-start-7 lg:mr-0 lg:mb-0 lg:max-w-none",
				children: [/* @__PURE__ */ jsx("div", {
					"aria-hidden": "true",
					className: "absolute inset-0 translate-x-4 translate-y-4 border border-champagne"
				}), /* @__PURE__ */ jsx("img", {
					src: heroSrc(980),
					srcSet: `${heroSrc(560)} 560w, ${heroSrc(820)} 820w, ${heroSrc(980)} 980w`,
					sizes: "(min-width: 1024px) 45vw, (min-width: 768px) 672px, 90vw",
					width: 980,
					height: Math.round(980 / heroRatio),
					alt: "A fountain pen resting across an open notebook beside a brass inkwell and a dusty-rose silk ribbon",
					fetchPriority: "high",
					className: "relative aspect-[49/40] w-full object-cover shadow-[0_30px_60px_-40px_rgba(84,26,42,0.55)]"
				})]
			})]
		})
	});
}
function ScriptsPreview() {
	return /* @__PURE__ */ jsxs(Section, {
		id: "scripts",
		className: "border-t border-line",
		children: [/* @__PURE__ */ jsx(SectionHeading, {
			eyebrow: "Scripts Library",
			title: /* @__PURE__ */ jsxs(Fragment, { children: [
				"Every script,",
				" ",
				/* @__PURE__ */ jsx("em", {
					className: "text-burgundy italic",
					children: "a page of its own"
				}),
				"."
			] }),
			description: "A growing library of scripts, each with a cover, its category, and a full reading page. Placeholder covers are shown below until the real scripts are added."
		}), /* @__PURE__ */ jsx("ul", {
			className: "mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-14",
			children: featuredScripts.map((script, index) => /* @__PURE__ */ jsx("li", {
				className: "h-full",
				children: /* @__PURE__ */ jsx(ScriptCard, {
					script,
					index
				})
			}, `${script.slug}-${index}`))
		})]
	});
}
function About() {
	return /* @__PURE__ */ jsx(Section, {
		id: "about",
		className: "bg-cream/60",
		children: /* @__PURE__ */ jsxs("div", {
			className: "grid items-center gap-14 md:grid-cols-12 md:gap-10",
			children: [/* @__PURE__ */ jsx("div", {
				className: "md:col-span-5",
				children: /* @__PURE__ */ jsxs("div", {
					className: "relative aspect-[4/5] overflow-hidden bg-ivory",
					children: [/* @__PURE__ */ jsx("img", {
						src: "/img/Moon.jpeg",
						alt: "Mouna Boussif",
						className: "absolute inset-0 h-full w-full object-cover object-center"
					}), /* @__PURE__ */ jsx("span", {
						"aria-hidden": "true",
						className: "pointer-events-none absolute inset-4 z-10 border border-champagne/70"
					})]
				})
			}), /* @__PURE__ */ jsxs("div", {
				className: "md:col-span-6 md:col-start-7",
				children: [/* @__PURE__ */ jsx(SectionHeading, {
					eyebrow: "About",
					title: "Mouna Boussif"
				}), /* @__PURE__ */ jsxs("div", {
					className: "mt-6 space-y-4 text-[1.0625rem] leading-[1.65] text-ink/80 md:text-[1.125rem]",
					style: { textAlign: "justify" },
					children: [
						/* @__PURE__ */ jsx("p", { children: "I'm a Creative Strategist & Copywriter with a background in translation, research, and content creation." }),
						/* @__PURE__ */ jsx("p", { children: "My approach combines analytical thinking with creative execution I\xA0explore audience behavior, identify customer motivations, and transform insights into compelling advertising concepts." }),
						/* @__PURE__ */ jsx("p", { children: "From developing campaign angles and messaging frameworks to writing UGC scripts, video ads, and static copy, I enjoy building ideas that connect with people and support business objectives." }),
						/* @__PURE__ */ jsx("p", { children: "I bring together research, psychology, storytelling, and direct-response principles to create advertising that feels relevant, persuasive, and human." })
					]
				})]
			})]
		})
	});
}
var LINKEDIN_URL = "https://www.linkedin.com/in/mouna-boussif/";
var WHATSAPP_URL = "https://wa.me/55074753";
var CONTACT_EMAIL = "mooona.boussif@gmail.com";
function Contact() {
	return /* @__PURE__ */ jsx(Section, {
		id: "contact",
		className: "border-t border-line",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-reading text-center",
			children: [
				/* @__PURE__ */ jsx(SectionHeading, {
					align: "center",
					eyebrow: "Contact",
					title: /* @__PURE__ */ jsxs(Fragment, { children: [
						"Let’s write something",
						" ",
						/* @__PURE__ */ jsx("em", {
							className: "text-burgundy italic",
							children: "together"
						}),
						"."
					] }),
					description: "Enquiries and collaborations are welcome."
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-7",
					children: /* @__PURE__ */ jsx("a", {
						href: `mailto:${CONTACT_EMAIL}`,
						className: "inline-block font-display text-[1.4rem] tracking-[0.01em] text-burgundy underline decoration-champagne/80 underline-offset-8 transition-colors duration-200 hover:text-burgundy-deep hover:decoration-burgundy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-reduce:transition-none sm:text-[1.7rem]",
						children: CONTACT_EMAIL
					})
				}),
				/* @__PURE__ */ jsx(SocialLinks, {
					linkedinUrl: LINKEDIN_URL,
					whatsappUrl: WHATSAPP_URL
				})
			]
		})
	});
}
export { Home as component };
