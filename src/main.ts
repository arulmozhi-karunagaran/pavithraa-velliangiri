import './style.css'
import { profile, stats, wins, expertise, skillGroups, tools, experience, education, gallery, galleryFilters, type IconName } from './content'

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

const icon = (d: string, cls = 'h-5 w-5') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`

const ICONS: Record<IconName | 'mail' | 'phone' | 'pin' | 'in' | 'download' | 'send' | 'up' | 'sun' | 'moon' | 'close' | 'left' | 'right' | 'cap' | 'award' | 'clock' | 'zoom', string> = {
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20"/>',
  cog: '<circle cx="12" cy="12" r="3"/><path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4M8 22h8"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  in: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  send: '<path d="m22 2-7 20-4-9-9-4 20-7z"/><path d="M22 2 11 13"/>',
  up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  zoom: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M11 8v6M8 11h6"/>',
}

const photo = (src: string, alt: string, cls = '', empty = '') =>
  `<figure class="ph ${cls}" ${empty ? `data-empty="${esc(empty)}"` : ''}><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" /></figure>`

const heading = (title: string, sub: string) => `
  <div class="mb-14 text-center" data-anim="up">
    <h2 class="section-title">${title}</h2>
    <div class="title-bar"></div>
    <p class="section-sub">${sub}</p>
  </div>`

const nav = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Services', '#services'],
  ['Experience', '#experience'],
  ['Gallery', '#gallery'],
  ['Contact', '#contact'],
]

const firstName = profile.name.split(' ')[0]
const initials = profile.name
  .split(' ')
  .map((p) => p[0])
  .join('')

const modeBtn = `<button data-mode class="grid h-10 w-10 place-items-center rounded-full border border-line transition hover:border-fg" aria-label="Toggle light / dark mode">
  <span class="dark-only">${icon(ICONS.sun, 'h-[18px] w-[18px]')}</span><span class="light-only">${icon(ICONS.moon, 'h-[18px] w-[18px]')}</span></button>`

const socials = `
  <div class="flex gap-3">
    ${[
      [ICONS.in, profile.linkedin, 'LinkedIn'],
      [ICONS.mail, `mailto:${profile.email}`, 'Email'],
      [ICONS.phone, `tel:${profile.phone.replace(/\s/g, '')}`, 'Phone'],
    ]
      .map(
        ([ic, href, label]) =>
          `<a href="${esc(href)}" ${href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} aria-label="${label}" class="grid h-10 w-10 place-items-center rounded-full border border-line transition hover:-translate-y-1 hover:border-fg hover:bg-fg hover:text-bg">${icon(ic, 'h-[18px] w-[18px]')}</a>`,
      )
      .join('')}
  </div>`

const container = 'relative mx-auto max-w-6xl px-4 sm:px-6'

