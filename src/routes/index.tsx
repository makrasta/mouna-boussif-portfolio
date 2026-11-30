import { createFileRoute } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { Eyebrow } from '@/components/site/Eyebrow'
import { ScriptCover } from '@/components/site/ScriptCover'
import { Section } from '@/components/site/Section'
import { SectionHeading } from '@/components/site/SectionHeading'
import { featuredScripts } from '@/data/scripts'
import { cdnImage } from '@/lib/images'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <main>
      <Hero />
      <ScriptsPreview />
      <About />
      <Contact />
    </main>
  )
}

const heroImage = '/img/hero-still-life.png'
// Frame ratio of the hero image (49:40). The source has a second photo on its right
// third, so the crop is anchored left to keep only the still life.
const heroRatio = 49 / 40

function Hero() {
  const heroSrc = (width: number) =>
    cdnImage(heroImage, {
      width,
      height: Math.round(width / heroRatio),
      position: 'left',
    })

  return (
    <section className="relative overflow-hidden px-5 pt-14 pb-20 sm:px-8 md:pt-20 md:pb-28">
      <div className="mx-auto grid w-full max-w-content items-center gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7 lg:col-span-6">
          <Eyebrow>Copywriter &amp; Scriptwriter</Eyebrow>
          <h1 className="mt-8 font-display text-[clamp(3.75rem,9.5vw,8rem)] leading-[0.9] font-light tracking-[-0.02em] text-ink">
            Mouna
            <br />
            <em className="font-normal text-burgundy italic">Boussif</em>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/80 sm:text-xl">
            Words written for the screen and the page, shaped by a clear voice
            and built for the moment a story needs to be felt.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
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
              <a href="#about">About Mouna</a>
            </Button>
          </div>
        </div>

        <figure className="relative md:col-span-5 md:col-start-8 lg:col-span-6 lg:col-start-7">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-4 translate-y-4 border border-champagne"
          />
          <img
            src={heroSrc(980)}
            srcSet={`${heroSrc(560)} 560w, ${heroSrc(820)} 820w, ${heroSrc(980)} 980w`}
            sizes="(min-width: 768px) 40vw, 90vw"
            width={980}
            height={Math.round(980 / heroRatio)}
            alt="A fountain pen resting across an open notebook beside a brass inkwell and a dusty-rose silk ribbon"
            fetchPriority="high"
            className="relative aspect-[49/40] w-full object-cover shadow-[0_30px_60px_-40px_rgba(84,26,42,0.55)]"
          />
        </figure>
      </div>
    </section>
  )
}

function ScriptsPreview() {
  return (
    <Section id="scripts" className="border-t border-line">
      <SectionHeading
        eyebrow="Scripts Library"
        title={
          <>
            Every script, <em className="text-burgundy italic">a page of its own</em>.
          </>
        }
        description="A growing library of scripts, each with a cover, its category, and a full reading page. Placeholder covers are shown below until the real scripts are added."
      />

      <ul className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {featuredScripts.map((script, index) => (
          <li key={script.slug} className="group flex flex-col">
            <ScriptCover
              title={script.title}
              category={script.category}
              tone={script.tone}
              coverImage={script.coverImage}
              index={`No. ${String(index + 1).padStart(2, '0')}`}
              className="group-hover:-translate-y-1 motion-reduce:group-hover:translate-y-0"
            />
            <div className="mt-6 space-y-3">
              <p className="text-[0.68rem] font-semibold tracking-[0.26em] text-taupe uppercase">
                {script.category}
              </p>
              <h3 className="font-display text-2xl leading-tight text-ink">
                {script.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {script.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function About() {
  return (
    <Section id="about" className="bg-cream/60">
      <div className="grid items-center gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <div className="relative flex aspect-[4/5] items-center justify-center bg-ivory">
            <span
              aria-hidden="true"
              className="absolute inset-4 border border-champagne/70"
            />
            <span className="font-display text-7xl italic text-burgundy/80">
              MB
            </span>
          </div>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <SectionHeading
            eyebrow="About"
            title="Mouna Boussif"
            description="Biography to come. A short introduction, your approach to copywriting and scriptwriting, and the work that defines you will be placed here."
          />
        </div>
      </div>
    </Section>
  )
}

function Contact() {
  return (
    <Section id="contact" className="border-t border-line">
      <div className="mx-auto max-w-reading text-center">
        <SectionHeading
          align="center"
          eyebrow="Contact"
          title={
            <>
              Let&rsquo;s write something <em className="text-burgundy italic">together</em>.
            </>
          }
          description="Enquiries and collaborations are welcome. Contact details will be added here."
        />
      </div>
    </Section>
  )
}
