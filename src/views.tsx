import { useLayoutEffect, useRef, useState, type FormEvent } from "react"
import { articles, gallery, inventory, portfolioArticle, projects, type Article, type Project } from "./content"
import { ArticleCard, Badge, ButtonLink, CTA, Chips, Eyebrow, Heading, Icon, Intro, PhotoHero, Picture, PropertyCard, Section, SelectField, Svg, TextLink, articleUrl, button, card, contactUrl, copy, field, grid2, grid3, label, largeCopy, pageTitle, projectUrl, title2, title3, urls, wrap } from "./ui"

export function Projects() {
  const [filter, setFilter] = useState("All")
  const options = ["All", "Completed", "Ongoing"].map(key => [key, `${key === "All" ? "All Projects" : key} (${projects.filter(p => key === "All" || p.status === key).length})`])
  const visible = projects.filter(p => filter === "All" || p.status === filter)
  return <>
    <Intro eyebrow="Our Portfolio" title={<>Developments That<br className="hidden sm:block" /> Define Our Vision.</>} description="Explore SYNQ HOME's three signature residential developments across Lagos and Abuja, each engineered for enduring infrastructure and comfortable living." inline>
      <Chips name="Project status" items={options} value={filter} onChange={setFilter} />
    </Intro>
    <Section>
      <p className="sr-only" role="status">Showing {visible.length} {visible.length === 1 ? "project" : "projects"}</p>
      <div className="grid gap-7 lg:gap-12">{visible.map(p => <article key={p.slug} className={`${card} grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.06fr)]`}>
        <Picture file={p.image} alt={`${p.name} residential development`} className="aspect-[16/10] md:aspect-auto md:min-h-[320px]" />
        <div className="flex flex-col justify-center gap-4 p-5 sm:p-7 lg:py-9 lg:pr-8 lg:pl-12 xl:pl-16">
          <div className="flex flex-wrap items-center justify-between gap-2"><p className="flex items-center gap-2 text-sm text-muted"><Svg file="0bdc52971e34dd13.svg" />{p.location}</p><Badge value={p.status} /></div>
          <h2 className="font-title text-[28px] leading-tight font-bold tracking-tight">{p.name}</h2>
          <p className={copy}>{p.summary}</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-line py-2 text-sm"><span>{p.typeCount}</span><span aria-hidden="true">·</span><span>From {p.from}</span></p>
          <ButtonLink href={projectUrl(p.slug)} className="mt-2 self-start">Explore Project<Svg file="b2aab4865a6b7a45.svg" /></ButtonLink>
        </div>
      </article>)}</div>
    </Section>
  </>
}

function EstateGallery() {
  const [shown, setShown] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useLayoutEffect(() => {
    if (shown !== null && dialog.current && !dialog.current.open) dialog.current.showModal()
  }, [shown])
  const move = (amount: number) => setShown(i => i === null ? null : (i + amount + gallery.length) % gallery.length)
  return <Section tone="panel" size="compact" className="border-b border-line">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <Heading eyebrow="Architectural Gallery" title="Exterior & Interior Finishes" />
      <p className="text-sm text-muted">Click any image to enlarge</p>
    </div>
    <div className="grid gap-4 sm:grid-cols-3 lg:gap-6">
      {gallery.map(([file, alt], i) => <button type="button" key={file} aria-label={`Enlarge ${alt.toLowerCase()}`} onClick={event => { trigger.current = event.currentTarget; setShown(i) }} className="group overflow-hidden rounded-md">
        <Picture file={file} alt={alt} className="aspect-[4/3] group-hover:brightness-90" />
      </button>)}
    </div>
    <dialog ref={dialog} aria-labelledby="gallery-title" className="fixed inset-0 m-auto max-h-[94dvh] w-[min(94vw,68rem)] max-w-none overflow-auto rounded-lg bg-deep p-3 text-white backdrop:bg-black/75 sm:p-5"
      onClose={() => { setShown(null); trigger.current?.focus() }}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}
      onKeyDown={event => { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1) } }}>
      {shown !== null && <>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 id="gallery-title" className={title3}>Exterior &amp; Interior Finishes</h2>
          <button type="button" autoFocus className="min-h-11 rounded border border-white/50 px-4 text-sm hover:bg-white/15" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <Picture key={gallery[shown][0]} file={gallery[shown][0]} alt={gallery[shown][1]} className="h-[min(62dvh,42rem)] bg-deep" fit="object-contain" />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <button type="button" className="min-h-11 rounded border border-white/50 px-3 text-sm hover:bg-white/15" onClick={() => move(-1)}>← Previous</button>
          <p className="text-sm" aria-live="polite">{shown+1} / {gallery.length} · {gallery[shown][1]}</p>
          <button type="button" className="min-h-11 rounded border border-white/50 px-3 text-sm hover:bg-white/15" onClick={() => move(1)}>Next →</button>
        </div>
      </>}
    </dialog>
  </Section>
}