/* Background decoration: faint floating outline shapes (deterministic per section) */
const SHAPES = [
  '<circle cx="12" cy="12" r="9"/>',
  '<rect x="4" y="4" width="16" height="16" rx="2"/>',
  '<path d="M12 4v16M4 12h16"/>',
  '<path d="M12 3 21 20H3z"/>',
  '<circle cx="12" cy="12" r="9" stroke-dasharray="3 3"/>',
  '<path d="M2 14l4-4 4 4 4-4 4 4 4-4"/>',
  '<g fill="currentColor" stroke="none"><circle cx="5" cy="5" r="1.6"/><circle cx="12" cy="5" r="1.6"/><circle cx="19" cy="5" r="1.6"/><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/><circle cx="5" cy="19" r="1.6"/><circle cx="12" cy="19" r="1.6"/><circle cx="19" cy="19" r="1.6"/></g>',
]
const shapes = (seed: number, n: number) => {
  let t = seed * 9973
  const rnd = () => {
    t = (t + 0x6d2b79f5) | 0
    let x = Math.imul(t ^ (t >>> 15), 1 | t)
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296
  }
  return `<div class="bg-shapes" aria-hidden="true">${Array.from({ length: n }, (_, i) => {
    const size = 16 + rnd() * 30
    const style = [
      `left:${(4 + rnd() * 92).toFixed(1)}%`,
      `top:${(6 + rnd() * 86).toFixed(1)}%`,
      `width:${size.toFixed(0)}px`,
      `height:${size.toFixed(0)}px`,
      `--z:${(15 + rnd() * 45).toFixed(0)}`,
      `--o:${(0.1 + rnd() * 0.1).toFixed(2)}`,
      `--dur:${(9 + rnd() * 9).toFixed(1)}s`,
      `--delay:-${(rnd() * 10).toFixed(1)}s`,
      `--rot:${rnd() > 0.5 ? '' : '-'}${(45 + rnd() * 135).toFixed(0)}deg`,
    ].join(';')
    return `<span class="shape ${i % 5 === 0 ? 'gold' : ''}" style="${style}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${SHAPES[Math.floor(rnd() * SHAPES.length)]}</svg></span>`
  }).join('')}</div>`
}
const blobs = (a: string, b: string) => `
  <div class="pointer-events-none absolute inset-0" aria-hidden="true">
    <div class="blob blob-a ${a}"></div>
    <div class="blob blob-b ${b}" style="--dur:26s;animation-direction:alternate-reverse"></div>
  </div>`

/* ────────────────────────── Markup ────────────────────────── */

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<header id="nav" class="fixed inset-x-0 top-0 z-40 transition duration-300">
  <div class="${container} flex h-[72px] items-center justify-between">
    <a href="#home" class="text-xl font-bold tracking-tight">${esc(firstName)}<span class="text-accent">.</span></a>
    <nav class="hidden items-center gap-7 text-sm font-medium text-muted lg:flex">
      ${nav.map(([l, h]) => `<a class="nav-link relative transition hover:text-fg" href="${h}">${l}</a>`).join('')}
    </nav>
    <div class="flex items-center gap-2">
      ${modeBtn}
      <a href="#contact" class="btn btn-solid hidden !py-2.5 sm:inline-flex">Hire Me</a>
      <button id="menuBtn" class="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden" aria-label="Menu" aria-expanded="false">
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>
  </div>
  <div id="menu" class="hidden border-t border-line bg-bg px-4 pb-4 lg:hidden">
    ${nav.map(([l, h]) => `<a class="block border-b border-line py-3 font-medium" href="${h}">${l}</a>`).join('')}
  </div>
</header>

<main>
  <!-- HERO -->
  <section id="home" class="relative flex min-h-[100svh] items-center overflow-hidden pt-[72px]">
    ${blobs('-top-32 -left-24 h-[28rem] w-[28rem]', '-right-32 bottom-0 h-[32rem] w-[32rem]')}
    <div class="grid-pan pointer-events-none absolute inset-0 bg-[radial-gradient(var(--color-line)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"></div>
    ${shapes(1, 14)}
    <div class="${container} relative grid w-full items-center gap-14 py-16 lg:grid-cols-2">
      <div class="order-2 text-center lg:order-1 lg:text-left">
        <p class="font-medium text-muted" data-anim="up">Hello, I'm</p>
        <h1 class="mt-2 text-5xl font-bold leading-tight sm:text-6xl" data-anim="up" style="--d:.1s">${esc(profile.name)}</h1>
        <p class="mt-4 text-xl font-medium sm:text-2xl" data-anim="up" style="--d:.2s">
          <span class="text-muted">I'm a</span> <span id="typed"></span><span class="caret"></span>
        </p>
        <p class="mx-auto mt-6 max-w-lg leading-relaxed text-muted lg:mx-0" data-anim="up" style="--d:.3s">${esc(profile.about)}</p>
        <div class="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start" data-anim="up" style="--d:.4s">
          <a href="${esc(profile.resume)}" download class="btn btn-solid">${icon(ICONS.download, 'h-4 w-4')} Download CV</a>
          <a href="#contact" class="btn btn-outline">Contact Me</a>
        </div>
        <div class="mt-8 flex justify-center lg:justify-start" data-anim="up" style="--d:.5s">${socials}</div>
      </div>

      <div class="order-1 flex justify-center lg:order-2" data-anim="zoom" style="--d:.2s">
        <div class="relative h-72 w-72 sm:h-96 sm:w-96">
          <div class="ring-spin absolute -inset-4 rounded-full border-2 border-dashed border-line"></div>
          <div class="orbit absolute -inset-10 rounded-full border border-line sm:-inset-12"><span class="absolute top-1/2 -left-1.5 h-3 w-3 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_var(--color-accent)]"></span></div>
          <div class="absolute -inset-1 rounded-full border border-accent/40"></div>
          ${photo(profile.photo, profile.name, 'h-full w-full rounded-full shadow-2xl', initials)}
          <div class="float absolute -left-4 top-10 rounded-2xl border border-line bg-card px-4 py-3 shadow-lg sm:-left-10">
            <div class="text-2xl font-bold">${stats[0].value}${esc(stats[0].suffix)}</div>
            <div class="text-xs text-muted">Years in HR</div>
          </div>
          <div class="float absolute -right-2 bottom-12 rounded-2xl border border-line bg-card px-4 py-3 shadow-lg sm:-right-8" style="--fd:1.5s">
            <div class="text-2xl font-bold">${stats[1].value}${esc(stats[1].suffix)}</div>
            <div class="text-xs text-muted">Hires closed</div>
          </div>
        </div>
      </div>
    </div>
    <a href="#about" class="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block" aria-label="Scroll down">
      <span class="flex h-10 w-6 justify-center rounded-full border-2 border-line pt-2"><span class="scroll-dot h-2 w-1 rounded-full bg-fg"></span></span>
    </a>
  </section>

  <!-- ABOUT -->
  <section id="about" class="relative overflow-hidden bg-surface py-24">
    ${shapes(2, 7)}
    <div class="${container}">
      ${heading('About Me', 'HR & Operations Manager with 6 years across IT and SaaS teams.')}
      <div class="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div class="relative mx-auto w-full max-w-sm" data-anim="left">
          <div class="absolute -right-4 -bottom-4 h-full w-full rounded-3xl border-2 border-accent/40"></div>
          ${photo(profile.photo, profile.name, 'relative aspect-[4/5] rounded-3xl shadow-xl', initials)}
        </div>
        <div data-anim="right">
          <h3 class="text-2xl font-semibold">${esc(profile.role)} <span class="text-muted">&amp; Recruiter</span></h3>
          <p class="mt-4 leading-relaxed text-muted">${esc(profile.about)}</p>
          <div class="mt-8 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
            ${[
              ['Name', profile.name],
              ['Email', profile.email],
              ['Location', profile.location],
              ['Availability', '15-day notice'],
              ['Languages', 'English, Tamil'],
              ['Work mode', 'Hybrid / On-site'],
            ]
              .map(([k, v]) => `<div class="flex gap-2 border-b border-line pb-3"><span class="w-24 shrink-0 font-semibold">${k}</span><span class="truncate text-muted">${esc(v)}</span></div>`)
              .join('')}
          </div>
          <div class="mt-8 flex flex-wrap gap-3">
            <a href="${esc(profile.resume)}" download class="btn btn-solid">${icon(ICONS.download, 'h-4 w-4')} Download CV</a>
          </div>
        </div>
      </div>

      <div class="mt-20 grid grid-cols-2 gap-4 lg:grid-cols-4">
        ${stats
          .map(
            (s, i) => `
          <div class="card p-6 text-center" data-anim="up" style="--d:${i * 0.1}s">
            <div class="text-4xl font-bold"><span data-count="${s.value}">0</span><span class="text-accent">${esc(s.suffix)}</span></div>
            <div class="mt-2 text-sm text-muted">${esc(s.label)}</div>
          </div>`,
          )
          .join('')}
      </div>
    </div>
  </section>

  <!-- SERVICES -->
  <section id="services" class="relative overflow-hidden py-24">
    ${shapes(3, 7)}
    <div class="${container}">
      ${heading('What I Do', 'End-to-end HR, from the first interview to the final settlement.')}
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        ${expertise
          .map(
            (e, i) => `
          <div class="card group p-8" data-anim="up" style="--d:${(i % 3) * 0.1}s">
            <div class="grid h-14 w-14 place-items-center rounded-2xl bg-surface transition duration-300 group-hover:bg-fg group-hover:text-bg">${icon(ICONS[e.icon], 'h-6 w-6')}</div>
            <h3 class="mt-6 text-lg font-semibold">${esc(e.title)}</h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">${esc(e.text)}</p>
          </div>`,
          )
          .join('')}
      </div>
    </div>
  </section>

  <!-- SKILLS -->
  <section id="skills" class="relative overflow-hidden bg-surface py-24">
    ${shapes(4, 7)}
    <div class="${container}">
      ${heading('Skills & Tools', 'Core competencies and the HR stack I work with every day.')}
      <div class="grid gap-6 lg:grid-cols-3">
        ${skillGroups
          .map(
            (g, i) => `
          <div class="card p-8" data-anim="up" style="--d:${i * 0.1}s">
            <h3 class="font-semibold">${esc(g.title)}</h3>
            <ul class="mt-5 space-y-3 text-sm text-muted">
              ${g.items.map((it) => `<li class="flex items-center gap-3"><span class="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"></span>${esc(it)}</li>`).join('')}
            </ul>
          </div>`,
          )
          .join('')}
      </div>
      <div class="mt-10 flex flex-wrap justify-center gap-3" data-anim="up">
        ${tools.map((t) => `<span class="rounded-full border border-line bg-card px-5 py-2 text-sm transition hover:-translate-y-0.5 hover:border-fg">${esc(t)}</span>`).join('')}
      </div>
      <div class="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        ${wins
          .map(
            (w, i) => `
          <div class="text-center" data-anim="zoom" style="--d:${i * 0.07}s">
            <div class="text-2xl font-bold">${esc(w.value)}</div>
            <div class="mt-1 text-xs text-muted">${esc(w.label)}</div>
          </div>`,
          )
          .join('')}
      </div>
    </div>
  </section>

  <!-- EXPERIENCE -->
  <section id="experience" class="relative overflow-hidden py-24">
    ${shapes(5, 8)}
    <div class="${container}">
      ${heading('Experience', 'Six years growing from talent acquisition to running the full HR function.')}
      <div class="timeline relative">
        ${experience
          .map((x, i) => {
            const right = i % 2 === 1
            return `
          <div class="relative mb-10 pl-12 md:grid md:grid-cols-2 md:gap-14 md:pl-0">
            <span class="absolute top-6 left-4 z-10 grid h-4 w-4 -translate-x-1/2 place-items-center rounded-full border-2 border-fg bg-bg md:left-1/2"><span class="h-1.5 w-1.5 rounded-full bg-accent"></span></span>
            <div class="${right ? 'md:col-start-2' : ''}" data-anim="${right ? 'right' : 'left'}">
              <div class="card p-6">
                <span class="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-medium">${icon(ICONS.clock, 'h-3.5 w-3.5')} ${esc(x.period)}</span>
                <h3 class="mt-4 text-lg font-semibold">${esc(x.title)}</h3>
                <div class="text-sm font-medium text-accent">${esc(x.org)}</div>
                <ul class="mt-4 space-y-2 text-sm text-muted">
                  ${x.points.map((p) => `<li class="flex gap-2"><span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-fg"></span>${esc(p)}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>`
          })
          .join('')}
      </div>

      <div class="mt-16 grid gap-6 md:grid-cols-2">
        ${education
          .map(
            (e, i) => `
          <div class="card flex items-start gap-5 p-6" data-anim="up" style="--d:${i * 0.1}s">
            <div class="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-fg text-bg">${icon(i ? ICONS.award : ICONS.cap)}</div>
            <div>
              <h3 class="font-semibold">${esc(e.title)}</h3>
              <div class="mt-1 text-sm text-muted">${esc(e.org)}</div>
              <div class="mt-1 text-xs text-muted">${esc(e.period)}</div>
            </div>
          </div>`,
          )
          .join('')}
      </div>
    </div>
  </section>

  <!-- GALLERY -->
  <section id="gallery" class="relative overflow-hidden bg-surface py-24">
    ${shapes(6, 6)}
    <div class="${container}">
      ${heading('Gallery', 'Events I have hosted and placement drives I have run.')}
      <div id="filters" class="mb-10 flex flex-wrap justify-center gap-2" data-anim="up">
        ${galleryFilters.map((f, i) => `<button data-f="${f}" class="rounded-full border px-5 py-2 text-sm font-medium transition ${i ? 'border-line hover:border-fg' : 'border-fg bg-fg text-bg'}">${f}</button>`).join('')}
      </div>
      <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
        ${gallery
          .map(
            (g, i) => `
          <button data-i="${i}" data-tag="${g.tag}" class="gitem relative overflow-hidden rounded-2xl text-left" data-anim="zoom" style="--d:${(i % 4) * 0.08}s">
            ${photo(g.src, g.title, 'aspect-square w-full')}
            <span class="overlay absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 text-white">
              <span class="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full bg-white/20 backdrop-blur">${icon(ICONS.zoom, 'h-4 w-4')}</span>
              <span class="text-xs uppercase tracking-wider text-white/70">${esc(g.tag)}</span>
              <span class="font-medium">${esc(g.title)}</span>
            </span>
          </button>`,
          )
          .join('')}
      </div>
    </div>
  </section>

  <!-- CONTACT -->
  <section id="contact" class="relative overflow-hidden py-24">
    ${blobs('-bottom-40 -left-32 h-[26rem] w-[26rem]', '-top-24 -right-24 h-[24rem] w-[24rem]')}
    ${shapes(7, 7)}
    <div class="${container}">
      ${heading('Get In Touch', 'Open to HR & operations roles and freelance recruitment work.')}
      <div class="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div class="space-y-4" data-anim="left">
          ${[
            [ICONS.mail, 'Email', profile.email, `mailto:${profile.email}`],
            [ICONS.phone, 'Phone', profile.phone, `tel:${profile.phone.replace(/\s/g, '')}`],
            [ICONS.in, 'LinkedIn', 'pavithraa-velliangiri', profile.linkedin],
            [ICONS.pin, 'Location', profile.location, ''],
          ]
            .filter(([, , v]) => v)
            .map(([ic, k, v, href]) => {
              const inner = `<span class="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-surface transition group-hover:bg-fg group-hover:text-bg">${icon(ic)}</span>
                <span class="min-w-0"><span class="block text-xs text-muted">${k}</span><span class="block truncate font-medium">${esc(v)}</span></span>`
              return href
                ? `<a href="${esc(href)}" ${href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} class="card group flex items-center gap-4 p-5">${inner}</a>`
                : `<div class="card group flex items-center gap-4 p-5">${inner}</div>`
            })
            .join('')}
        </div>

        <form id="contactForm" class="card p-6 sm:p-8 hover:!translate-y-0" data-anim="right">
          <div class="grid gap-4 sm:grid-cols-2">
            <input name="name" required placeholder="Your name" class="rounded-xl border border-line bg-bg px-4 py-3 text-sm outline-none transition focus:border-fg" />
            <input name="email" type="email" required placeholder="Your email" class="rounded-xl border border-line bg-bg px-4 py-3 text-sm outline-none transition focus:border-fg" />
          </div>
          <input name="subject" placeholder="Subject" class="mt-4 w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm outline-none transition focus:border-fg" />
          <textarea name="message" required rows="5" placeholder="Your message" class="mt-4 w-full resize-none rounded-xl border border-line bg-bg px-4 py-3 text-sm outline-none transition focus:border-fg"></textarea>
          <button class="btn btn-solid mt-4 w-full sm:w-auto">${icon(ICONS.send, 'h-4 w-4')} Send Message</button>
        </form>
      </div>
    </div>
  </section>
