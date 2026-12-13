import { useEffect, useRef, useState, type ReactNode } from "react"
import { companies, projects, type Article, type Listing } from "./content"

export const urls = { home: "/", about: "/about", companies: "/member-companies", projects: "/projects", media: "/media", contact: "/contact" }
export const projectUrl = (slug: string) => `${urls.projects}/${slug}-estate`
export const companyUrl = (slug: string) => `${urls.companies}/${slug}`
export const articleUrl = (slug: string) => `${urls.media}/${slug}`
export function contactUrl(subject = "", category = "", company = "") {
  const params = new URLSearchParams()
  if (subject) params.set("subject", subject)
  if (category) params.set("category", category)
  if (company) params.set("company", company)
  return `${urls.contact}${params.size ? `?${params}` : ""}`
}

export const wrap = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12"
export const grid2 = "grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
export const grid3 = "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
export const card = "overflow-hidden rounded-lg border border-line"
export const copy = "text-[15px] leading-6 text-muted"
export const largeCopy = "text-base leading-7 text-muted lg:text-lg"
export const title1 = "font-title text-[clamp(2.25rem,4.6vw,3.5rem)] leading-[1.14] font-bold tracking-[-.025em]"
export const pageTitle = "font-title text-[clamp(2rem,4vw,2.75rem)] leading-[1.18] font-bold tracking-[-.025em]"
export const title2 = "font-title text-[clamp(1.75rem,3.25vw,2.25rem)] leading-[1.22] font-bold tracking-[-.02em]"
export const title3 = "font-subtitle text-xl leading-tight font-semibold tracking-[-.015em]"
export const label = "font-label text-sm leading-5 font-semibold"
export const field = "min-h-11 w-full min-w-0 rounded border border-line bg-white px-3 py-2 text-sm text-ink placeholder:text-[#626b7d] hover:border-brand/50 focus:border-brand"
export const button = "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-transparent bg-brand px-5 py-2.5 text-center font-label text-sm leading-5 font-semibold text-white hover:bg-deep active:bg-[#180e2f]"
const nav = [["Home", urls.home], ["About", urls.about], ["Member Companies", urls.companies], ["Projects", urls.projects], ["Media", urls.media], ["Contact", urls.contact]]
export const asset = (file: string) => `/assets/${file}`

export function Picture({ file, alt, className = "", eager = false, fit = "object-cover", fill = false }: { file: string; alt: string; className?: string; eager?: boolean; fit?: string; fill?: boolean }) {
  const [failed, setFailed] = useState(false)
  return <div className={`${fill ? "absolute inset-0" : "relative"} isolate overflow-hidden bg-panel ${className}`}>
    {failed
      ? <span className="absolute inset-0 grid place-content-center px-4 text-center text-sm text-muted">{alt || "Architectural photograph"} — image unavailable</span>
      : <img className={`absolute inset-0 size-full ${fit}`} src={asset(file)} alt={alt} decoding="async" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} onError={() => setFailed(true)} />}
  </div>
}

export function Svg({ file, className = "" }: { file: string; className?: string }) {
  return <img className={`shrink-0 ${className}`} src={asset(file)} alt="" />
}

export function Icon({ name }: { name: string }) {
  return <span aria-hidden="true" className="inline-block size-6 shrink-0 overflow-hidden font-['Material_Symbols_Outlined'] text-2xl leading-none font-bold whitespace-nowrap text-brand" style={{ fontFeatureSettings: "'liga'" }}>{name}</span>
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`font-label text-xs leading-4 font-semibold tracking-[.045em] uppercase ${className}`}>{children}</p>
}

export function Heading({ eyebrow, title, children, className = "" }: { eyebrow?: string; title: ReactNode; children?: ReactNode; className?: string }) {
  return <div className={`min-w-0 ${className}`}>
    {eyebrow && <Eyebrow className="mb-3 text-brand">{eyebrow}</Eyebrow>}
    <h2 className={title2}>{title}</h2>
    {children}
  </div>
}