const sortChoices = [["reference", "Newest Listings"], ["asc", "Price: Low to High"], ["desc", "Price: High to Low"]]
const firstOption = (name: string, items: string[]) => [["", name], ...Array.from(new Set(items)).map(value => [value, value])]
const disclaimer = "Illustrative demo listings and sample NGN pricing until verified with sales advisory."

function Inventory({ project }: { project: Project }) {
  const [type, setType] = useState("")
  const [beds, setBeds] = useState("")
  const [price, setPrice] = useState("")
  const [availability, setAvailability] = useState("")
  const [sort, setSort] = useState("reference")
  const units = inventory[project.slug]
  const charity = project.slug === "charity"
  const hilltop = project.slug === "hilltop"
  const shown = units.filter(unit => (
    (!type || unit.type === type) && (!beds || unit.beds === Number(beds)) && (!availability || unit.status === availability)
    && (!price || (price === "under200" ? unit.price < 200000000 : price === "200to300" ? unit.price >= 200000000 && unit.price < 300000000 : unit.price >= 300000000))
  ))
  if (sort !== "reference") shown.sort((a,b) => sort === "asc" ? a.price-b.price : b.price-a.price)
  const sortControl = <SelectField name="Sort By" labelVisible={!hilltop} value={sort} onChange={setSort} options={hilltop ? [["reference", "Featured order"], ...sortChoices.slice(1)] : sortChoices} />
  return <Section id="inventory" tone={charity ? "white" : "panel"} className="border-b border-line">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-x-5 gap-y-3">
      <Heading eyebrow={hilltop ? "Available Villas" : "Property Inventory"} title={`Available Properties at ${project.name}`}><p className={`${copy} mt-1`}>{disclaimer}</p></Heading>
      {hilltop ? sortControl : <p role="status" className="font-label text-sm font-semibold text-brand">Showing {shown.length} {shown.length === 1 ? "unit" : "units"}</p>}
    </div>
    {!hilltop && <div className={`mb-8 grid gap-4 rounded-lg border border-line p-4 sm:grid-cols-2 lg:gap-3 ${charity ? "bg-panel lg:grid-cols-4" : "bg-white lg:grid-cols-5"}`}>
      <SelectField name="Property Type" value={type} onChange={setType} options={firstOption("All Types", units.map(u => u.type))} />
      <SelectField name="Bedrooms" value={beds} onChange={setBeds} options={firstOption("Any", units.map(u => u.beds).sort((a,b) => a-b).map(String))} />
      {!charity && <SelectField name="Price Range" value={price} onChange={setPrice} options={[["", "Any Price"], ["under200", "Under ₦200 million"], ["200to300", "₦200–299 million"], ["300up", "₦300 million and above"]]} />}
      <SelectField name="Availability" value={availability} onChange={setAvailability} options={firstOption("All", units.map(u => u.status).sort())} />
      {sortControl}
    </div>}
    {shown.length ? <div className={charity ? grid3 : grid2}>{shown.map(unit => <PropertyCard key={unit.id} unit={unit} charity={charity} href={contactUrl(`${unit.id} — ${unit.title}`, "Property Enquiry", "SYNQ Estates")} action={charity || hilltop ? `Enquire About ${unit.id}` : "Enquire Now"} />)}</div> : <div className={`${card} p-6 text-center`}>
      <p className={copy}>No properties match these filters.</p>
      <button type="button" className={`${button} mt-4`} onClick={() => { setType(""); setBeds(""); setPrice(""); setAvailability(""); setSort("reference") }}>Clear filters</button>
    </div>}
  </Section>
}