</main>

<footer class="border-t border-line py-10">
  <div class="${container} flex flex-col items-center gap-5 text-center">
    <a href="#home" class="text-xl font-bold">${esc(firstName)}<span class="text-accent">.</span></a>
    ${socials}
    <p class="text-sm text-muted">© ${new Date().getFullYear()} ${esc(profile.name)}. All rights reserved.</p>
  </div>
</footer>

<div id="progress" class="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent" style="transform:scaleX(0)" aria-hidden="true"></div>
<div id="glow" aria-hidden="true"></div>
<div id="cdot" aria-hidden="true"></div>

<a id="toTop" href="#home" class="fixed right-5 bottom-5 z-30 grid h-12 w-12 place-items-center rounded-full bg-fg text-bg shadow-lg hover:-translate-y-1" aria-label="Back to top">${icon(ICONS.up)}</a>

<div id="lb" class="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer">
  <button data-lb="close" class="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Close">${icon(ICONS.close)}</button>
  <button data-lb="prev" class="absolute left-2 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6" aria-label="Previous">${icon(ICONS.left)}</button>
  <button data-lb="next" class="absolute right-2 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6" aria-label="Next">${icon(ICONS.right)}</button>
  <figure class="w-full max-w-4xl">
    <div class="ph overflow-hidden rounded-2xl"><img id="lbImg" class="max-h-[78vh]" alt="" /></div>
    <figcaption id="lbCap" class="mt-3 text-center text-sm text-white/80"></figcaption>
  </figure>