export function ButtonLink({ href, children, variant = "primary", className = "", onClick }: { href: string; children: ReactNode; variant?: "primary" | "light" | "outline"; className?: string; onClick?: () => void }) {
  const base = variant === "primary" ? button : `${button.replace("bg-brand", "").replace("text-white", "").replace("hover:bg-deep", "").replace("active:bg-[#180e2f]", "")} ${variant === "light" ? "bg-white text-brand hover:bg-panel active:bg-line" : "border-white/50 bg-deep/40 text-white hover:bg-deep"}`
  return <a href={href} onClick={onClick} className={`${base} ${className}`}>{children}</a>
}

export function TextLink({ href, children, arrow = true, className = "" }: { href: string; children: ReactNode; arrow?: boolean; className?: string }) {
  return <a href={href} className={`inline-flex min-h-11 items-center gap-2 font-label text-sm font-semibold hover:underline ${className}`}>{children}{arrow && <span aria-hidden="true">→</span>}</a>
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return <a href="/" className={`inline-flex min-h-11 shrink-0 items-center gap-3 font-subtitle text-lg font-semibold tracking-[-.025em] whitespace-nowrap sm:text-xl ${dark ? "text-white" : "text-brand"}`} aria-label="SYNQ HOME, home">
    <Svg file={dark ? "39be92fd9c0521f6.svg" : "a90b7f1d01d90c18.svg"} /> SYNQ HOME
  </a>
}

export function Header({ active, cta }: { active: string; cta?: [string, string] }) {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState("")
  const toggle = useRef<HTMLButtonElement>(null)
  const dropdownToggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const home = active === "/"
  const [ctaLabel, ctaHref] = cta ?? ["Explore Properties", active === "/" ? "#properties" : "/#properties"]
  useEffect(() => {
    function key(event: KeyboardEvent) {
      if (event.key !== "Escape") return
      if (expanded) { setExpanded(""); dropdownToggle.current?.focus() }
      else if (open) { setOpen(false); toggle.current?.focus() }
    }
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) { setExpanded(""); setOpen(false) }
    }
    window.addEventListener("keydown", key)
    window.addEventListener("pointerdown", outside)
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("pointerdown", outside) }
  }, [open, expanded])
  return <header ref={header} className={`z-30 border-b ${home ? "absolute inset-x-0 top-0 border-white/15 text-white" : "relative border-line bg-white"}`}>
    <a className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:p-3 focus:text-brand" href="#main-content">Skip to content</a>
    <div className={`${wrap} flex h-16 items-center justify-between gap-4 lg:h-20`}>
      <Logo dark={home} />
      <nav aria-label="Primary" className="hidden items-center gap-2.5 lg:flex xl:gap-7">
        {nav.map(([name, href]) => {
          const sub = href === urls.companies ? companies.map(c => [c.name, companyUrl(c.slug)]) : href === urls.projects ? projects.map(p => [p.name, projectUrl(p.slug)]) : []
          const hasDropdown = (home || active === urls.about || active === urls.companies) && sub.length > 0
          return <div key={href} className="relative flex items-center">
            <a aria-current={active === href ? "page" : undefined} href={href} className={`relative inline-flex min-h-11 items-center font-label text-sm font-semibold hover:underline ${active === href ? `after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 ${home ? "after:bg-[#9a83c7]" : "text-brand after:bg-brand"}` : ""}`}>{name}</a>
            {hasDropdown && <>
              <button ref={expanded === href ? dropdownToggle : undefined} type="button" aria-label={`Show ${name.toLowerCase()} links`} aria-expanded={expanded === href} aria-controls={`nav-${href.slice(1)}`} className="grid size-11 place-items-center hover:opacity-80" onClick={(e) => { dropdownToggle.current = e.currentTarget; setExpanded(expanded === href ? "" : href) }}>
                <Svg file={home ? "7075b9cb0ff531db.svg" : "34d725cb59a616c8.svg"} />
              </button>
              <ul id={`nav-${href.slice(1)}`} hidden={expanded !== href} className="absolute top-full left-0 min-w-48 rounded border border-line bg-white p-2 text-brand shadow-md">
                {sub.map(([text, link]) => <li key={link}><a className="flex min-h-11 items-center rounded px-3 text-sm hover:bg-panel" href={link}>{text}</a></li>)}
              </ul>
            </>}
          </div>
        })}
      </nav>
      <ButtonLink href={ctaHref} className={`hidden! min-[770px]:inline-flex! ${home ? "border-[#9a83c7]/40" : ""}`}>{ctaLabel}</ButtonLink>
      <button ref={toggle} type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} className={`grid size-11 shrink-0 place-items-center rounded border lg:hidden ${home ? "border-white/40 bg-deep/45" : "border-line text-brand"}`}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d={open ? "M5 5l14 14M19 5 5 19" : "M3 6h18M3 12h18M3 18h18"} /></svg>
      </button>
    </div>
    <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!open} className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-auto border-b border-line bg-white text-ink shadow-md lg:hidden">
      <div className={`${wrap} grid gap-1 py-3`}>
        {nav.map(([name, href]) => <a key={href} aria-current={active === href ? "page" : undefined} className={`flex min-h-11 items-center rounded px-3 font-label text-sm font-semibold hover:bg-panel ${active === href ? "bg-panel text-brand" : ""}`} href={href} onClick={() => setOpen(false)}>{name}</a>)}
        <ButtonLink href={ctaHref} className="my-2" onClick={() => setOpen(false)}>{ctaLabel}</ButtonLink>
      </div>
    </nav>
  </header>
}

