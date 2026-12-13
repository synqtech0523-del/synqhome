import { useEffect } from "react"
import { articles, companies, homeListings, principles, projects, stages, story, values, type Company, type Project } from "./content"
import { ArticleCard, Badge, ButtonLink, CTA, Eyebrow, Footer, Header, Heading, Icon, Intro, PhotoHero, Picture, PropertyCard, Section, Svg, TextLink, card, companyUrl, contactUrl, copy, grid2, grid3, largeCopy, projectUrl, title1, title2, title3, urls, wrap } from "./ui"
import { ArticleDetail, Contact, Estate, Media, Projects } from "./views"

function InfoCard({ item, shaded = false, showIcon = true }: { item: string[]; shaded?: boolean; showIcon?: boolean }) {
  const [icon, title, text] = item
  return <article className={`${card} ${shaded ? "bg-soft" : "bg-white"} p-5 lg:p-6`}>
    {showIcon && <div className="mb-3"><Icon name={icon} /></div>}
    <h3 className={title3}>{title}</h3><p className={`${copy} mt-2`}>{text}</p>
  </article>
}

function HomeProject({ project, main = false }: { project: Project; main?: boolean }) {
  return <article className={`${card} flex h-full flex-col`}>
    <Picture file={project.image} alt={`${project.name} residential development`} className={main ? "aspect-[16/10]" : "aspect-[2/1]"} />
    <div className="flex flex-1 flex-col gap-2 p-5 lg:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2"><span className="flex items-center gap-1.5 text-sm text-muted"><Svg file="0bdc52971e34dd13.svg" />{project.location}</span><Badge value={project.status} /></div>
      <h3 className={title3}>{project.name}</h3>
      <p className={copy}>{project.homeSummary}</p>
      <TextLink href={projectUrl(project.slug)} className="mt-auto self-start text-brand" arrow={false}>Explore Project</TextLink>
    </div>
  </article>
}