</div>
`

/* ─────────────────────── Missing photos → placeholder ─────────────────────── */

const markEmpty = (img: HTMLImageElement) => img.closest('.ph')?.classList.add('empty')
document.addEventListener('error', (e) => e.target instanceof HTMLImageElement && markEmpty(e.target), true)
document.addEventListener('load', (e) => e.target instanceof HTMLImageElement && e.target.closest('.ph')?.classList.remove('empty'), true)
document.querySelectorAll<HTMLImageElement>('.ph img').forEach((img) => img.complete && !img.naturalWidth && img.src && markEmpty(img))

/* ─────────────────────── Light / dark mode ─────────────────────── */

const darkQuery = matchMedia('(prefers-color-scheme: dark)')
const isDark = () => (document.documentElement.dataset.theme ?? (darkQuery.matches ? 'dark' : 'light')) === 'dark'
const syncMeta = () => document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark() ? '#0b0b0b' : '#ffffff')
document.querySelectorAll('[data-mode]').forEach((b) =>
  b.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('pv-mode', next)
    } catch {}
    syncMeta()
  }),
)
darkQuery.addEventListener('change', syncMeta)
syncMeta()

/* ─────────────────────── Nav: scrolled state, mobile menu, scrollspy ─────────────────────── */

const header = document.getElementById('nav')!
const toTop = document.getElementById('toTop')!
const progress = document.getElementById('progress')!
const onScroll = () => {
  header.classList.toggle('scrolled', scrollY > 20)
  toTop.classList.toggle('show', scrollY > 600)
  const max = document.documentElement.scrollHeight - innerHeight
  progress.style.transform = `scaleX(${max > 0 ? (scrollY / max).toFixed(4) : 0})`
}
addEventListener('scroll', onScroll, { passive: true })
onScroll()

const menu = document.getElementById('menu')!
const menuBtn = document.getElementById('menuBtn')!
menuBtn.addEventListener('click', () => {
  const open = !menu.classList.toggle('hidden')
  menuBtn.setAttribute('aria-expanded', String(open))
})
menu.addEventListener('click', (e) => (e.target as HTMLElement).closest('a') && menu.classList.add('hidden'))

const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.nav-link')]
const spy = new IntersectionObserver(
  (entries) =>
    entries.forEach((en) => {
      if (!en.isIntersecting) return
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${en.target.id}`))
    }),
  { rootMargin: '-45% 0px -50% 0px' },
)
nav.forEach(([, h]) => {
  const el = document.querySelector(h)
  if (el) spy.observe(el)
})