export function Estate({ project }: { project: Project }) {
  const admiralty = project.slug === "admiralty"
  const charity = project.slug === "charity"
  return <>
    <PhotoHero file={project.image} heading={project.name} parent="All Projects" href={urls.projects} status={project.status} location={project.heroLocation} />
    <Section size="medium" className="border-b border-line">
      <div className="grid items-start gap-7 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
        <Heading eyebrow={project.eyebrow} title={project.heading}>
          <div className="mt-4 grid gap-3">{project.description.map(text => <p className={copy} key={text}>{text}</p>)}</div>
        </Heading>
        <dl className="grid grid-cols-2 gap-3 sm:gap-4">{project.facts.map(([key, value]) => <div key={key} className={`${card} bg-panel p-3.5 sm:p-5 lg:pt-6`}><dt className="mb-1.5 font-label text-xs font-semibold tracking-wide text-muted uppercase">{key}</dt><dd className="font-subtitle text-base leading-tight font-semibold sm:text-xl">{value}</dd></div>)}</dl>
      </div>
    </Section>
    {admiralty && <EstateGallery />}
    {project.amenities.length > 0 && <Section tone={charity ? "panel" : "white"} size="compact" className="border-b border-line">
      <Heading eyebrow={charity ? "Amenities & Infrastructure" : "Infrastructure"} title={charity ? "Designed Around Neighbourhood Connection" : "Estate Amenities"} className="mb-6 lg:mb-8" />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">{project.amenities.map(([name, file]) => <li className={`${card} flex items-center gap-3 ${charity ? "bg-white" : "bg-soft"} p-4 font-label text-sm font-semibold`} key={name}><Svg file={file} />{name}</li>)}</ul>
    </Section>}
    <Inventory project={project} />
    {admiralty ? <Section size="compact"><div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center"><Heading eyebrow="Location & Connectivity" title="Well-Connected Along the Lekki Corridor"><p className={`${copy} mt-2 max-w-[670px]`}>12 minutes from Victoria Island commercial district, with direct arterial access to international schools, coastal leisure hubs, and healthcare centres.</p></Heading><ButtonLink href={contactUrl("Book a Private Site Tour — Admiralty Estate", "Site Inspection", "SYNQ Estates")} className="shrink-0">Book a Private Site Tour</ButtonLink></div></Section>
      : charity ? <CTA title="Interested in Charity Estate?" text="Request milestone payment schedules or book an on-site walkthrough in Guzape." action="Contact Sales Team" href={contactUrl("Charity Estate enquiry", "Property Enquiry", "SYNQ Estates")} />
      : <CTA title="Arrange a Private Viewing at Hilltop Estate" text="Our senior property advisors are available for scheduled inspections in Maitama Extension." action="Request Private Tour" href={contactUrl("Private viewing — Hilltop Estate", "Site Inspection", "SYNQ Estates")} />}
  </>
}

export function Media() {
  const [filter, setFilter] = useState("All")
  const visible = articles.filter(article => filter === "All" || article.category === filter)
  return <>
    <Intro eyebrow="Media Centre" title={<>Stories, Updates and<br className="hidden sm:block" /> Perspectives.</>} description="Fictional portfolio editorial articles highlighting construction milestones, residential insights, and group announcements.">
      <Chips items={["All", ...articles.map(a => a.category)].map(category => [category, category])} name="Article category" value={filter} onChange={setFilter} />
    </Intro>
    <Section><p className="sr-only" role="status">Showing {visible.length} {visible.length === 1 ? "article" : "articles"}</p><div className={grid3}>{visible.map(a => <ArticleCard key={a.slug} article={a} />)}</div></Section>
  </>
}

export function ArticleDetail({ article }: { article: Article }) {
  const main = article === articles[0]
  const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(article.iso))
  const related = articles.filter(a => a.slug !== article.slug).slice(0,2)
  return <>
    <article className="mx-auto max-w-[896px] px-5 pt-12 pb-16 sm:px-8 lg:pt-20 lg:pb-32">
      <TextLink href={urls.media} arrow={false} className="mb-4 text-brand"><span aria-hidden="true">←</span> Back to Media</TextLink>
      <div className="flex flex-wrap items-center gap-4 text-sm"><span className="rounded bg-[#e9ddfc] px-3 py-1 font-label font-semibold text-brand">{article.category}</span><time dateTime={article.iso}>{date}</time></div>
      <h1 className={`${pageTitle} mt-4 max-w-[680px]`}>{article.title}</h1>
      <p className={`${largeCopy} mt-4`}>{main ? portfolioArticle.intro : article.description}</p>
      <Picture file={article.image} alt="" eager className="mt-8 aspect-video rounded-lg border border-line" />
      {main && <div className="mt-8 max-w-[615px] space-y-5 border-b border-line pb-5 text-[15px] leading-6">
        {portfolioArticle.paragraphs.map(p => <p key={p}>{p}</p>)}
        <h2 className={`${title3} pt-2`}>Infrastructure Before Facades</h2>
        <p>{portfolioArticle.quote}</p>
      </div>}
    </article>
    <Section tone="panel" size="compact">
      <h2 className="mb-8 font-title text-[28px] font-bold">Related Articles</h2>
      <div className={grid2}>{related.map(a => <a className={`${card} bg-white p-6 hover:border-brand`} key={a.slug} href={articleUrl(a.slug)}>
        <Eyebrow className="mb-2 text-brand">{a.category} · {a.date}</Eyebrow>
        <h3 className={title3}>{main && a === articles[1] ? a.title.replace("Charity", "Charitay") : a.title}</h3>
      </a>)}</div>
    </Section>
  </>
}