function Home() {
  const stats = [
    ["3", "Featured Developments", "Admiralty Estate, Charity Estate, and Hilltop Estate across prime Nigerian corridors."],
    ["2", "Member Companies", "Dedicated construction and real estate subsidiaries working in alignment."],
    ["5+", "Residential Property Types", "From 2-bedroom apartments to 5-bedroom luxury detached duplexes."],
  ]
  return <>
    <section className="relative isolate flex min-h-[640px] items-end bg-deep pt-32 pb-10 text-white md:h-[min(1023px,max(720px,100svh))] lg:pb-[62px]">
      <Picture file="123140faa602b97d.png" alt="" className="-z-20" eager fill />
      <div className="absolute inset-0 -z-10 bg-brand/75" aria-hidden="true" />
      <div className={wrap}>
        <Eyebrow className="mb-6 lg:mb-6">SYNQ HOME | PROPERTY DEVELOPMENT GROUP</Eyebrow>
        <h1 className={title1}>Building Spaces.<br />Creating Possibilities.</h1>
        <p className="mt-6 max-w-[670px] text-base leading-7 text-[#f1eef6] lg:text-lg">We develop thoughtfully designed spaces and residential communities that bring people closer to better living across Nigeria.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <ButtonLink href={urls.projects} className="border-[#9a83c7]/50 px-6 py-3.5">Explore Our Projects<Svg file="b2aab4865a6b7a45.svg" /></ButtonLink>
          <ButtonLink href={urls.about} variant="outline" className="px-6 py-3.5">Discover SYNQ HOME</ButtonLink>
        </div>
      </div>
    </section>
    <Section className="border-b border-line">
      <div className={`${grid2} items-center lg:gap-12`}>
        <Heading eyebrow="Our Group" title="More Than Just Buildings.">
          <p className={`${largeCopy} mt-6`}>SYNQ HOME is a Nigerian property development group integrating civil construction, architectural planning, and residential estate management under one coordinated standard.</p>
          <p className={`${copy} mt-4`}>From site infrastructure and structural engineering to community stewardship, we deliver homes built for long-term value, everyday comfort, and enduring confidence.</p>
          <TextLink href={urls.about} className="mt-4 text-brand" arrow={false}>Learn About Us</TextLink>
        </Heading>
        <Picture file="02e27790ebd17289.png" alt="Landscaped contemporary residential building" className="aspect-[4/3] rounded-md" />
      </div>
    </Section>
    <Section tone="panel" size="compact" className="border-b border-line">
      <div className={grid3}>{stats.map(([value, name, description]) => <article key={name} className={`${card} bg-white p-6 lg:p-8`}>
        <p className="font-title text-5xl leading-tight font-bold text-brand">{value}</p><h2 className={`${title3} mt-2`}>{name}</h2><p className={`${copy} mt-2`}>{description}</p>
      </article>)}</div>
      <p className="mt-5 text-right text-sm text-muted">Portfolio presentation figures for illustrative corporate overview.</p>
    </Section>
    <Section className="border-b border-line">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-5"><Heading eyebrow="Our Projects" title="Spaces Designed for Living." /><TextLink href={urls.projects} className="text-brand" arrow={false}>View All Developments</TextLink></div>
      <div className="grid gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-8">
        <HomeProject project={projects[0]} main />
        <div className="grid gap-6">{projects.slice(1).map(p => <HomeProject key={p.slug} project={p} />)}</div>
      </div>
    </Section>
    <Section tone="panel" className="border-b border-line">
      <Heading eyebrow="Member Companies" title="Different Expertise. One Vision." className="mb-8" />
      <div className={grid2}>{companies.map(c => <article key={c.slug} className={`${card} flex flex-col bg-white`}>
        <Picture file={c.homeImage} alt={c.category} className="aspect-[16/10]" />
        <div className="flex flex-1 flex-col p-6 lg:p-8"><Eyebrow className="text-brand">{c.homeCategory}</Eyebrow><h3 className={`${title3} mt-2 uppercase`}>{c.name}</h3><p className={`${copy} mt-3`}>{c.homeSummary}</p><TextLink href={companyUrl(c.slug)} className="mt-2 self-start text-brand" arrow={false}>Explore Company</TextLink></div>
      </article>)}</div>
    </Section>
    <Section className="border-b border-line">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <Heading eyebrow="Why SYNQ HOME" title={<>Principles That Guide<br className="hidden lg:block" /> Every Development.</>} />
        <div className="grid gap-4 sm:grid-cols-2">{values.map(item => <InfoCard key={item[1]} item={item} shaded />)}</div>
      </div>
    </Section>
    <Section tone="panel" id="properties" className="border-b border-line">
      <div className="mb-8 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
        <Heading eyebrow="Property Ownership" title="Your Next Chapter Starts Here."><p className={`${copy} mt-2`}>Illustrative sample listings and pricing shown for portfolio demonstration.</p></Heading>
        <ButtonLink href={urls.projects}>View Available Properties</ButtonLink>
      </div>
      <div className={grid3}>{homeListings.map(unit => <PropertyCard key={unit.id} unit={unit} home action="Inspect Unit" href={contactUrl(`${unit.id} — ${unit.title}`, "Site Inspection", "SYNQ Estates")} />)}</div>
    </Section>
    <Section>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-4"><Heading eyebrow="Media & Updates" title="Latest From SYNQ HOME." /><TextLink href={urls.media} className="text-brand" arrow={false}>Visit Media Centre</TextLink></div>
      <div className={grid3}>{articles.slice(0,3).map(a => <ArticleCard key={a.slug} article={a} home />)}</div>
    </Section>
    <CTA home title="Let's Find Your Place." text="Whether you're looking for your next home or exploring a property opportunity, our team is ready to help." action="Contact Our Team" />
  </>
}