/* ─────────────────────── Pointer: shape parallax + cursor glow ─────────────────────── */

if (!reduceMotion && matchMedia('(pointer: fine)').matches) {
  const root = document.documentElement
  const glow = document.getElementById('glow')!
  let px = 0
  let py = 0
  let queued = false
  addEventListener(
    'pointermove',
    (e) => {
      px = e.clientX
      py = e.clientY
      if (queued) return
      queued = true
      requestAnimationFrame(() => {
        root.style.setProperty('--mx', (px / innerWidth - 0.5).toFixed(3))
        root.style.setProperty('--my', (py / innerHeight - 0.5).toFixed(3))
        glow.style.transform = `translate(${px}px, ${py}px)`
        glow.classList.add('on')
        queued = false
      })
    },
    { passive: true },
  )
  document.addEventListener('pointerleave', () => glow.classList.remove('on'))
}

/* ─────────────────────── Custom cursor ─────────────────────── */

if (matchMedia('(pointer: fine)').matches) {
  const root = document.documentElement
  root.classList.add('fine')
  const dot = document.getElementById('cdot')!
  addEventListener(
    'pointermove',
    (e) => {
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      root.classList.add('cursor-on')
      root.classList.toggle('cursor-hover', !!(e.target as HTMLElement).closest('a, button, [data-mode], .gitem'))
    },
    { passive: true },
  )
  document.addEventListener('pointerleave', () => root.classList.remove('cursor-on'))
  addEventListener('pointerdown', () => root.classList.add('cursor-down'))
  addEventListener('pointerup', () => root.classList.remove('cursor-down'))
}

