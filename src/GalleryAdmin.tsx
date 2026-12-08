import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Eye, EyeOff, ImagePlus, Pencil, RotateCcw, Trash2, X } from 'lucide-react'
import { supabase } from './lib/supabase'
import { encodeGalleryAltEn, galleryCategories, mergeGalleryEntries } from './gallery'
import type { GalleryAdminEntry, GalleryCategory } from './gallery'

type Draft={
 title_bn:string
 title_en:string
 description_bn:string
 description_en:string
 category:GalleryCategory
 image_url:string
 sort_order:string
 publish_now:string
}

const emptyDraft:Draft={title_bn:'',title_en:'',description_bn:'',description_en:'',category:'child-protection',image_url:'',sort_order:'',publish_now:'yes'}

export default function GalleryAdmin(){
 const [entries,setEntries]=useState<GalleryAdminEntry[]>([])
 const [draft,setDraft]=useState<Draft>(emptyDraft)
 const [editing,setEditing]=useState<GalleryAdminEntry|null>(null)
 const [file,setFile]=useState<File|null>(null)
 const [busy,setBusy]=useState(false)
 const [notice,setNotice]=useState('')

 async function load(){
  const {data,error}=await supabase.from('gallery_items').select('*').order('sort_order',{ascending:true}).limit(200)
  if(error){setNotice(error.message);setEntries(mergeGalleryEntries([]));return}
  setEntries(mergeGalleryEntries(data||[]))
 }
 useEffect(()=>{void load()},[])

 const set=(key:keyof Draft,value:string)=>setDraft(old=>({...old,[key]:value}))

 function startAdd(){
  setEditing(null);setDraft(emptyDraft);setFile(null);setNotice('')
  window.scrollTo({top:0,behavior:'smooth'})
 }

 function startEdit(entry:GalleryAdminEntry){
  setEditing(entry)
  setDraft({
   title_bn:entry.title_bn,
   title_en:entry.title_en,
   description_bn:entry.description_bn,
   description_en:entry.description_en,
   category:entry.category,
   image_url:entry.image,
   sort_order:String(entry.sortOrder),
   publish_now:entry.published&&!entry.hidden?'yes':'no',
  })
  setFile(null);setNotice('')
  window.scrollTo({top:0,behavior:'smooth'})
 }

 async function uploadFile(selected:File){
  if(!selected.type.startsWith('image/'))throw new Error('শুধু ছবির ফাইল দেওয়া যাবে।')
  if(selected.size>10*1024*1024)throw new Error('ছবির আকার ১০ MB-এর মধ্যে হতে হবে।')
  const safe=selected.name.replace(/[^a-zA-Z0-9._-]/g,'-')
  const path='gallery/'+Date.now()+'-'+Math.random().toString(36).slice(2,8)+'-'+safe
  const {error}=await supabase.storage.from('portfolio-public').upload(path,selected,{upsert:false,contentType:selected.type})
  if(error)throw error
  return supabase.storage.from('portfolio-public').getPublicUrl(path).data.publicUrl
 }

 async function save(e:FormEvent){
  e.preventDefault();setBusy(true);setNotice('')
  try{
   const imageUrl=file?await uploadFile(file):draft.image_url.trim()
   if(!imageUrl)throw new Error('ছবি আপলোড করুন অথবা ছবির URL দিন।')
   if(!draft.title_bn.trim()&&!draft.title_en.trim())throw new Error('ছবির শিরোনাম দিন।')
   const galleryId=editing?.source==='static'?editing.id:''
   const payload={
    title_bn:draft.title_bn.trim()||draft.title_en.trim(),
    title_en:draft.title_en.trim()||draft.title_bn.trim(),
    image_url:imageUrl,
    alt_bn:draft.description_bn.trim(),
    alt_en:encodeGalleryAltEn(galleryId,draft.category,draft.description_en.trim()),
    is_published:draft.publish_now==='yes',
    sort_order:draft.sort_order?Number(draft.sort_order):(editing?.sortOrder||(entries.length+1)*10),
   }
   const result=editing?.rowId
    ?await supabase.from('gallery_items').update(payload).eq('id',editing.rowId)
    :await supabase.from('gallery_items').insert(payload)
   if(result.error)throw result.error
   setNotice(editing?'ছবির তথ্য সংশোধন করে সংরক্ষণ করা হয়েছে।':'নতুন ছবি গ্যালারিতে যোগ করা হয়েছে।')
   setEditing(null);setDraft(emptyDraft);setFile(null)
   await load()
  }catch(error:any){
   setNotice(error?.message||'সংরক্ষণ করা যায়নি।')
  }
  setBusy(false)
 }

 async function writeEntry(entry:GalleryAdminEntry,changes:{hidden?:boolean;published?:boolean}){
  const hidden=changes.hidden??entry.hidden
  const payload={
   title_bn:entry.title_bn,
   title_en:entry.title_en,
   image_url:entry.image,
   alt_bn:(hidden?'[hidden] ':'')+entry.description_bn,
   alt_en:encodeGalleryAltEn(entry.source==='static'?entry.id:'',entry.category,entry.description_en),
   is_published:changes.published??entry.published,
   sort_order:entry.sortOrder,
  }
  return entry.rowId
   ?supabase.from('gallery_items').update(payload).eq('id',entry.rowId)
   :supabase.from('gallery_items').insert(payload)
 }

 async function togglePublish(entry:GalleryAdminEntry){
  setBusy(true);setNotice('')
  const {error}=await writeEntry(entry,{published:!entry.published,hidden:false})
  setNotice(error?error.message:(!entry.published?'ছবিটি ওয়েবসাইটে প্রকাশ করা হয়েছে।':'ছবিটি আড়াল করা হয়েছে।'))
  await load();setBusy(false)
 }

 async function remove(entry:GalleryAdminEntry){
  const message=entry.source==='static'
   ?'এই ছবিটি ওয়েবসাইটের গ্যালারি থেকে সরিয়ে ফেলবেন? পরে চাইলে এখান থেকে ফিরিয়ে আনা যাবে।'
   :'এই ছবিটি স্থায়ীভাবে মুছে ফেলবেন?'
  if(!confirm(message))return
  setBusy(true);setNotice('')
  try{
   if(entry.source==='static'){
    const {error}=await writeEntry(entry,{hidden:true,published:true})
    if(error)throw error
    setNotice('ছবিটি ওয়েবসাইটের গ্যালারি থেকে সরিয়ে ফেলা হয়েছে।')
   }else if(entry.rowId){
    const {error}=await supabase.from('gallery_items').delete().eq('id',entry.rowId)
    if(error)throw error
    const marker='/portfolio-public/'
    const index=entry.image.indexOf(marker)
    if(index>=0){
     const storagePath=decodeURIComponent(entry.image.slice(index+marker.length).split('?')[0])
     await supabase.storage.from('portfolio-public').remove([storagePath])
    }
    setNotice('ছবিটি মুছে ফেলা হয়েছে।')
   }
   if(editing?.id===entry.id){setEditing(null);setDraft(emptyDraft);setFile(null)}
   await load()
  }catch(error:any){
   setNotice(error?.message||'ছবিটি মোছা যায়নি।')
  }
  setBusy(false)
 }

 async function restore(entry:GalleryAdminEntry){
  setBusy(true);setNotice('')
  const {error}=await writeEntry(entry,{hidden:false,published:true})
  setNotice(error?error.message:'ছবিটি আবার গ্যালারিতে ফিরিয়ে আনা হয়েছে।')
  await load();setBusy(false)
 }

 const field=(key:keyof Draft,label:string,placeholder='')=><label className="font-bn block text-sm text-white/65">{label}<input className="admin-input mt-2" placeholder={placeholder} value={draft[key]} onChange={e=>set(key,e.target.value)}/></label>
 const area=(key:keyof Draft,label:string)=><label className="font-bn block text-sm text-white/65">{label}<textarea className="admin-input mt-2 min-h-24" value={draft[key]} onChange={e=>set(key,e.target.value)}/></label>

 return <div className="space-y-7">
  <div className="rounded-xl border border-champagne/20 bg-champagne/[.06] p-4">
   <h3 className="font-bn text-lg font-semibold">গ্যালারির ছবি ব্যবস্থাপনা</h3>
   <p className="font-bn mt-2 text-sm leading-7 text-white/60">এখান থেকে নতুন ছবি যোগ করা, ছবির শিরোনাম-বিবরণ-বিভাগ সংশোধন করা, ছবি আড়াল করা এবং ওয়েবসাইট থেকে সরিয়ে ফেলা যাবে। সরিয়ে ফেলা ছবি পরে আবার ফিরিয়েও আনা যাবে।</p>
  </div>

  {notice&&<p className="font-bn rounded-xl border border-champagne/20 bg-champagne/10 p-3 text-sm text-champagne">{notice}</p>}

  <form onSubmit={save} className="grid gap-4 rounded-xl border border-white/10 p-4 md:grid-cols-2">
   <div className="flex items-center justify-between gap-3 md:col-span-2">
    <h3 className="font-bn flex items-center gap-2 text-lg"><ImagePlus size={19} className="text-champagne"/>{editing?'ছবি সংশোধন করুন':'নতুন ছবি যোগ করুন'}</h3>
    {editing&&<button type="button" onClick={startAdd} className="admin-ghost flex items-center gap-1 text-xs"><X size={14}/> বাতিল</button>}
   </div>
   {editing&&<img src={editing.image} alt={editing.title_bn} className="aspect-[4/3] w-full rounded-xl object-cover md:col-span-2"/>}
   {field('title_bn','শিরোনাম (বাংলা)','যেমন: শিশু সুরক্ষা সেশন')}
   {field('title_en','Title (English)','e.g. Child protection session')}
   {area('description_bn','বিবরণ (বাংলা)')}
   {area('description_en','Description (English)')}
   <label className="font-bn block text-sm text-white/65">বিভাগ
    <select className="admin-input mt-2" value={draft.category} onChange={e=>set('category',e.target.value)}>
     {galleryCategories.filter(c=>c.id!=='all').map(c=><option key={c.id} value={c.id}>{c.bn}</option>)}
    </select>
   </label>
   <label className="font-bn block text-sm text-white/65">ওয়েবসাইটে দেখাবেন?
    <select className="admin-input mt-2" value={draft.publish_now} onChange={e=>set('publish_now',e.target.value)}>
     <option value="yes">হ্যাঁ, এখনই প্রকাশ করুন</option>
     <option value="no">না, খসড়া রাখুন</option>
    </select>
   </label>
   {field('sort_order','ক্রম (ছোট সংখ্যা আগে দেখাবে)','যেমন: 10')}
   {field('image_url','ছবির URL (আপলোড না করলে)','https://...')}
   <label className="font-bn block text-sm text-white/65 md:col-span-2">{editing?'ছবি বদলাতে নতুন ছবি আপলোড করুন (ঐচ্ছিক)':'ছবি আপলোড করুন'}
    <input className="admin-input mt-2" type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0]||null)}/>
    <span className="mt-1 block text-xs text-white/35">সর্বোচ্চ ১০ MB। আপলোড করা ছবি URL-এর চেয়ে অগ্রাধিকার পাবে।</span>
   </label>
   <button disabled={busy} className="admin-primary md:col-span-2">{busy?'সংরক্ষণ হচ্ছে…':editing?'সংশোধন সংরক্ষণ করুন':'ছবি যোগ করুন'}</button>
  </form>

  <div>
   <h3 className="font-bn mb-3 text-lg">সব ছবি ({entries.length})</h3>
   <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
    {entries.map(entry=>{
     const status=entry.hidden?'সরিয়ে ফেলা হয়েছে':entry.published?'প্রকাশিত':'খসড়া / আড়াল করা'
     return <article key={entry.id} className={`overflow-hidden rounded-xl border ${entry.hidden?'border-red-300/25 opacity-70':'border-white/10'}`}>
      <img src={entry.image} alt={entry.title_bn} loading="lazy" className="aspect-[4/3] w-full object-cover"/>
      <div className="space-y-3 p-4">
       <div>
        <p className="font-bn text-[11px] font-semibold tracking-[.12em] text-champagne">{galleryCategories.find(c=>c.id===entry.category)?.bn} · {status}</p>
        <h4 className="font-bn mt-2 font-semibold leading-6">{entry.title_bn}</h4>
        {entry.description_bn&&<p className="font-bn mt-1 line-clamp-2 text-xs leading-6 text-white/45">{entry.description_bn}</p>}
       </div>
       <div className="flex flex-wrap gap-2">
        <button disabled={busy} onClick={()=>startEdit(entry)} className="admin-ghost flex items-center gap-1 text-xs"><Pencil size={13}/> সংশোধন</button>
        {entry.hidden
         ?<button disabled={busy} onClick={()=>restore(entry)} className="admin-ghost flex items-center gap-1 text-xs"><RotateCcw size={13}/> ফিরিয়ে আনুন</button>
         :entry.source==='dynamic'&&<button disabled={busy} onClick={()=>togglePublish(entry)} className="admin-ghost flex items-center gap-1 text-xs">{entry.published?<EyeOff size={13}/>:<Eye size={13}/>} {entry.published?'আড়াল করুন':'প্রকাশ করুন'}</button>}
        {!entry.hidden&&<button disabled={busy} onClick={()=>remove(entry)} className="admin-ghost flex items-center gap-1 text-xs text-red-300"><Trash2 size={13}/> মুছুন</button>}
       </div>
      </div>
     </article>
    })}
   </div>
  </div>
 </div>
}
