import { Eyebrow } from "@/components/site/Eyebrow";
import { Section } from "@/components/site/Section";
import { SectionHeading } from "@/components/site/SectionHeading";
import {
  expertiseSkills,
  toolkitCategories,
  type ExpertiseSkill,
  type ToolkitCategory,
} from "@/data/expertise";

type ExpertiseCardProps = {
  skill: ExpertiseSkill;
  index: number;
};

/** Numbered editorial skill card for the Expertise grid. */
function ExpertiseCard({ skill, index }: ExpertiseCardProps) {
  const numberLabel = String(index + 1).padStart(2, "0");

  return (
    <li className="group flex flex-col border border-line bg-ivory/85 p-6 transition-[border-color,background-color,box-shadow] duration-300 hover:border-burgundy/40 hover:bg-ivory hover:shadow-[0_18px_36px_-28px_rgba(84,26,42,0.45)] motion-reduce:transition-none sm:p-7">
      <div className="flex items-center gap-3">
        <span className="font-display text-sm tracking-[0.14em] text-burgundy/85 italic transition-colors duration-300 group-hover:text-burgundy motion-reduce:transition-none">
          {numberLabel}
        </span>
        <span
          aria-hidden="true"
          className="h-px flex-1 bg-champagne/50 transition-colors duration-300 group-hover:bg-burgundy/35 motion-reduce:transition-none"
        />
      </div>

      <h3 className="mt-5 font-display text-[1.6rem] leading-[1.15] text-ink transition-colors duration-300 group-hover:text-burgundy motion-reduce:transition-none">
        {skill.title}
      </h3>

      <p className="mt-3 text-sm leading-[1.65] text-muted-foreground text-pretty">
        {skill.description}
      </p>
    </li>
  );
}

type ToolkitCategoryGroupProps = {
  category: ToolkitCategory;
};

/** Minimal categorized tool list for the Toolkit subsection. */
function ToolkitCategoryGroup({ category }: ToolkitCategoryGroupProps) {
  return (
    <div className="flex flex-col">
      <h4 className="border-b border-champagne/60 pb-3 text-[0.7rem] leading-snug font-semibold tracking-[0.24em] text-burgundy uppercase md:flex md:min-h-11 md:items-end">
        {category.title}
      </h4>
      <ul className="mt-4 flex flex-wrap gap-2.5">
        {category.tools.map((tool) => (
          <li
            key={tool}
            className="inline-flex items-center rounded-[2px] border border-line bg-ivory/90 px-3.5 py-2 text-sm font-medium tracking-[0.01em] text-ink/90 transition-[border-color,background-color,color] duration-200 hover:border-burgundy/45 hover:bg-ivory hover:text-burgundy motion-reduce:transition-none"
          >
            {tool}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Editorial Expertise & Toolkit section placed after About on the homepage. */
export function ExpertiseSection() {
  return (
    <Section id="expertise" className="border-t border-line bg-cream/60">
      <SectionHeading
        eyebrow="EXPERTISE"
        title={
          <>
            What I Bring <em className="text-burgundy italic">to the Table</em>
          </>
        }
      />

      <ol className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {expertiseSkills.map((skill, index) => (
          <ExpertiseCard key={skill.id} skill={skill} index={index} />
        ))}
      </ol>

      <div className="mt-16 border-t border-line pt-14 md:mt-20 md:pt-16">
        <div className="max-w-reading space-y-3">
          <Eyebrow>Toolkit</Eyebrow>
          <h3 className="font-display text-3xl leading-[1.1] text-ink sm:text-4xl">
            The Tools Behind{" "}
            <em className="text-burgundy italic">the Work</em>
          </h3>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {toolkitCategories.map((category) => (
            <ToolkitCategoryGroup key={category.id} category={category} />
          ))}
        </div>
      </div>
    </Section>
  );
}