/* ─────────────────────── Typing effect ─────────────────────── */

{
  const el = document.getElementById('typed')!
  const words = profile.roles
  if (reduceMotion) el.textContent = words[0]
  else {
    let w = 0
    let c = 0
    let deleting = false
    const tick = () => {
      const word = words[w]
      c += deleting ? -1 : 1
      el.textContent = word.slice(0, c)
      let delay = deleting ? 40 : 85
      if (!deleting && c === word.length) {
        deleting = true
        delay = 1600
      } else if (deleting && c === 0) {
        deleting = false
        w = (w + 1) % words.length
        delay = 300
      }
      setTimeout(tick, delay)
    }
    tick()
  }
}

/* ─────────────────────── Scroll animations + counters ─────────────────────── */

const countUp = (el: HTMLElement) => {
  const target = Number(el.dataset.count)
  if (reduceMotion || !target) return void (el.textContent = String(target))
  const t0 = performance.now()
  const step = (t: number) => {
    const p = Math.min(1, (t - t0) / 1500)
    el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))))
    if (p < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((en) => {
      if (!en.isIntersecting) return
      en.target.classList.add('in')
      en.target.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp)
      io.unobserve(en.target)
    }),
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
)
document.querySelectorAll('[data-anim]').forEach((el) => io.observe(el))