export function Section({ children, tone = "white", size = "regular", id, className = "" }: { children: ReactNode; tone?: "white" | "panel" | "brand" | "deep"; size?: "regular" | "compact" | "medium" | "hero"; id?: string; className?: string }) {
  const colors = { white: "bg-white", panel: "bg-panel", brand: "bg-brand text-white", deep: "bg-deep text-white" }
  const sizing = { regular: "py-14 lg:py-24", compact: "py-10 lg:py-16", medium: "py-12 lg:py-20", hero: "py-14 lg:py-28" }
  return <section id={id} className={`${colors[tone]} ${sizing[size]} ${className}`}><div className={wrap}>{children}</div></section>
}

export function Intro({ eyebrow, title, description, children, inline = false }: { eyebrow: string; title: ReactNode; description: string; children?: ReactNode; inline?: boolean }) {
  return <Section tone="panel" className="border-b border-line">
    <div className={inline ? "flex flex-col items-start gap-6 xl:flex-row xl:items-end xl:justify-between" : "space-y-6"}>
      <div className="min-w-0">
        <Eyebrow className="mb-4 text-brand">{eyebrow}</Eyebrow>
        <h1 className={pageTitle}>{title}</h1>
        <p className={`${largeCopy} mt-4 ${children ? "max-w-[690px]" : ""}`}>{description}</p>
      </div>
      {children}
    </div>
  </Section>
}

export function PhotoHero({ file, heading, parent, href, description, status, location, contractors }: { file: string; heading: string; parent: string; href: string; description?: string; status?: string; location?: string; contractors?: boolean }) {
  return <section className="relative isolate flex min-h-[320px] items-center bg-deep py-14 text-white md:min-h-[400px]">
    <Picture file={file} alt="" eager fill className="-z-20" />
    <div className={`absolute inset-0 -z-10 ${contractors ? "bg-brand/75" : status ? "bg-deep/70" : "bg-deep/75"}`} aria-hidden="true" />
    <div className={wrap}>
      <div className="mb-2 flex flex-wrap items-center gap-x-3">
        <TextLink href={href} arrow={false}><span aria-hidden="true">←</span> {parent}</TextLink>
        {status && <Badge value={status} />}
      </div>
      <h1 className={title1}>{heading}</h1>
      {description && <p className="mt-5 max-w-[1120px] text-base leading-7 text-[#f0edf5] lg:text-lg">{description}</p>}
      {location && <p className="mt-5 flex items-center gap-2 text-base text-[#f0edf5] lg:text-lg"><Svg file="bd86a5fdefddfbf5.svg" />{location}</p>}
    </div>
  </section>
}

