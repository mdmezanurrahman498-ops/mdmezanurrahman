import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Award, BadgeCheck, CalendarDays, Expand, X } from 'lucide-react'
import { certificateCategories, certificateSkillGroups, certificates } from './certificates'
import type { Certificate, CertificateCategory } from './certificates'

type Row=Record<string,any>
type Filter='all'|CertificateCategory

export default function CertificatesSection({bn,dynamicRows=[]}:{bn:boolean;dynamicRows?:Row[]}){
 const [filter,setFilter]=useState<Filter>('all')
 const [selected,setSelected]=useState<Certificate|null>(null)
 const dynamicCertificates=useMemo<Certificate[]>(()=>dynamicRows.filter(r=>r.proof_url).map(r=>{
  const match=String(r.description_en||'').match(/^\[category:(professional|leadership|environment|culture|volunteer)\]\s*/)
  const cleanDescriptionEn=String(r.description_en||'').replace(/^\[category:(professional|leadership|environment|culture|volunteer)\]\s*/,'')
  return {
   id:'admin-'+r.id,
   category:(match?.[1]||'leadership') as CertificateCategory,
   title_bn:r.title_bn||r.title_en||'সার্টিফিকেট',
   title_en:r.title_en||r.title_bn||'Certificate',
   issuer_bn:r.issuer_bn||r.issuer_en||'',
   issuer_en:r.issuer_en||r.issuer_bn||'',
   date_bn:r.achievement_date||'',
   date_en:r.achievement_date||'',
   description_bn:r.description_bn||cleanDescriptionEn,
   description_en:cleanDescriptionEn||r.description_bn||'',
   image:r.proof_url,
  }
 }),[dynamicRows])
 const all=[...certificates,...dynamicCertificates]
 const visible=filter==='all'?all:all.filter(c=>c.category===filter)
 const featured=certificates.filter(c=>c.featured)
 const stats=[
  {value:String(all.length),label:bn?'সার্টিফিকেট ও স্বীকৃতি':'Certificates & recognitions'},
  {value:'6',label:bn?'পেশাগত প্রশিক্ষণ':'Professional trainings'},
  {value:'2017–2026',label:bn?'অর্জনের সময়কাল':'Years covered'},
  {value:'5',label:bn?'বিষয়ভিত্তিক বিভাগ':'Subject categories'},
 ]
 return <section id="certificates" className="border-y border-white/10 bg-white/[.025] px-5 py-20 md:px-10 md:py-24">
  <div className="mx-auto max-w-7xl">
   <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
    <div>
     <p className="text-[10px] font-semibold tracking-[.28em] text-champagne">{bn?'সার্টিফিকেট ও প্রশিক্ষণ গ্যালারি':'CERTIFICATES & TRAINING GALLERY'}</p>
     <h2 className="font-bn mt-4 text-3xl font-semibold leading-tight md:text-5xl">{bn?'শেখা, প্রশিক্ষণ ও অর্জনের প্রমাণ':'Learning, training and recognition'}</h2>
     <p className="font-bn mt-5 max-w-3xl leading-8 text-white/55">{bn?'শিক্ষকতা, ইমাম প্রশিক্ষণ, কম্পিউটার ও গ্রাফিক ডিজাইন, ইলেকট্রিক্যাল দক্ষতা, নেতৃত্ব, পরিবেশ, মানবাধিকার, সাহিত্য ও স্বেচ্ছাসেবার সার্টিফিকেটগুলো বিষয় অনুযায়ী সাজানো হয়েছে। ব্যক্তিগত নম্বর ও জন্মতারিখের মতো সংবেদনশীল তথ্য প্রকাশিত ছবিতে ঢেকে দেওয়া হয়েছে।':'Certificates in teaching, imam training, computer and graphic design, electrical skills, leadership, environment, human rights, literature and volunteering are organised by subject. Sensitive details such as personal numbers and date of birth are covered in the published images.'}</p>
    </div>
    <div className="glass flex items-center gap-3 rounded-2xl px-5 py-4 text-sm text-white/70"><BadgeCheck className="shrink-0 text-champagne"/><span className="font-bn">{bn?'প্রতিটি কার্ডে ক্লিক করলে বড় ছবি দেখা যাবে।':'Select any card to view the certificate at a larger size.'}</span></div>
   </div>

   <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
    {stats.map(s=><div key={s.label} className="glass rounded-2xl p-5"><p className="text-3xl font-semibold text-champagne">{s.value}</p><p className="font-bn mt-2 text-sm text-white/55">{s.label}</p></div>)}
   </div>

   <div className="mt-14">
    <h3 className="font-bn text-2xl font-semibold">{bn?'প্রধান যোগ্যতা ও প্রশিক্ষণ':'Key qualifications & training'}</h3>
    <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
     {featured.map(c=><button key={c.id} onClick={()=>setSelected(c)} className="glass group rounded-2xl p-6 text-left transition hover:-translate-y-1">
      <Award className="mb-4 text-champagne"/>
      <h4 className="font-bn text-lg font-semibold leading-7">{bn?c.title_bn:c.title_en}</h4>
      <p className="font-bn mt-2 text-sm text-champagne">{bn?c.issuer_bn:c.issuer_en}</p>
      <p className="font-bn mt-2 flex items-center gap-2 text-xs text-white/45"><CalendarDays size={14}/>{bn?c.date_bn:c.date_en}</p>
      <p className="font-bn mt-3 text-sm leading-7 text-white/55">{bn?c.description_bn:c.description_en}</p>
     </button>)}
    </div>
   </div>

   <div className="mt-14">
    <h3 className="font-bn text-2xl font-semibold">{bn?'সার্টিফিকেট থেকে অর্জিত দক্ষতা':'Skills evidenced by these certificates'}</h3>
    <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
     {certificateSkillGroups.map(group=><div key={group.title_en} className="glass rounded-2xl p-6">
      <h4 className="font-bn font-semibold text-champagne">{bn?group.title_bn:group.title_en}</h4>
      <div className="mt-4 flex flex-wrap gap-2">{(bn?group.skills_bn:group.skills_en).map(skill=><span key={skill} className="font-bn rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 text-xs text-white/70">{skill}</span>)}</div>
     </div>)}
    </div>
   </div>

   <div className="mt-16 flex flex-wrap gap-2" role="tablist" aria-label={bn?'সার্টিফিকেটের বিভাগ':'Certificate categories'}>
    {certificateCategories.map(category=>{
     const count=category.id==='all'?all.length:all.filter(c=>c.category===category.id).length
     const active=filter===category.id
     return <button key={category.id} role="tab" aria-selected={active} onClick={()=>setFilter(category.id)} className={`font-bn rounded-full border px-4 py-2 text-sm transition ${active?'border-champagne bg-champagne font-semibold text-forest':'border-white/15 bg-white/[.03] text-white/65 hover:border-champagne/50 hover:text-champagne'}`}>{bn?category.bn:category.en} <span className="opacity-70">({count})</span></button>
    })}
   </div>

   <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
    {visible.map((c,i)=><motion.article key={c.id} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.5,delay:Math.min(i%6,5)*.05}} className="glass group overflow-hidden rounded-[1.5rem]">
     <button onClick={()=>setSelected(c)} className="relative block w-full overflow-hidden bg-white text-left" aria-label={(bn?'বড় করে দেখুন: ':'View larger: ')+(bn?c.title_bn:c.title_en)}>
      <img src={c.image} alt={bn?c.title_bn:c.title_en} loading="lazy" className="aspect-[4/3] w-full object-cover object-top transition duration-500 group-hover:scale-[1.025]"/>
      <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-xs text-white"><Expand size={13}/>{bn?'বড় ছবি':'View'}</span>
     </button>
     <div className="p-5 md:p-6">
      <p className="font-bn text-[11px] font-semibold tracking-[.14em] text-champagne">{bn?certificateCategories.find(x=>x.id===c.category)?.bn:certificateCategories.find(x=>x.id===c.category)?.en}</p>
      <h3 className="font-bn mt-3 text-lg font-semibold leading-7">{bn?c.title_bn:c.title_en}</h3>
      <p className="font-bn mt-2 text-sm text-champagne">{bn?c.issuer_bn:c.issuer_en}</p>
      <p className="font-bn mt-2 flex items-center gap-2 text-xs text-white/45"><CalendarDays size={14}/>{bn?c.date_bn:c.date_en}</p>
      <p className="font-bn mt-3 text-sm leading-7 text-white/55">{bn?c.description_bn:c.description_en}</p>
     </div>
    </motion.article>)}
   </div>
  </div>

  {selected&&<div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4" role="dialog" aria-modal="true" aria-label={bn?selected.title_bn:selected.title_en} onClick={()=>setSelected(null)}>
   <div className="max-h-[94vh] w-full max-w-6xl overflow-auto rounded-2xl bg-[#11131a] p-4 shadow-2xl md:p-6" onClick={e=>e.stopPropagation()}>
    <div className="mb-4 flex items-start justify-between gap-4">
     <div><h3 className="font-bn text-xl font-semibold">{bn?selected.title_bn:selected.title_en}</h3><p className="font-bn mt-1 text-sm text-champagne">{bn?selected.issuer_bn:selected.issuer_en} · {bn?selected.date_bn:selected.date_en}</p></div>
     <button onClick={()=>setSelected(null)} className="glass shrink-0 rounded-full p-2" aria-label={bn?'বন্ধ করুন':'Close'}><X size={20}/></button>
    </div>
    <img src={selected.image} alt={bn?selected.title_bn:selected.title_en} className="mx-auto max-h-[76vh] w-auto max-w-full rounded-xl bg-white object-contain"/>
    <p className="font-bn mx-auto mt-4 max-w-3xl text-center text-sm leading-7 text-white/60">{bn?selected.description_bn:selected.description_en}</p>
   </div>
  </div>}
 </section>
}
