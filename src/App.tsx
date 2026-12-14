import { useState, useEffect, FormEvent } from 'react'
import { Phone, MessageCircle, MapPin, Clock, ChevronLeft, ChevronRight, X, Menu, Globe, ArrowUpRight, Star } from 'lucide-react'
import { PHONE, WA, MAP, MAP_EMBED, IMG, treatments, gallery, pts } from './content'

type Lang = 'en' | 'ar'
const T = {
  en: { nav: ['Home', 'About', 'Treatments', 'Our Work', 'Contact'], book: 'Book an Appointment', explore: 'Explore Treatments',
    h1a: 'Precision in Every Detail.', h1b: 'Confidence in Every Smile.', sub: 'Cosmetic dentistry, dental implants and zirconia restorations in the heart of Ismailia.',
    aboutT: 'Cosmetic dentistry & implants, with attention to every detail', aboutP: 'Dr. Amr Medhat Clinics focuses on cosmetic dentistry and dental implants. A beautiful smile is more than aesthetics: it is precision, harmony and attention to detail.',
    trT: 'Treatments', more: 'Learn more', less: 'Close', req: 'Request this treatment',
    wT: 'Our Work', wP: 'Images from the clinic’s public posts. Individual results vary.', all: 'All',
    whyT: 'Why patients choose us', why: [['Attention to detail', 'Precision at every step of care.'], ['Personalised planning', 'A plan built around your smile and goals.'], ['Cosmetic focus', 'Shape, shade and harmony considered together.'], ['Patient-focused care', 'Clear explanations, unhurried visits.']],
    revT: 'Patient reviews', revP: 'Directory listings report 5.0 from 45 Google reviews (not live-verified). Verified reviews will be added here once permission and wording are confirmed.',
    bT: 'Request an appointment', bP: 'Your details open in WhatsApp. This is a request only; the clinic confirms your time.', name: 'Full name', phone: 'Phone number', tr: 'Preferred treatment', date: 'Preferred date', notes: 'Additional notes', send: 'Send via WhatsApp', choose: 'Choose…',
    cT: 'Visit us', addr: 'Qasr Building, Sultan Hussein Street, above McDonald’s, Ismailia', hours: 'Sun–Thu & Sat, 10am–8pm (per directory listing; confirm with the clinic)', dir: 'Get directions', foot: 'Demo website concept. Not an official clinic website.' },
  ar: { nav: ['الرئيسية', 'من نحن', 'العلاجات', 'أعمالنا', 'تواصل'], book: 'احجز موعدك', explore: 'استكشف العلاجات',
    h1a: 'دقة في كل تفصيلة..', h1b: 'وثقة في كل ابتسامة.', sub: 'تجميل وزراعة الأسنان وتركيبات الزيركون في قلب الإسماعيلية.',
    aboutT: 'تجميل وزراعة الأسنان باهتمام بكل تفصيلة', aboutP: 'تركّز عيادات د. عمرو مدحت على تجميل وزراعة الأسنان. الابتسامة الجميلة أكثر من مظهر: هي دقة وانسجام واهتمام بالتفاصيل.',
    trT: 'العلاجات', more: 'اعرف المزيد', less: 'إغلاق', req: 'اطلب هذا العلاج',
    wT: 'أعمالنا', wP: 'صور من منشورات العيادة العامة. تختلف النتائج من مريض لآخر.', all: 'الكل',
    whyT: 'لماذا يختارنا المرضى', why: [['الاهتمام بالتفاصيل', 'دقة في كل خطوة من الرعاية.'], ['خطة علاج مخصصة', 'خطة مبنية على ابتسامتك وأهدافك.'], ['تركيز على التجميل', 'الشكل واللون والانسجام معًا.'], ['رعاية تهتم بالمريض', 'شرح واضح وزيارات دون استعجال.']],
    revT: 'آراء المرضى', revP: 'تذكر الأدلة تقييم 5.0 من 45 مراجعة على جوجل (غير مؤكد لحظيًا). ستُضاف المراجعات الموثقة بعد تأكيد الإذن والنص.',
    bT: 'اطلب موعدًا', bP: 'تُفتح بياناتك في واتساب. هذا طلب فقط، والعيادة تؤكد الموعد.', name: 'الاسم الكامل', phone: 'رقم الهاتف', tr: 'العلاج المطلوب', date: 'التاريخ المفضل', notes: 'ملاحظات إضافية', send: 'أرسل عبر واتساب', choose: 'اختر…',
    cT: 'زورونا', addr: 'برج القيصر، شارع السلطان حسين، فوق ماكدونالدز، الإسماعيلية', hours: 'الأحد–الخميس والسبت، 10ص–8م (حسب الدليل؛ يرجى التأكد من العيادة)', dir: 'الاتجاهات', foot: 'نموذج تجريبي للموقع. ليس الموقع الرسمي للعيادة.' },
}
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-r]')
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .12 })
    els.forEach(e => io.observe(e)); return () => io.disconnect()
  })
}
const ids = ['home', 'about', 'treatments', 'work', 'contact']