const categories = ["General Enquiry", "Property Enquiry", "Site Inspection", "Construction Services", "Estate Management"]
const companyOptions = ["SYNQ HOME Group", "SYNQ Contractors", "SYNQ Estates"]
function InputField({ name, placeholder, type = "text", autoComplete, defaultValue }: { name: string; placeholder: string; type?: string; autoComplete?: string; defaultValue?: string }) {
  return <label className="grid min-w-0 content-start gap-1.5"><span className={label}>{name} *</span><input className={field} name={name} required type={type} autoComplete={autoComplete} placeholder={placeholder} defaultValue={defaultValue} /></label>
}

export function Contact() {
  const query = new URLSearchParams(window.location.search)
  const [finished, setFinished] = useState(false)
  const [error, setError] = useState("")
  const [emailLink, setEmailLink] = useState("")
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (key: string) => String(data.get(key) ?? "").trim()
    if (["Full Name", "Subject", "Message"].some(key => !get(key)) || get("Phone Number").replace(/\D/g, "").length < 7) {
      setError("Enter your name, subject, message and a valid phone number.")
      return
    }
    const message = `${get("Message")}\n\n${get("Full Name")}\n${get("Email Address")}\n${get("Phone Number")}\n${get("Enquiry Category")} · ${get("Preferred Member Company")}`
    setEmailLink(`mailto:synqtech0523@gmail.com?subject=${encodeURIComponent(get("Subject"))}&body=${encodeURIComponent(message)}`)
    setError("")
    setFinished(true)
  }
  return <>
    <Intro eyebrow="Get in Touch" title="We'd Love to Hear From You." description="Reach out to our corporate office, SYNQ Estates property advisory, or SYNQ Contractors project desk." />
    <Section>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
        <form className={`${card} p-5 sm:p-8`} onSubmit={submit} onChange={() => { setFinished(false); setError("") }}>
          <h2 className={`${title3} mb-5 text-2xl`}>Send an Enquiry</h2>
          <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
            <InputField name="Full Name" placeholder="Ferguson Igweze" autoComplete="name" />
            <InputField name="Email Address" placeholder="you@example.com" type="email" autoComplete="email" />
            <InputField name="Phone Number" placeholder="+234 800 000 0000" type="tel" autoComplete="tel" />
            <SelectField name="Enquiry Category" options={categories.map(v => [v,v])} defaultValue={query.get("category") || categories[0]} />
            <SelectField name="Preferred Member Company" options={companyOptions.map(v => [v,v])} defaultValue={query.get("company") || companyOptions[0]} />
            <InputField name="Subject" placeholder="Site inspection request" defaultValue={query.get("subject") || ""} />
            <label className="grid gap-1.5 sm:col-span-2"><span className={label}>Message *</span><textarea name="Message" required className={`${field} min-h-28 resize-y`} placeholder="Tell us how our team can assist you." /></label>
            <button type="submit" className={`${button} sm:col-span-2`}>Send Enquiry</button>
            {error && <p role="alert" className="rounded bg-[#fce7e9] p-3 text-sm text-[#841e2d] sm:col-span-2">{error}</p>}
            {finished && <div className="rounded border border-line bg-panel p-4 sm:col-span-2"><p role="status" className={copy}>Your enquiry is ready. It hasn’t been sent. Open it in your email app to send it to SYNQ HOME.</p><TextLink href={emailLink} className="text-brand">Open email draft</TextLink></div>}
          </div>
        </form>
        <div className="grid gap-6">
          <div className={`${card} bg-panel p-5 sm:p-8`}>
            <h2 className={`${title3} mb-4 text-2xl`}>Corporate Office (Placeholder)</h2>
            <address className={`${copy} grid gap-2 not-italic`}>
              <p className="flex items-start gap-3 py-1"><Svg file="a9830ac5fa8f04c8.svg" />Plot 14, Okonkwo Street, Victoria Island, Lagos, Nigeria</p>
              <a className="flex min-h-11 items-center gap-3 hover:underline" href="tel:+2347032723313"><Svg file="c76b76139c006929.svg" />+234 (0) 703 272 3313</a>
              <a className="flex min-h-11 items-center gap-3 break-all hover:underline" href="mailto:synqtech0523@gmail.com"><Svg file="97ebef246fbac654.svg" />synqtech0523@gmail.com</a>
            </address>
          </div>
          <div className={`${card} grid min-h-60 place-content-center justify-items-center gap-2 bg-soft p-5 text-center`}>
            <div className="scale-150"><Icon name="map" /></div>
            <h2 className="mt-2 font-subtitle text-base font-semibold">Victoria Island Corporate Office Map</h2><p className="text-sm text-muted">Map placeholder (6.4281° N, 3.4219° E)</p>
          </div>
        </div>
      </div>
    </Section>
  </>
}