/* ─────────────────────── Contact form → opens email app ─────────────────────── */

document.getElementById('contactForm')!.addEventListener('submit', (e) => {
  e.preventDefault()
  const f = new FormData(e.target as HTMLFormElement)
  const subject = String(f.get('subject') || `Hello from ${f.get('name')}`)
  const body = `${f.get('message')}\n\n— ${f.get('name')} (${f.get('email')})`
  location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
})

/* ─────────────────────── Gallery filter + lightbox ─────────────────────── */

{
  const filters = document.getElementById('filters')!
  const items = [...document.querySelectorAll<HTMLElement>('.gitem')]
  filters.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button')
    if (!btn) return
    const f = btn.dataset.f!
    filters.querySelectorAll('button').forEach((b) => {
      const on = b === btn
      b.classList.toggle('border-fg', on)
      b.classList.toggle('bg-fg', on)
      b.classList.toggle('text-bg', on)
      b.classList.toggle('border-line', !on)
    })
    items.forEach((it) => {
      it.classList.toggle('hide', f !== 'All' && it.dataset.tag !== f)
      it.classList.add('in')
    })
  })

  const lb = document.getElementById('lb')!
  const lbImg = document.getElementById('lbImg') as HTMLImageElement
  const lbCap = document.getElementById('lbCap')!
  let cur = 0
  const visible = () => items.filter((it) => !it.classList.contains('hide')).map((it) => Number(it.dataset.i))
  const show = (i: number) => {
    cur = i
    const g = gallery[i]
    lbImg.closest('.ph')!.classList.remove('empty')
    lbImg.src = g.src
    lbImg.alt = g.title
    lbCap.textContent = `${g.tag} · ${g.title}`
  }
  const step = (d: number) => {
    const v = visible()
    show(v[(v.indexOf(cur) + d + v.length) % v.length])
  }
  const close = () => {
    lb.classList.remove('open')
    document.body.style.overflow = ''
  }
  items.forEach((it) =>
    it.addEventListener('click', () => {
      show(Number(it.dataset.i))
      lb.classList.add('open')
      document.body.style.overflow = 'hidden'
    }),
  )
  lb.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLElement>('[data-lb]')?.dataset.lb
    if (a === 'close' || e.target === lb) close()
    else if (a === 'prev') step(-1)
    else if (a === 'next') step(1)
  })
  addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return
    if (e.key === 'Escape') close()
    if (e.key === 'ArrowLeft') step(-1)
    if (e.key === 'ArrowRight') step(1)
  })
}