function Img({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [bad, setBad] = useState(false)
  if (bad) return <div role="img" aria-label={alt} className={`bg-gradient-to-br from-ink to-[#1d4a5c] grid place-items-center text-gold/70 text-xs p-4 text-center ${className}`}>Placeholder: add clinic photo</div>
  return <img src={src} alt={alt} loading="lazy" referrerPolicy="no-referrer" onError={() => setBad(true)} className={`object-cover ${className}`} />
}

export default function App() {
  const [lang, setLang] = useState<Lang>('en')
  const [open, setOpen] = useState(false)
  const [exp, setExp] = useState<string | null>(null)
  const [cat, setCat] = useState('all')
  const [box, setBox] = useState<number | null>(null)
  const [f, setF] = useState({ name: '', phone: '', tr: '', date: '', notes: '' })
  const t = T[lang]
  useReveal()
  const nav = (d: number) => setBox(b => b === null ? b : (b + d + gallery.filter(g => g.src).length) % gallery.filter(g => g.src).length)
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr' }, [lang])
  useEffect(() => { const k = (e: KeyboardEvent) => (e.key === 'Escape' && setBox(null), e.key === 'ArrowRight' && nav(1), e.key === 'ArrowLeft' && nav(-1)); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  const wa = (msg: string) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const m = `Hello Dr. Amr Medhat Clinics, I would like to request an appointment.\nName: ${f.name}\nPhone: ${f.phone}\nTreatment: ${f.tr}\nPreferred date: ${f.date}\nNotes: ${f.notes || '-'}`
    window.open(wa(m), '_blank', 'noopener')
  }
  const cats = ['all', ...Array.from(new Set(gallery.map(g => g.cat)))]
  const shown = gallery.filter(g => cat === 'all' || g.cat === cat).sort((a, b) => +!!b.src - +!!a.src)
  const btn = 'inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition'
  const field = 'w-full rounded-xl border border-mist bg-white px-4 py-3 text-sm'

  return (<div>
    <header className="fixed inset-x-0 top-0 z-40 bg-sand/90 backdrop-blur border-b border-mist">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3" aria-label="Main">
        <a href="#home" className="flex items-center gap-3">
          <img src={IMG.logo} alt="" referrerPolicy="no-referrer" onError={e => (e.currentTarget.style.display = 'none')} className="h-10 w-10 rounded-full object-cover" />
          <span className="font-serif text-xl leading-none">Dr. Amr Medhat<span className="block text-[10px] tracking-[.25em] text-gold">CLINICS</span></span>
        </a>
        <ul className="hidden gap-7 text-sm md:flex">{ids.map((id, i) => <li key={id}><a href={`#${id}`} className="hover:text-gold">{t.nav[i]}</a></li>)}</ul>
        <div className="flex items-center gap-2">
          <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="flex items-center gap-1 rounded-full border border-mist px-3 py-2 text-xs" aria-label="Switch language"><Globe size={14} />{lang === 'en' ? 'العربية' : 'EN'}</button>
          <a href="#book" className={`${btn} hidden bg-ink text-sand hover:bg-gold md:inline-flex`}>{t.book}</a>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        </div>
      </nav>
      {open && <div className="border-t border-mist bg-sand px-5 py-4 md:hidden">{ids.map((id, i) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block py-2">{t.nav[i]}</a>)}<a href="#book" onClick={() => setOpen(false)} className={`${btn} mt-2 bg-ink text-sand`}>{t.book}</a></div>}
    </header>

    <main>
      <section id="home" className="relative bg-ink pt-28 text-sand">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 md:grid-cols-2 md:pb-28">
          <div className="reveal">
            <p className="mb-5 text-xs tracking-[.3em] text-gold">{lang === 'en' ? 'ISMAILIA · COSMETIC DENTISTRY & IMPLANTS' : 'الإسماعيلية · تجميل وزراعة الأسنان'}</p>
            <h1 className="font-serif text-[2.6rem] leading-[1.1] md:text-7xl">{t.h1a}<span className="block text-gold">{t.h1b}</span></h1>
            <p className="mt-6 max-w-md text-sand/75">{t.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#book" className={`${btn} bg-gold text-ink hover:bg-sand`}>{t.book}</a><a href="#treatments" className={`${btn} border border-sand/30 hover:border-gold`}>{t.explore}</a></div>
          </div>
          <div className="reveal relative mx-auto w-full max-w-md" style={{ animationDelay: '.15s' }}>
            <div className="absolute -inset-3 rounded-[2rem] border border-gold/40" />
            <Img src={IMG.transform} alt="Smile transformation from the clinic's public post" className="relative aspect-[4/5] w-full rounded-[1.6rem]" />
          </div>
        </div>
        <div className="border-t border-sand/15"><ul className="mx-auto grid max-w-6xl grid-cols-1 gap-3 px-5 py-5 text-xs text-sand/70 sm:grid-cols-3"><li className="flex items-center gap-2"><Star size={14} className="text-gold" />{lang === 'en' ? '5.0 on Google (directory-reported, 45 reviews)' : '5.0 على جوجل (حسب الدليل، 45 مراجعة)'}</li><li className="flex items-center gap-2"><MapPin size={14} className="text-gold" />{lang === 'en' ? 'Sultan Hussein St., Ismailia' : 'شارع السلطان حسين، الإسماعيلية'}</li><li className="flex items-center gap-2"><MessageCircle size={14} className="text-gold" />{lang === 'en' ? 'Book via WhatsApp' : 'احجز عبر واتساب'}</li></ul></div>
      </section>

      <section id="about" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:py-32 md:grid-cols-5">
        <Img src={IMG.zircon} alt="Zirconia restoration from the clinic's public post" className="aspect-square w-full rounded-[1.6rem] md:col-span-2" />
        <div className="md:col-span-3"><h2 className="font-serif text-4xl md:text-5xl">{t.aboutT}</h2><p className="mt-5 max-w-xl text-ink/70">{t.aboutP}</p></div>
      </section>

      <section id="treatments" className="bg-mist/60 py-20 md:py-32"><div className="mx-auto max-w-6xl px-5">
        <p data-r className="r text-xs tracking-[.3em] text-gold">{lang === 'en' ? 'WHAT WE DO' : 'خدماتنا'}</p>
        <h2 data-r className="r mt-3 font-serif text-4xl md:text-6xl">{t.trT}</h2>
        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-6 md:gap-5">
          {treatments.map((x, i) => {
            const big = i === 1 || i === 3, dark = i === 0 || i === 4
            const photo = i === 1 ? IMG.zircon : i === 3 ? IMG.transform : ''
            return (
              <article key={x.id} data-r className={`r group relative flex flex-col overflow-hidden rounded-[1.4rem] ${big ? 'md:col-span-3' : i === 6 ? 'md:col-span-6' : 'md:col-span-2'} ${dark ? 'bg-ink text-sand' : 'bg-sand'} border border-ink/10 transition duration-500 hover:-translate-y-1 hover:shadow-xl`} style={{ transitionDelay: `${(i % 3) * 60}ms` }}>
                {photo && <Img src={photo} alt={x.t[lang]} className="h-48 w-full transition duration-700 group-hover:scale-105 md:h-64" />}
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <span className="font-serif text-5xl leading-none text-gold/70">0{i + 1}</span>
                  <h3 className="mt-4 font-serif text-2xl md:text-3xl">{x.t[lang]}</h3>
                  <p className={`mt-2 text-sm ${dark ? 'text-sand/70' : 'text-ink/65'}`}>{x.d[lang]}</p>
                  <ul className={`mt-4 space-y-1.5 text-sm ${dark ? 'text-sand/85' : 'text-ink/80'}`}>{pts[x.id][lang].map(p => <li key={p} className="flex gap-2"><span className="mt-2 h-1 w-3 shrink-0 bg-gold" />{p}</li>)}</ul>
                  <button onClick={() => setExp(exp === x.id ? null : x.id)} aria-expanded={exp === x.id} className="mt-4 self-start text-xs font-medium text-gold underline underline-offset-4">{exp === x.id ? t.less : t.more}</button>
                  {exp === x.id && <p className="reveal mt-2 text-sm opacity-80">{x.more[lang]}</p>}
                  <a href={wa(`Hello, I'd like to ask about: ${x.id}`)} target="_blank" rel="noopener noreferrer" className={`${btn} mt-6 self-start ${dark ? 'bg-gold text-ink hover:bg-sand' : 'bg-ink text-sand hover:bg-gold'}`}>{t.req}<ArrowUpRight size={16} className="rtl:-scale-x-100" /></a>
                </div>
              </article>)
          })}
        </div></div></section>

      <section id="work" className="mx-auto max-w-6xl px-5 py-20 md:py-32">
        <p data-r className="r text-xs tracking-[.3em] text-gold">{lang === 'en' ? 'PORTFOLIO' : 'معرض الأعمال'}</p>
        <h2 data-r className="r mt-3 font-serif text-4xl md:text-6xl">{t.wT}</h2><p className="mt-3 max-w-xl text-ink/65">{t.wP}</p>
        <div className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0" role="tablist">{cats.map(c => <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`shrink-0 rounded-full border px-5 py-2 text-xs transition ${cat === c ? 'border-ink bg-ink text-sand' : 'border-ink/20 hover:border-gold hover:text-gold'}`}>{c === 'all' ? t.all : c}<span className="ms-2 opacity-50">{gallery.filter(g => g.src && (c === 'all' || g.cat === c)).length}</span></button>)}</div>
        <div className="mt-8 grid gap-4 md:grid-cols-12 md:gap-5">{shown.map((g, i) => {
          const real = gallery.filter(x => x.src); const idx = real.indexOf(g)
          const span = !g.src ? 'md:col-span-6' : shown.length === 1 ? 'md:col-span-8 md:col-start-3' : i === 0 ? 'md:col-span-7' : 'md:col-span-5'
          return g.src ? (
            <button key={g.src} onClick={() => setBox(idx)} aria-label={g.cap[lang]} className={`group relative overflow-hidden rounded-[1.4rem] text-start ${span}`}>
              <Img src={g.src} alt={g.cap[lang]} className="aspect-[4/5] w-full transition duration-700 group-hover:scale-105 md:aspect-[4/3]" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent p-5 pt-16 text-xs text-sand"><span className="mb-1 block text-[10px] tracking-[.2em] text-gold">{g.cat.toUpperCase()}</span>{g.cap[lang]}</span>
              <span className="absolute end-4 top-4 rounded-full bg-sand/90 p-2 opacity-0 transition group-hover:opacity-100"><ArrowUpRight size={14} className="rtl:-scale-x-100" /></span>
            </button>) : (
            <div key={g.cat} className={`grid min-h-40 place-items-center rounded-[1.4rem] border border-dashed border-ink/25 p-8 text-center text-sm text-ink/50 ${span}`}><div><p className="mb-1 text-[10px] tracking-[.2em] text-gold">{g.cat.toUpperCase()}</p>{g.cap[lang]}</div></div>)
        })}</div>
      </section>

      <section className="bg-ink py-20 md:py-32 text-sand"><div className="mx-auto max-w-6xl px-5">
        <h2 className="font-serif text-4xl md:text-5xl">{t.whyT}</h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{t.why.map(([a, b]) => <div key={a} className="border-t border-gold/60 pt-5"><h3 className="font-serif text-2xl text-gold">{a}</h3><p className="mt-2 text-sm text-sand/70">{b}</p></div>)}</div>
      </div></section>

      <section className="mx-auto max-w-3xl px-5 py-20 md:py-32 text-center">
        <h2 className="font-serif text-4xl">{t.revT}</h2>
        <div className="mt-4 flex justify-center gap-1 text-gold" aria-hidden>{[0, 1, 2, 3, 4].map(i => <Star key={i} size={18} fill="currentColor" />)}</div>
        <p className="mt-4 text-sm text-ink/65">{t.revP}</p>
        <div className="mt-8 rounded-[1.4rem] border border-dashed border-ink/25 p-10 text-sm text-ink/45">Placeholder: verified Google reviews</div>
      </section>

      <section id="book" className="bg-mist/60 py-20 md:py-32"><div className="mx-auto max-w-2xl px-5">
        <h2 className="font-serif text-4xl md:text-5xl">{t.bT}</h2><p className="mt-3 text-sm text-ink/65">{t.bP}</p>
        <form onSubmit={submit} className="mt-8 grid gap-4">
          <input required aria-label={t.name} placeholder={t.name} className={field} value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
          <input required type="tel" aria-label={t.phone} placeholder={t.phone} className={field} value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} />
          <select required aria-label={t.tr} className={field} value={f.tr} onChange={e => setF({ ...f, tr: e.target.value })}><option value="">{t.tr}: {t.choose}</option>{treatments.map(x => <option key={x.id} value={x.id}>{x.t[lang]}</option>)}</select>
          <input required type="date" aria-label={t.date} className={field} value={f.date} onChange={e => setF({ ...f, date: e.target.value })} />
          <textarea aria-label={t.notes} placeholder={t.notes} rows={3} className={field} value={f.notes} onChange={e => setF({ ...f, notes: e.target.value })} />
          <button className={`${btn} justify-center bg-ink text-sand hover:bg-gold`}><MessageCircle size={16} />{t.send}</button>
        </form></div></section>

      <section id="contact" className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:py-32 md:grid-cols-2">
        <div><h2 className="font-serif text-4xl md:text-5xl">{t.cT}</h2>
          <ul className="mt-8 space-y-5 text-sm">
            <li className="flex gap-3"><MapPin className="shrink-0 text-gold" size={18} />{t.addr}</li>
            <li className="flex gap-3"><Clock className="shrink-0 text-gold" size={18} />{t.hours}</li>
            <li className="flex gap-3"><Phone className="shrink-0 text-gold" size={18} /><a href={`tel:${PHONE}`} dir="ltr">{PHONE}</a></li></ul>
          <div className="mt-8 flex flex-wrap gap-3"><a href={wa('Hello Dr. Amr Medhat Clinics')} target="_blank" rel="noopener noreferrer" className={`${btn} bg-ink text-sand hover:bg-gold`}><MessageCircle size={16} />WhatsApp</a><a href={MAP} target="_blank" rel="noopener noreferrer" className={`${btn} border border-ink/25`}>{t.dir}</a></div></div>
        <iframe title="Map" src={MAP_EMBED} loading="lazy" className="h-80 w-full rounded-[1.4rem] border-0 md:h-full" />
      </section>
    </main>

    <footer className="bg-ink py-8 pb-24 md:pb-8 text-center text-xs text-sand/60">© Dr. Amr Medhat Clinics · {t.foot}</footer>
    <a href={wa('Hello Dr. Amr Medhat Clinics')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="fixed bottom-20 end-4 z-40 hidden h-14 w-14 md:bottom-5 md:end-5 md:grid place-items-center rounded-full bg-[#25D366] text-white shadow-lg"><MessageCircle /></a>

    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-px border-t border-mist bg-mist pb-[env(safe-area-inset-bottom)] text-xs md:hidden">
      <a href={`tel:${PHONE}`} className="flex items-center justify-center gap-2 bg-sand py-4"><Phone size={15} />{lang === 'en' ? 'Call' : 'اتصل'}</a>
      <a href={wa('Hello Dr. Amr Medhat Clinics')} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-sand py-4"><MessageCircle size={15} />WhatsApp</a>
      <a href="#book" className="flex items-center justify-center bg-ink py-4 text-sand">{t.book.split(' ').slice(0, 2).join(' ')}</a></div>
    {box !== null && <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 grid place-items-center bg-ink/95 p-4" onClick={() => setBox(null)}>
      <button className="absolute end-5 top-5 text-sand" aria-label="Close" onClick={() => setBox(null)}><X /></button>
      <button aria-label="Previous" className="absolute start-3 top-1/2 text-sand" onClick={e => { e.stopPropagation(); nav(-1) }}><ChevronLeft className="rtl:hidden" /><ChevronRight className="hidden rtl:block" /></button>
      <button aria-label="Next" className="absolute end-3 top-1/2 text-sand" onClick={e => { e.stopPropagation(); nav(1) }}><ChevronRight className="rtl:hidden" /><ChevronLeft className="hidden rtl:block" /></button>
      <figure onClick={e => e.stopPropagation()} className="max-h-full max-w-3xl"><Img src={gallery.filter(g => g.src)[box].src} alt={gallery.filter(g => g.src)[box].cap[lang]} className="max-h-[80vh] w-auto rounded-2xl" /><figcaption className="mt-3 text-center text-xs text-sand/70">{gallery.filter(g => g.src)[box].cap[lang]}</figcaption></figure></div>}
  </div>)
}