function About() {
  return <>
    <Section tone="deep" size="hero">
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
        <div><Eyebrow className="mb-5 text-[#d9c8f2]">About SYNQ HOME</Eyebrow><h1 className={title1}>Building With Purpose.</h1><p className="mt-5 max-w-[660px] text-base leading-7 text-[#eee9f3] lg:text-lg">SYNQ HOME is a Nigerian property development and real estate group established to raise the standard of residential communities through disciplined engineering, thoughtful architecture, and transparent ownership.</p></div>
        <Picture file="0cd6ecc2133a29ee.png" alt="Architectural detail of a SYNQ HOME development" className="aspect-[4/3] rounded-md" eager />
      </div>
    </Section>
    <Section className="border-b border-line">
      <div className="grid gap-7 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12"><Heading eyebrow="Our Story" title="From Engineering Roots to Integrated Communities." /><div className="max-w-[650px] space-y-4">{story.map(text => <p key={text} className={copy}>{text}</p>)}</div></div>
    </Section>
    <Section tone="panel" className="border-b border-line"><div className={grid3}>{principles.map(item => <InfoCard key={item[1]} item={item} />)}</div></Section>
    <Section className="border-b border-line">
      <div className={grid2}>
        <div><Heading eyebrow="Core Values" title="What We Stand By" className="mb-6" /><div className="grid gap-4 sm:grid-cols-2">{values.map(item => <InfoCard key={item[1]} item={item} showIcon={false} shaded />)}</div></div>
        <div><Heading eyebrow="Development Approach" title="Four-Stage Delivery Discipline" className="mb-6" /><ol className="grid gap-3">
          {stages.map(([name, text], idx) => <li key={name} className={`${card} flex gap-4 p-4 lg:p-5`}><span className="font-id text-sm text-brand">0{idx+1}</span><div><h3 className="font-subtitle text-base font-semibold">{name}</h3><p className={`${copy} mt-1`}>{text}</p></div></li>)}
        </ol></div>
      </div>
    </Section>
    <Section tone="panel">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><Heading eyebrow="Group Structure" title="Specialised Member Companies" /><ButtonLink href={urls.projects}>Explore Our Projects <Svg file="b2aab4865a6b7a45.svg" /></ButtonLink></div>
      <div className={grid2}>{companies.map(c => <a key={c.slug} href={companyUrl(c.slug)} className={`${card} block bg-white p-6 hover:border-brand lg:p-8`}><Eyebrow className="text-brand">{c.groupCategory}</Eyebrow><h3 className={`${title3} mt-2`}>{c.name}</h3><p className={`${copy} mt-3`}>{c.groupText}</p></a>)}</div>
    </Section>
  </>
}

function Members() {
  return <>
    <Intro eyebrow="Operating Subsidiaries" title="A Group Built on Expertise." description="SYNQ HOME serves as the parent brand overseeing two specialised operating companies, combining technical construction execution with residential real estate development and stewardship." />
    <Section>
      <div className="grid gap-8 lg:gap-16">{companies.map((c, idx) => <article key={c.slug} className={`${card} ${grid2} items-center p-5 lg:gap-10 lg:p-10`}>
        <Picture file={c.image} alt={c.category} className={`aspect-video rounded-md ${idx ? "md:order-2" : ""}`} />
        <div>
          <Eyebrow className="text-brand">{c.category}</Eyebrow><h2 className="mt-2 font-title text-[28px] leading-tight font-bold tracking-tight uppercase">{c.name}</h2><p className={`${copy} mt-4`}>{c.summary}</p>
          <Eyebrow className="mt-5">Core Services</Eyebrow>
          <ul className="mt-2 grid gap-x-3 gap-y-2 text-sm text-muted sm:grid-cols-2">{c.services.map(s => <li className="flex items-center gap-2" key={s}><span className="text-brand" aria-hidden="true">⊙</span>{s}</li>)}</ul>
          <ButtonLink href={companyUrl(c.slug)} className="mt-6">Explore {c.name}<Svg file="b2aab4865a6b7a45.svg" /></ButtonLink>
        </div>
      </article>)}</div>
    </Section>
  </>
}

function ProjectTile({ project, short = false }: { project: Project; short?: boolean }) {
  return <a href={projectUrl(project.slug)} className={`${card} block hover:border-brand`}>
    <Picture file={project.image} alt="" className={short ? "aspect-[4/3]" : "aspect-video"} />
    <div className={`p-4 ${short ? "bg-soft" : "lg:p-6"}`}><h3 className={short ? "font-label text-sm font-semibold" : title3}>{project.name}{short && " →"}</h3>{!short && <p className="mt-2 text-sm text-muted">{project.location} · {project.status}</p>}</div>
  </a>
}

