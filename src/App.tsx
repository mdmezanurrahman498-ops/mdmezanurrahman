import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Code2, Globe2, Menu, Mic2, X } from 'lucide-react'

type Language = 'bn' | 'en'

const copy = {
  bn: {
    nav: ['পরিচিতি', 'আমার সম্পর্কে', 'কাজ', 'যোগাযোগ'],
    eyebrow: 'স্বাগতম আমার ব্যক্তিগত পরিসরে',
    titleA: 'ভাবনা থেকে',
    titleB: 'বাস্তবতার পথে।',
    intro: 'আমি মেজানুর রহমান—একজন শিক্ষক, সৃজনশীল নির্মাতা এবং প্রযুক্তিপ্রেমী। শিক্ষা, গল্প ও প্রযুক্তির মাধ্যমে ইতিবাচক কিছু তৈরি করাই আমার আগ্রহ।',
    explore: 'আমার সম্পর্কে জানুন',
    work: 'আমার কাজ দেখুন',
    scroll: 'আরও নিচে দেখুন',
    aboutTag: 'একটু পরিচয়',
    aboutTitle: 'শেখা, তৈরি করা এবং এগিয়ে চলা।',
    aboutText: 'শিক্ষাদান আমাকে মানুষ গড়ার অনুপ্রেরণা দেয়, আর প্রযুক্তি ও সৃজনশীল কাজ আমাকে নতুন সম্ভাবনা খুঁজতে শেখায়। প্রতিটি উদ্যোগে শেখা, সততা ও অর্থবহ প্রভাবকে গুরুত্ব দিই।',
    focus: 'যে বিষয়গুলোতে কাজ করি',
    projectsTag: 'নির্বাচিত উদ্যোগ',
    projectsTitle: 'ভাবনাকে কাজে রূপ দিই।',
    project1: 'শিক্ষা ব্যবস্থাপনার জন্য একটি সমন্বিত ডিজিটাল প্ল্যাটফর্ম।',
    project2: 'জীবনের গল্প, বাস্তবতা ও আবেগঘন কনটেন্টের একটি সৃজনশীল উদ্যোগ।',
    contactTag: 'যোগাযোগ',
    contactTitle: 'একটি সুন্দর কথোপকথন শুরু হোক।',
    contactText: 'কাজ, সহযোগিতা কিংবা নতুন কোনো ধারণা নিয়ে কথা বলতে চাইলে যোগাযোগ করতে পারেন।',
    footer: 'সততা, শিক্ষা ও সৃজনশীলতার পথে।'
  },
  en: {
    nav: ['About', 'My Story', 'Work', 'Contact'],
    eyebrow: 'WELCOME TO MY PERSONAL SPACE',
    titleA: 'Turning ideas',
    titleB: 'into meaningful work.',
    intro: 'I’m Mezanur Rahman—an educator, creative maker, and technology enthusiast. I enjoy building meaningful things through education, stories, and technology.',
    explore: 'Discover my story',
    work: 'Explore my work',
    scroll: 'SCROLL TO EXPLORE',
    aboutTag: 'A LITTLE INTRODUCTION',
    aboutTitle: 'Learning, creating, and moving forward.',
    aboutText: 'Teaching inspires me to help people grow, while technology and creative work encourage me to explore new possibilities. I value learning, integrity, and meaningful impact in every initiative.',
    focus: 'AREAS I EXPLORE',
    projectsTag: 'SELECTED INITIATIVES',
    projectsTitle: 'Ideas brought to life.',
    project1: 'A unified digital platform designed for madrasa management.',
    project2: 'A creative platform for life stories, reality, and emotional storytelling.',
    contactTag: 'GET IN TOUCH',
    contactTitle: 'Let’s start a meaningful conversation.',
    contactText: 'Feel free to reach out about work, collaboration, or a new idea.',
    footer: 'Moving forward with integrity, education, and creativity.'
  }
}

const rise = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } }

