import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/site/Eyebrow";
import { ExpertiseSection } from "@/components/site/ExpertiseSection";
import { ScriptCard } from "@/components/site/ScriptCard";
import { Section } from "@/components/site/Section";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SocialLinks } from "@/components/site/SocialLinks";
import { featuredScripts } from "@/data/scripts";
import { cdnImage } from "@/lib/images";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <main>
      <Hero />
      <ScriptsPreview />
      <About />
      <ExpertiseSection />
      <Contact />
    </main>
  );
}

const heroImage = "/img/hero-still-life.png";
// Frame ratio of the hero image (49:40). The source has a second photo on its right
// third, so the crop is anchored left to keep only the still life.
const heroRatio = 49 / 40;

function Hero() {
  const heroSrc = (width: number) =>
    cdnImage(heroImage, {
      width,
      height: Math.round(width / heroRatio),
      position: "left",
    });

  return (
    <section className="relative scroll-mt-24 overflow-hidden px-5 pt-10 pb-16 sm:px-8 md:pt-14 md:pb-24">
      <div className="mx-auto grid w-full max-w-content items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <Eyebrow>portfolio </Eyebrow>
       <h1 className="mt-5 whitespace-nowrap font-display text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[0.94] font-light tracking-[-0.02em] text-ink">
  Mouna{" "}
  <em className="font-normal text-burgundy italic">Boussif</em>
</h1>
          <div
  className="mt-6 max-w-[35rem] space-y-4 text-[1.0625rem] leading-[1.65] text-ink/80 md:text-[1.125rem]"
  style={{ textAlign: "justify" }}
>
            <p>
              I believe effective communication starts with understanding
              people. My background in translation, research, and content
              creation has shaped the way I approach creative work: with
              curiosity, attention to detail, and a genuine interest in what
              makes people think, feel, and act.
            </p>
            <p>
              I turn research, customer insights, and product knowledge into
              clear creative strategies and persuasive advertising. My work
              combines strategic thinking with hands-on copywriting.
            </p>
            <p>
              I develop campaign angles, identify audience motivations, build
              messaging frameworks, and write video scripts, UGC concepts, and
              static ads. I enjoy working at the intersection of psychology,
              storytelling, and marketing, where a strong idea becomes a message
              people actually care about.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-none px-8 tracking-wide"
            >
              <a href="#scripts">Explore the scripts</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-none border-burgundy/40 bg-transparent px-8 tracking-wide text-burgundy-deep hover:bg-cream"
            >
              <a href="#about">About ME</a>
            </Button>
          </div>
        </div>

        <figure className="relative mr-4 mb-4 max-w-2xl lg:col-span-6 lg:col-start-7 lg:mr-0 lg:mb-0 lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-4 translate-y-4 border border-champagne"
          />
          <img
            src={heroSrc(980)}
            srcSet={`${heroSrc(560)} 560w, ${heroSrc(820)} 820w, ${heroSrc(980)} 980w`}
            sizes="(min-width: 1024px) 45vw, (min-width: 768px) 672px, 90vw"
            width={980}
            height={Math.round(980 / heroRatio)}
            alt="A fountain pen resting across an open notebook beside a brass inkwell and a dusty-rose silk ribbon"
            fetchPriority="high"
            className="relative aspect-[49/40] w-full object-cover shadow-[0_30px_60px_-40px_rgba(84,26,42,0.55)]"
          />
        </figure>
      </div>
    </section>
  );
}

function ScriptsPreview() {
  return (
    <Section id="scripts" className="border-t border-line">
      <SectionHeading
        eyebrow="Scripts Library"
        title={
          <>
            Ideas built to connect,{" "}
            <em className="text-burgundy italic">Copy crafted to convert.</em>
          </>
        }
        description="A collection of advertising scripts developed across different formats, audiences, and awareness levels. Each piece reflects a creative approach to audience insights, storytelling, and persuasive messaging."
      />

      <ul className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-14">
        {featuredScripts.map((script, index) => (
          <li key={`${script.slug}-${index}`} className="h-full">
            <ScriptCard script={script} index={index} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function About() {
  return (
    <Section id="about" className="bg-cream/60">
      <div className="grid items-center gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
          <img
          src="/img/Moon.jpeg"
          alt="Mouna Boussif"
    className="absolute inset-0 h-full w-full object-cover object-center"
  />
  <span
    aria-hidden="true"
    className="pointer-events-none absolute inset-4 z-10 border border-champagne/70"
  />
</div>
            
        </div>
        <div className="md:col-span-6 md:col-start-7">
  <SectionHeading
    eyebrow="About Me"
    title="Mouna Boussif"
  />

  <div
    className="mt-6 space-y-4 text-[1.0625rem] leading-[1.65] text-ink/80 md:text-[1.125rem]"
    style={{ textAlign: "justify" }}
  >
    <p>
      I'm a Creative Strategist & Copywriter with a background in translation,
      research, and content creation.
    </p>

    <p>
        My approach combines analytical thinking with creative execution I&nbsp;explore audience behavior, identify customer motivations, and transform insights
      into compelling advertising concepts.
    </p>

    <p>
      From developing campaign angles and messaging frameworks to writing UGC
      scripts, video ads, and static copy, I enjoy building ideas that connect
      with people and support business objectives.
    </p>

    <p>
      I bring together research, psychology, storytelling, and direct-response
      principles to create advertising that feels relevant, persuasive, and human.
    </p>
  </div>
</div>
      </div>
    </Section>
  );
}

const LINKEDIN_URL = "https://www.linkedin.com/in/mouna-boussif/";
const WHATSAPP_URL = "https://wa.me/55074753";
const CONTACT_EMAIL = "mooona.boussif@gmail.com";

function Contact() {
  return (
    <Section id="contact" className="border-t border-line">
      <div className="mx-auto max-w-reading text-center">
        <SectionHeading
          align="center"
          eyebrow="Contact"
          title={
            <>
              Let&rsquo;s write something{" "}
              <em className="text-burgundy italic">together</em>.
            </>
          }
          description="Enquiries and collaborations are welcome."
        />
        <div className="mt-7">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-block font-display text-[1.4rem] tracking-[0.01em] text-burgundy underline decoration-champagne/80 underline-offset-8 transition-colors duration-200 hover:text-burgundy-deep hover:decoration-burgundy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-reduce:transition-none sm:text-[1.7rem]"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
        <SocialLinks linkedinUrl={LINKEDIN_URL} whatsappUrl={WHATSAPP_URL} />
      </div>
    </Section>
  );
}