function CompanyPage({ company: c }: { company: Company }) {
  const contractors = c === companies[0]
  return <>
    <PhotoHero file={c.image} parent="Member Companies" href={urls.companies} heading={c.name} description={c.hero} contractors={contractors} />
    <Section>
      <div className={`${grid2} items-start lg:gap-12`}>
        <Heading eyebrow="Who We Are" title={c.heading}><p className={`${copy} mt-4`}>{c.description}</p></Heading>
        <div className={`${card} bg-panel p-6 lg:p-8`}><Eyebrow className="mb-4 text-brand">{c.philosophyLabel}</Eyebrow><h2 className={title3}>{c.philosophy}</h2><p className={`${copy} mt-4`}>{c.philosophyText}</p></div>
      </div>
    </Section>
    <Section tone="panel" className="border-y border-line">
      <Heading eyebrow={c.capabilitiesLabel} title={c.capabilitiesTitle} className="mb-8 lg:mb-12" />
      <div className={grid3}>{c.capabilities.map(item => <InfoCard item={item} key={item[1]} />)}</div>
    </Section>
    <Section>
      {contractors ? <div className={`${grid2} items-center lg:gap-12`}>
        <Heading eyebrow="Selected Execution" title="Delivering Charity Estate & Admiralty Estate">
          <p className={`${copy} mt-4`}>SYNQ Contractors serves as lead civil and building contractor for SYNQ HOME's flagship estates, overseeing foundation piling in coastal Lekki and hillside earthworks in Guzape, Abuja.</p>
          <ul className="mt-4 grid gap-2.5 text-sm">{["Verified material sourcing and concrete cube testing", "Structured HSE compliance on every active site", "Clear milestone reporting for institutional partners"].map(s => <li key={s} className="flex items-center gap-2.5"><Svg file="9941b5101dc526d6.svg" />{s}</li>)}</ul>
        </Heading>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">{projects.slice(0,2).map(p => <ProjectTile key={p.slug} project={p} short />)}</div>
      </div> : <>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-4"><Heading eyebrow="Portfolio" title="Featured Residential Developments" /><TextLink href={urls.projects} className="text-brand">View All Projects</TextLink></div>
        <div className={grid3}>{projects.map(p => <ProjectTile key={p.slug} project={p} />)}</div>
      </>}
    </Section>
    <CTA title={c.cta[0]} text={c.cta[1]} action={c.cta[2]} href={contactUrl(c.cta[0], contractors ? "Construction Services" : "Site Inspection", c.name)} />
  </>
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/"
  useEffect(() => {
    const fragment = window.location.hash.slice(1)
    if (fragment) document.getElementById(fragment)?.scrollIntoView()
  }, [])
  const company = companies.find(c => companyUrl(c.slug) === path)
  const project = projects.find(p => projectUrl(p.slug) === path)
  const article = articles.find(a => `${urls.media}/${a.slug}` === path)
  const active = company ? urls.companies : project ? urls.projects : article ? urls.media : path
  const title = company?.name ?? project?.name ?? article?.title ?? ({ [urls.about]: "About Us", [urls.companies]: "Member Companies", [urls.projects]: "Projects", [urls.media]: "Media Centre", [urls.contact]: "Contact" } as Record<string, string>)[path]
  document.title = title ? `${title} | SYNQ HOME` : "SYNQ HOME — Building Spaces. Creating Possibilities."
  const home = path === "/"
  const cta: [string, string] | undefined = project ? [project.slug === "hilltop" ? "View Villas" : "View Units", "#inventory"] : path === urls.projects ? ["Schedule Inspection", contactUrl("Site inspection request", "Site Inspection", "SYNQ Estates")] : undefined
  const footerProps = company ? { note: `© 2026 ${company.name} · A SYNQ HOME Member Company.`, links: [["Back to Member Companies", urls.companies]] }
    : project ? { note: `© 2026 SYNQ HOME Group. ${project.footer}`, links: [["Back to All Projects", urls.projects]] }
    : article ? { note: "© 2026 SYNQ HOME Group. Media Centre.", links: [["Back to Media", urls.media]] }
    : path === urls.media ? { note: "© 2026 SYNQ HOME Group. Media Centre." }
    : path === urls.about ? { links: [["Projects", urls.projects], ["Member Companies", urls.companies], ["Contact", urls.contact]], tall: true }
    : path === urls.companies ? { links: [["Projects", urls.projects], ["About Us", urls.about], ["Contact", urls.contact]], tall: true }
    : path === urls.projects ? { links: [["Home", "/"], ["Contact", urls.contact]] }
    : {}
  return <>
    <Header active={active} cta={cta} />
    <main id="main-content" tabIndex={-1}>
      {home ? <Home /> : path === urls.about ? <About /> : path === urls.companies ? <Members /> : company ? <CompanyPage company={company} /> : path === urls.projects ? <Projects /> : project ? <Estate project={project} /> : path === urls.media ? <Media /> : article ? <ArticleDetail article={article} /> : path === urls.contact ? <Contact /> : <Section><h1 className={title2}>Page not found</h1><TextLink href="/">Back to Home</TextLink></Section>}
    </main>
    <Footer home={home} {...footerProps} />
  </>
}