export function Badge({ value }: { value: string }) {
  const tone = value === "Off-Plan" ? "bg-[#e9ddfc] text-brand" : ["Ongoing", "Reserved"].includes(value) ? "bg-[#fff1c4] text-[#754600]" : "bg-[#d9fbe6] text-[#185738]"
  return <span className={`inline-flex rounded-sm px-2.5 py-1 font-label text-xs leading-4 font-semibold tracking-wide ${tone}`}>{value}</span>
}

export function CTA({ title, text, action, href = urls.contact, home = false }: { title: string; text: string; action: string; href?: string; home?: boolean }) {
  return <Section tone="brand" size={home ? "regular" : "compact"}>
    <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
      <div className="max-w-[680px]"><h2 className={home ? title2 : "font-title text-[clamp(1.5rem,3vw,1.75rem)] leading-tight font-bold tracking-tight"}>{title}</h2><p className="mt-2 text-[15px] leading-6 text-[#ebe6f2]">{text}</p></div>
      <ButtonLink href={href} variant="light" className="shrink-0 px-6">{action}{home && <Svg file="eaf34a07b7154a40.svg" />}</ButtonLink>
    </div>
  </Section>
}

export function Chips({ items, value, onChange, name }: { items: string[][]; value: string; onChange: (s: string) => void; name: string }) {
  return <div className="flex flex-wrap gap-2" role="group" aria-label={name}>
    {items.map(([key, text]) => <button type="button" key={key} onClick={() => onChange(key)} aria-pressed={value === key} className={`min-h-11 rounded-sm border px-3.5 py-2 text-left font-label text-sm leading-5 font-semibold ${value === key ? "border-brand bg-brand text-white" : "border-line bg-white hover:border-brand hover:text-brand"}`}>{text}</button>)}
  </div>
}

