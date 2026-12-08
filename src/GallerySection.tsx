import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, Expand, X } from 'lucide-react'
import { galleryCategories, galleryPhotos } from './gallery'
import type { GalleryCategory, GalleryPhoto } from './gallery'

type Row=Record<string,any>
type Filter='all'|GalleryCategory

export default function GallerySection({bn,dynamicRows=[]}:{bn:boolean;dynamicRows?:Row[]}){
 const [filter,setFilter]=useState<Filter>('all')
 const [selected,setSelected]=useState<GalleryPhoto|null>(null)
 const dynamicPhotos=useMemo<GalleryPhoto[]>(()=>dynamicRows.filter(r=>r.image_url).map(r=>({
  id:'admin-'+r.id,
  category:'leadership' as GalleryCategory,
  image:r.image_url,
  title_bn:r.title_bn||r.title_en||'কাজের মুহূর্ত',
  title_en:r.title_en||r.title_bn||'A moment from my work',
  description_bn:r.alt_bn||'',
  description_en:r.alt_en||r.alt_bn||'',
 })),[dynamicRows])
 const all=[...galleryPhotos,...dynamicPhotos]
 const visible=filter==='all'?all:all.filter(photo=>photo.category===filter)

 return <section id="gallery" className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24">
  <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
   <div>
    <p className="text-[10px] font-semibold tracking-[.28em] text-champagne">{bn?'ফটো গ্যালারি':'PHOTO GALLERY'}</p>
    <h2 className="font-bn mt-4 text-3xl font-semibold leading-tight md:text-5xl">{bn?'কাজের পথে কিছু মুহূর্ত':'Moments from my journey'}</h2>
    <p className="font-bn mt-5 max-w-3xl leading-8 text-white/55">{bn?'শিশু সুরক্ষা, জলবায়ু সচেতনতা, পানিতে ডুবে শিশুমৃত্যু প্রতিরোধ, দুর্যোগ সেবা, নেতৃত্ব প্রশিক্ষণ ও মানবিক সহায়তার কাজ থেকে বাছাই করা কিছু ছবি।':'Selected photographs from work in child protection, climate awareness, drowning prevention, disaster service, leadership training and humanitarian support.'}</p>
   </div>
   <div className="glass flex items-center gap-3 rounded-2xl px-5 py-4 text-sm text-white/70">
    <Camera className="shrink-0 text-champagne"/>
    <span className="font-bn">{bn?`${all.length}টি বাছাই করা ছবি · ক্লিক করলে বড় করে দেখা যাবে`:`${all.length} selected photos · select any photo to view it larger`}</span>
   </div>
  </div>

  <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label={bn?'গ্যালারির বিভাগ':'Gallery categories'}>
   {galleryCategories.map(category=>{
    const count=category.id==='all'?all.length:all.filter(photo=>photo.category===category.id).length
    if(!count)return null
    const active=filter===category.id
    return <button key={category.id} role="tab" aria-selected={active} onClick={()=>setFilter(category.id)} className={`font-bn rounded-full border px-4 py-2 text-sm transition ${active?'border-champagne bg-champagne font-semibold text-forest':'border-white/15 bg-white/[.03] text-white/65 hover:border-champagne/50 hover:text-champagne'}`}>{bn?category.bn:category.en} <span className="opacity-70">({count})</span></button>
   })}
  </div>

  <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
   {visible.map((photo,i)=><motion.article key={photo.id} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.5,delay:Math.min(i%6,5)*.05}} className="glass group overflow-hidden rounded-[1.5rem]">
    <button onClick={()=>setSelected(photo)} className="relative block w-full overflow-hidden text-left" aria-label={(bn?'বড় করে দেখুন: ':'View larger: ')+(bn?photo.title_bn:photo.title_en)}>
     <img src={photo.image} alt={bn?photo.title_bn:photo.title_en} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.035]"/>
     <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent"/>
     <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-xs text-white"><Expand size={13}/>{bn?'বড় ছবি':'View'}</span>
    </button>
    <div className="p-5 md:p-6">
     <p className="font-bn text-[11px] font-semibold tracking-[.14em] text-champagne">{bn?galleryCategories.find(x=>x.id===photo.category)?.bn:galleryCategories.find(x=>x.id===photo.category)?.en}</p>
     <h3 className="font-bn mt-3 text-lg font-semibold leading-7">{bn?photo.title_bn:photo.title_en}</h3>
     {(bn?photo.description_bn:photo.description_en)&&<p className="font-bn mt-2 text-sm leading-7 text-white/55">{bn?photo.description_bn:photo.description_en}</p>}
    </div>
   </motion.article>)}
  </div>

  {selected&&<div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4" role="dialog" aria-modal="true" aria-label={bn?selected.title_bn:selected.title_en} onClick={()=>setSelected(null)}>
   <div className="max-h-[94vh] w-full max-w-6xl overflow-auto rounded-2xl bg-[#11131a] p-4 shadow-2xl md:p-6" onClick={e=>e.stopPropagation()}>
    <div className="mb-4 flex items-start justify-between gap-4">
     <div>
      <h3 className="font-bn text-xl font-semibold">{bn?selected.title_bn:selected.title_en}</h3>
      <p className="font-bn mt-1 text-sm text-champagne">{bn?galleryCategories.find(x=>x.id===selected.category)?.bn:galleryCategories.find(x=>x.id===selected.category)?.en}</p>
     </div>
     <button onClick={()=>setSelected(null)} className="glass shrink-0 rounded-full p-2" aria-label={bn?'বন্ধ করুন':'Close'}><X size={20}/></button>
    </div>
    <img src={selected.image} alt={bn?selected.title_bn:selected.title_en} className="mx-auto max-h-[76vh] w-auto max-w-full rounded-xl object-contain"/>
    {(bn?selected.description_bn:selected.description_en)&&<p className="font-bn mx-auto mt-4 max-w-3xl text-center text-sm leading-7 text-white/60">{bn?selected.description_bn:selected.description_en}</p>}
   </div>
  </div>}
 </section>
}