export default function App() {
  const [lang, setLang] = useState<Language>('bn')
  const [menuOpen, setMenuOpen] = useState(false)
  const t = copy[lang]
  const navIds = ['home', 'about', 'work', 'contact']
  const focus = [
    { icon: BookOpen, title: lang === 'bn' ? 'শিক্ষা ও পাঠদান' : 'Education & Teaching', text: lang === 'bn' ? 'জ্ঞান ভাগ করে নেওয়া এবং শেখার পরিবেশ তৈরি।' : 'Sharing knowledge and creating spaces to learn.' },
    { icon: Code2, title: lang === 'bn' ? 'প্রযুক্তি ও নির্মাণ' : 'Technology & Building', text: lang === 'bn' ? 'সমস্যার কার্যকর ডিজিটাল সমাধান খোঁজা।' : 'Exploring practical digital solutions to real problems.' },
    { icon: Mic2, title: lang === 'bn' ? 'সৃজনশীল কনটেন্ট' : 'Creative Content', text: lang === 'bn' ? 'গল্প, অভিজ্ঞতা ও ভাবনা মানুষের কাছে পৌঁছে দেওয়া।' : 'Sharing stories, experiences, and ideas.' }
  ]

  return (
    <main className="overflow-hidden bg-forest text-ivory">
      <div className="pointer-events-none fixed inset-0 site-grid opacity-70" />
      <div className="orb fixed -left-40 top-20 h-96 w-96 rounded-full bg-emerald/70 opacity-70" />
      <div className="orb fixed -right-40 top-[35%] h-96 w-96 rounded-full bg-amber-700/20 opacity-50" />

      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <a href="#home" className="text-sm font-semibold tracking-[.18em] text-champagne">MMR<span className="ml-2 text-white/80">/ PORTFOLIO</span></a>
        <nav className="hidden items-center gap-8 md:flex">
          {t.nav.map((item, i) => <a key={item} href={`#${navIds[i]}`} className="text-sm text-white/65 transition hover:text-champagne">{item}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')} className="glass flex items-center gap-2 rounded-full px-3 py-2 text-xs text-champagne" aria-label="Change language"><Globe2 size={14}/>{lang === 'bn' ? 'EN' : 'বাং'}</button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="glass rounded-full p-2 md:hidden" aria-label="Toggle menu">{menuOpen ? <X size={18}/> : <Menu size={18}/>}</button>
        </div>
        {menuOpen && <nav className="glass absolute left-5 right-5 top-20 flex flex-col gap-4 rounded-2xl p-5 md:hidden">{t.nav.map((item, i) => <a onClick={() => setMenuOpen(false)} key={item} href={`#${navIds[i]}`} className="text-sm">{item}</a>)}</nav>}
      </header>

      <section id="home" className="relative mx-auto flex min-h-[82vh] max-w-7xl flex-col justify-center px-5 pb-24 pt-16 md:px-10 md:pt-20">
        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: .13 } } }} className="max-w-4xl">
          <motion.div variants={rise} transition={{ duration: .7 }} className="mb-7 flex items-center gap-3 text-[10px] font-semibold tracking-[.28em] text-champagne md:text-xs"><span className="h-px w-9 bg-champagne"/>{t.eyebrow}</motion.div>
          <motion.h1 variants={rise} transition={{ duration: .8 }} className="text-5xl font-semibold leading-[1.13] tracking-tight md:text-7xl lg:text-8xl">
            {t.titleA}<br/><span className="gold-text">{t.titleB}</span>
          </motion.h1>
          <motion.p variants={rise} transition={{ duration: .8 }} className="font-bn mt-8 max-w-2xl text-base leading-8 text-white/65 md:text-lg md:leading-9">{t.intro}</motion.p>
          <motion.div variants={rise} transition={{ duration: .8 }} className="mt-10 flex flex-wrap gap-3">
            <a href="#about" className="group inline-flex items-center gap-3 rounded-full bg-champagne px-6 py-3.5 text-sm font-semibold text-forest transition hover:bg-[#ead5a5]">{t.explore}<ArrowUpRight size={16}/></a>
            <a href="#work" className="glass inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm text-white/85 transition hover:border-champagne/50">{t.work}<ArrowRight size={16}/></a>
          </motion.div>
        </motion.div>
        <div className="absolute bottom-8 left-5 flex items-center gap-3 text-[9px] tracking-[.3em] text-white/35 md:left-10"><ArrowDown size={13}/>{t.scroll}</div>
        <div className="pointer-events-none absolute bottom-16 right-10 hidden h-64 w-64 items-center justify-center rounded-full border border-champagne/15 md:flex"><div className="absolute inset-5 rounded-full border border-champagne/10"/><div className="h-36 w-36 rounded-full border border-champagne/20 bg-gradient-to-br from-champagne/10 to-transparent"/><span className="absolute text-5xl font-light text-champagne/50">م</span></div>
      </section>

      <section id="about" className="relative border-t border-white/10 bg-white/[.025] px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-[.7fr_1.3fr] md:gap-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: .3 }} variants={rise} transition={{ duration: .7 }}>
            <p className="text-[10px] font-semibold tracking-[.28em] text-champagne">{t.aboutTag}</p>
            <div className="mt-7 aspect-[4/5] max-w-xs overflow-hidden rounded-[2rem] border border-champagne/20 bg-gradient-to-br from-emerald to-[#10271f] p-5">
              <div className="flex h-full items-end rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_50%_30%,rgba(216,189,131,.15),transparent_55%)] p-5"><span className="text-xs tracking-[.2em] text-white/35">PROFILE PHOTO<br/>COMING SOON</span></div>
            </div>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: .3 }} variants={rise} transition={{ duration: .7, delay: .1 }} className="self-center">
            <h2 className="font-bn max-w-2xl text-3xl font-semibold leading-tight md:text-5xl">{t.aboutTitle}</h2>
            <p className="font-bn mt-7 max-w-2xl text-base leading-8 text-white/60">{t.aboutText}</p>
            <p className="mt-12 text-[10px] font-semibold tracking-[.25em] text-champagne">{t.focus}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">{focus.map(({ icon: Icon, title, text: desc }) => <div key={title} className="glass rounded-2xl p-4 transition duration-300 hover:-translate-y-1 hover:border-champagne/40"><Icon className="mb-5 text-champagne" size={20}/><h3 className="font-bn text-sm font-semibold">{title}</h3><p className="font-bn mt-2 text-xs leading-6 text-white/45">{desc}</p></div>)}</div>
          </motion.div>
        </div>
      </section>

      <section id="work" className="relative mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={rise} transition={{ duration: .7 }}>
          <p className="text-[10px] font-semibold tracking-[.28em] text-champagne">{t.projectsTag}</p>
          <h2 className="font-bn mt-5 text-3xl font-semibold md:text-5xl">{t.projectsTitle}</h2>
        </motion.div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <motion.a href="#contact" whileHover={{ y: -6 }} className="glass group rounded-[2rem] p-7 md:p-10">
            <div className="flex items-start justify-between"><span className="rounded-full border border-champagne/25 px-3 py-1 text-[10px] tracking-widest text-champagne">01 / DIGITAL EDUCATION</span><ArrowUpRight className="text-champagne transition group-hover:translate-x-1 group-hover:-translate-y-1"/></div>
            <div className="mt-16 text-3xl font-semibold">Madrasa<span className="gold-text">One</span></div>
            <p className="font-bn mt-4 max-w-md leading-7 text-white/55">{t.project1}</p>
          </motion.a>
          <motion.a href="#contact" whileHover={{ y: -6 }} className="glass group rounded-[2rem] p-7 md:p-10">
            <div className="flex items-start justify-between"><span className="rounded-full border border-champagne/25 px-3 py-1 text-[10px] tracking-widest text-champagne">02 / CREATIVE MEDIA</span><ArrowUpRight className="text-champagne transition group-hover:translate-x-1 group-hover:-translate-y-1"/></div>
            <div className="mt-16 text-3xl font-semibold">Voice <span className="gold-text">of Mezan</span></div>
            <p className="font-bn mt-4 max-w-md leading-7 text-white/55">{t.project2}</p>
          </motion.a>
        </div>
      </section>

      <section id="contact" className="relative border-t border-white/10 bg-white/[.025] px-5 py-24 text-center md:px-10 md:py-32">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={rise} transition={{ duration: .7 }} className="mx-auto max-w-3xl">
          <p className="text-[10px] font-semibold tracking-[.28em] text-champagne">{t.contactTag}</p>
          <h2 className="font-bn mt-6 text-4xl font-semibold leading-tight md:text-6xl">{t.contactTitle}</h2>
          <p className="font-bn mx-auto mt-6 max-w-xl leading-8 text-white/55">{t.contactText}</p>
          <a href="mailto:hello@example.com" className="mt-9 inline-flex items-center gap-3 rounded-full bg-champagne px-7 py-4 text-sm font-semibold text-forest transition hover:bg-[#ead5a5]">Get in touch <ArrowUpRight size={17}/></a>
          <p className="mt-4 text-xs text-white/30">Contact email will be added after confirmation.</p>
        </motion.div>
      </section>

      <footer className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-8 text-center text-xs text-white/35 md:flex-row md:px-10"><span>© {new Date().getFullYear()} Md Mezanur Rahman</span><span className="font-bn">{t.footer}</span><a href="#home" className="text-champagne transition hover:text-white">Back to top ↑</a></footer>
    </main>
  )
}