export function SelectField({ name, options, value, onChange, defaultValue, labelVisible = true }: { name: string; options: string[][]; value?: string; onChange?: (s: string) => void; defaultValue?: string; labelVisible?: boolean }) {
  return <label className="grid min-w-0 content-start gap-1.5">
    <span className={labelVisible ? label : "sr-only"}>{name}</span>
    <select name={name} value={value} defaultValue={defaultValue} onChange={onChange ? (e) => onChange(e.target.value) : undefined} className={`${field} truncate pr-7`}>
      {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
    </select>
  </label>
}

export function PropertyCard({ unit, home, charity, href, action }: { unit: Listing; home?: boolean; charity?: boolean; href: string; action: string }) {
  return <article className={`${card} flex h-full min-w-0 flex-col bg-white`}>
    <Picture file={unit.image} alt={unit.title} className={home || charity ? "aspect-[4/3]" : "aspect-[16/10]"} />
    <div className="flex flex-1 flex-col gap-2 p-5 lg:p-6">
      <div className="flex flex-wrap items-center justify-between gap-1.5"><span className={home ? "text-sm text-muted" : "font-id text-sm text-brand"}>{unit.id}</span><Badge value={unit.status} /></div>
      <h3 className={title3}>{unit.title}</h3>
      <p className="text-sm leading-5 text-muted">{unit.details}</p>
      <p className="mt-auto pt-1 font-title text-[22px] leading-[30px] font-bold text-brand">₦{unit.price.toLocaleString("en-NG")}</p>
    </div>
    <div className="border-t border-line bg-soft px-5 py-3 lg:px-6"><ButtonLink href={href} className="w-full">{action}</ButtonLink></div>
  </article>
}

export function ArticleCard({ article, home = false }: { article: Article; home?: boolean }) {
  return <article className={`flex min-w-0 flex-col ${home ? "" : card}`}>
    <Picture file={(home && article.homeImage) || article.image} alt="" className={`aspect-video ${home ? "rounded-md" : ""}`} />
    <div className={`flex flex-1 flex-col gap-2.5 ${home ? "py-4" : "p-5 lg:p-6"}`}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1"><Eyebrow className="text-brand">{article.category}</Eyebrow><time dateTime={article.iso} className="text-sm text-muted">{article.date}</time></div>
      <h3 className={title3}>{article.title}</h3>
      {!home && <p className={copy}>{article.description}</p>}
      <TextLink href={articleUrl(article.slug)} className="mt-auto self-start text-brand" arrow={!home}>Read More<span className="sr-only">: {article.title}</span></TextLink>
    </div>
  </article>
}

const copyright = "© 2026 SYNQ HOME Group. Building spaces. Creating possibilities."
const address = "Plot 14, Okonkwo Street, Victoria Island, Lagos, Nigeria"
export function Footer({ home = false, note = copyright, links = [["Back to Home", "/"]], tall = false }: { home?: boolean; note?: string; links?: string[][]; tall?: boolean }) {
  const [subscribed, setSubscribed] = useState(false)
  if (!home) return <footer className={`bg-deep text-sm text-[#ded7e8] ${tall ? "pt-12 pb-8 lg:pt-16" : "py-7"}`}><div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 gap-y-2`}><p>{note}</p><nav aria-label="Footer" className="flex flex-wrap gap-x-6">{links.map(([text, href]) => <a className="inline-flex min-h-11 items-center hover:text-white hover:underline" href={href} key={text}>{text}</a>)}</nav></div></footer>
  const lists = [
    ["Quick Links", [["Home", "/"], ["About Us", urls.about], ["Media", urls.media], ["Contact", urls.contact]]],
    ["Companies", [["All Companies", urls.companies], ...companies.map(c => [c.name, companyUrl(c.slug)])]],
    ["Projects", projects.map(p => [p.slug === "charity" ? "Charitay Estate" : p.name, projectUrl(p.slug)])],
  ] as const
  return <footer className="bg-deep pt-12 pb-8 text-[#ded7e8] lg:pt-16">
    <div className={wrap}>
      <div className="grid gap-x-8 gap-y-8 border-b border-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,4fr)_minmax(0,2fr)_minmax(0,2fr)_minmax(0,4fr)]">
        <div><Logo dark /><p className="mt-3 max-w-sm text-sm leading-6">A modern Nigerian property development group committed to creating thoughtfully designed residential communities and quality construction.</p></div>
        <div><Eyebrow className="mb-2 text-white">{lists[0][0]}</Eyebrow>{lists[0][1].map(([text, href]) => <a key={text} className="flex min-h-11 items-center text-sm hover:text-white hover:underline" href={href}>{text}</a>)}</div>
        <div className="space-y-4">{lists.slice(1).map(([heading, items]) => <div key={heading}><Eyebrow className="mb-2 text-white">{heading}</Eyebrow>{items.map(([text, href]) => <a key={text} className="flex min-h-11 items-center text-sm hover:text-white hover:underline" href={href}>{text}</a>)}</div>)}</div>
        <div>
          <Eyebrow className="text-white">Corporate Office &amp; Newsletter</Eyebrow>
          <p className="mt-3 text-sm leading-6">{address}</p>
          <form className="mt-4 grid gap-2" onSubmit={e => { e.preventDefault(); setSubscribed(true) }}>
            <label htmlFor="newsletter" className="text-sm">Subscribe for development updates</label>
            <div className="flex flex-wrap gap-2"><input id="newsletter" autoComplete="email" required type="email" placeholder="you@example.com" className="min-h-11 min-w-[9rem] flex-1 rounded border border-white/30 bg-white/10 px-3 text-sm text-white placeholder:text-[#ded7e8]" onChange={() => setSubscribed(false)} /><button type="submit" className="min-h-11 rounded-sm bg-white px-3 font-label text-sm font-semibold text-brand hover:bg-panel">Subscribe</button></div>
            {subscribed && <p role="status" className="text-sm">Email validated for this preview. No subscription was created.</p>}
          </form>
        </div>
      </div>
      <div className="flex flex-wrap justify-between gap-3 pt-8 text-sm"><p>© 2026 SYNQ HOME Group.</p><p>Building spaces. Creating possibilities.</p></div>
    </div>
  </footer>
}
