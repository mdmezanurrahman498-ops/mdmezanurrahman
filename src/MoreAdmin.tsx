import { useEffect,useState } from 'react'
import type { FormEvent } from 'react'
import { supabase } from './lib/supabase'
type Row=Record<string,any>
const kinds=[['education','শিক্ষা'],['experiences','অভিজ্ঞতা'],['skills','দক্ষতা'],['achievements','অর্জন'],['gallery_items','গ্যালারি ছবি'],['testimonials','প্রশংসাপত্র'],['media_items','ভিডিও / অডিও'],['resumes','সিভি'],['volunteer_works','স্বেচ্ছাসেবামূলক কাজ ও সামাজিক অবদান']]
export default function MoreAdmin(){
 const [kind,setKind]=useState('education'),[rows,setRows]=useState<Row[]>([]),[v,setV]=useState<Record<string,string>>({}),[file,setFile]=useState<File|null>(null),[busy,setBusy]=useState(false),[notice,setNotice]=useState('')
 async function load(){const {data,error}=await supabase.from(kind).select('*').order('created_at',{ascending:false}).limit(60);setRows(error?[]:data||[])}
 useEffect(()=>{load()},[kind])
 const set=(k:string,val:string)=>setV(old=>({...old,[k]:val}))
 async function save(e:FormEvent){e.preventDefault();setBusy(true);setNotice('');let url=''
  if(file){const safe=file.name.replace(/[^a-zA-Z0-9._-]/g,'-');const path='portfolio/'+kind+'/'+Date.now()+'-'+safe;const up=await supabase.storage.from('portfolio-public').upload(path,file,{upsert:false,contentType:file.type});if(up.error){setNotice(up.error.message);setBusy(false);return}url=supabase.storage.from('portfolio-public').getPublicUrl(path).data.publicUrl}
  let p:Row={is_published:false,sort_order:0}
  if(kind==='education')p={...p,qualification_bn:v.title_bn,institution_bn:v.subtitle_bn,qualification_en:v.title_en,institution_en:v.subtitle_en,subject_bn:v.extra_bn,subject_en:v.extra_en,start_date:v.start_date||null,end_date:v.end_date||null,result_text:v.result_text,description_bn:v.description_bn,description_en:v.description_en}
  if(kind==='experiences')p={...p,position_bn:v.title_bn,organization_bn:v.subtitle_bn,position_en:v.title_en,organization_en:v.subtitle_en,start_date:v.start_date||null,end_date:v.end_date||null,is_current:v.is_current==='yes',description_bn:v.description_bn,description_en:v.description_en}
  if(kind==='skills')p={...p,name_bn:v.title_bn,name_en:v.title_en,category:v.extra_en,proficiency:v.proficiency?Number(v.proficiency):null}
  if(kind==='achievements')p={...p,title_bn:v.title_bn,title_en:v.title_en,issuer_bn:v.subtitle_bn,issuer_en:v.subtitle_en,achievement_date:v.start_date||null,description_bn:v.description_bn,description_en:v.description_en,proof_url:v.url||null}
  if(kind==='gallery_items')p={...p,title_bn:v.title_bn,title_en:v.title_en,image_url:url||v.url,alt_bn:v.description_bn,alt_en:v.description_en}
  if(kind==='testimonials')p={...p,person_name:v.person_name,person_role_bn:v.subtitle_bn,person_role_en:v.subtitle_en,message_bn:v.description_bn,message_en:v.description_en,photo_url:v.url||null}
  if(kind==='media_items')p={...p,title_bn:v.title_bn,title_en:v.title_en,media_type:v.media_type||'video',description_bn:v.description_bn,description_en:v.description_en,media_url:url||v.url,external_url:v.external_url,thumbnail_url:v.thumbnail_url,platform:v.platform}
  if(kind==='resumes')p={language:v.language||'bn',label:v.label||'CV',file_url:url||v.url,version_label:v.version_label,is_published:false}
  if(kind==='volunteer_works')p={title_bn:v.title_bn,title_en:v.title_en||v.title_bn,organization_bn:v.organization_bn,organization_en:v.organization_en,role_bn:v.role_bn,role_en:v.role_en,location_bn:v.location_bn,location_en:v.location_en,start_date:v.start_date||null,end_date:v.end_date||null,is_current:v.is_current==='yes',description_bn:v.description_bn,description_en:v.description_en,impact_bn:v.impact_bn,impact_en:v.impact_en,image_url:url||v.url||null,is_published:false,sort_order:0}
  const {error}=await supabase.from(kind).insert(p);setNotice(error?error.message:'তথ্য সংরক্ষিত হয়েছে।');if(!error){setV({});setFile(null);await load()}setBusy(false)
 }
 async function toggle(r:Row){const {error}=await supabase.from(kind).update({is_published:!r.is_published}).eq('id',r.id);setNotice(error?error.message:'প্রকাশনার অবস্থা পরিবর্তন হয়েছে।');load()}
 async function remove(r:Row){if(!confirm('এই তথ্য মুছে ফেলবেন?'))return;const {error}=await supabase.from(kind).delete().eq('id',r.id);setNotice(error?error.message:'তথ্য মুছে ফেলা হয়েছে।');load()}
 const field=(key:string,label:string,placeholder='',type='text')=><label className="block text-xs text-white/65">{label}<input className="admin-input mt-2" type={type} placeholder={placeholder} value={v[key]||''} onChange={e=>set(key,e.target.value)}/></label>
 const area=(key:string,label:string)=><label className="block text-xs text-white/65">{label}<textarea className="admin-input mt-2 min-h-24" value={v[key]||''} onChange={e=>set(key,e.target.value)}/></label>
 const needsFile=['gallery_items','media_items','resumes','volunteer_works'].includes(kind)
 return <div><div className="mb-5 flex flex-wrap items-center gap-3"><label className="text-sm text-white/60">কনটেন্টের ধরন</label><select className="admin-input max-w-xs" value={kind} onChange={e=>{setKind(e.target.value);setV({});setFile(null)}}>{kinds.map(([k,l])=><option value={k} key={k}>{l}</option>)}</select></div>
 <form onSubmit={save} className="mb-8 grid gap-3 rounded-xl border border-white/10 p-4 md:grid-cols-2">
 <h3 className="font-bn md:col-span-2 text-lg">নতুন তথ্য যোগ করুন</h3>
 {kind==='testimonials'?field('person_name','ব্যক্তির নাম'):kind==='resumes'?field('label','সিভির নাম'):field('title_bn','শিরোনাম / নাম (বাংলা)')}
 {kind==='resumes'?<label className="text-xs text-white/65">ভাষা<select className="admin-input mt-2" value={v.language||'bn'} onChange={e=>set('language',e.target.value)}><option value="bn">বাংলা</option><option value="en">English</option></select></label>:field('title_en',kind==='volunteer_works'?'Work title (English)':'Title / Name (English)')}
 {['education','experiences','achievements','testimonials'].includes(kind)&&<>{field('subtitle_bn',kind==='education'?'প্রতিষ্ঠান (বাংলা)':'প্রতিষ্ঠান / পদবি (বাংলা)')}{field('subtitle_en','Institution / Role (English)')}</>}
 {kind==='education'&&<>{field('extra_bn','বিষয় (বাংলা)')}{field('extra_en','Subject (English)')}{field('result_text','ফলাফল')}{field('start_date','শুরুর তারিখ','YYYY-MM-DD','date')}{field('end_date','শেষের তারিখ','YYYY-MM-DD','date')}</>}
 {kind==='experiences'&&<>{field('start_date','শুরুর তারিখ','YYYY-MM-DD','date')}{field('end_date','শেষের তারিখ','YYYY-MM-DD','date')}<label className="text-xs text-white/65">বর্তমানে কর্মরত?<select className="admin-input mt-2" value={v.is_current||'no'} onChange={e=>set('is_current',e.target.value)}><option value="no">না</option><option value="yes">হ্যাঁ</option></select></label></>}
 {kind==='achievements'&&field('start_date','অর্জনের তারিখ','YYYY-MM-DD','date')}
 {kind==='skills'&&<>{field('extra_en','দক্ষতার বিভাগ')}{field('proficiency','দক্ষতার মাত্রা (০–১০০)')}</>}
 {kind==='media_items'&&<>{field('platform','প্ল্যাটফর্ম (YouTube / Facebook)')}<label className="text-xs text-white/65">মিডিয়ার ধরন<select className="admin-input mt-2" value={v.media_type||'video'} onChange={e=>set('media_type',e.target.value)}><option value="video">ভিডিও</option><option value="audio">অডিও</option><option value="article">লেখা</option></select></label>{field('external_url','বাহ্যিক লিংক')}{field('thumbnail_url','থাম্বনেইল URL')}</>}
 {kind==='resumes'&&field('version_label','সংস্করণ')}
 {kind==='volunteer_works'&&<>{field('organization_bn','সংগঠন / উদ্যোগের নাম (বাংলা)')}{field('organization_en','Organization / Initiative (English)')}{field('role_bn','আপনার ভূমিকা / দায়িত্ব (বাংলা)')}{field('role_en','Your role / responsibility (English)')}{field('location_bn','কাজের স্থান (বাংলা)')}{field('location_en','Location (English)')}{field('start_date','শুরুর তারিখ','YYYY-MM-DD','date')}{field('end_date','শেষের তারিখ','YYYY-MM-DD','date')}<label className="text-xs text-white/65">এখনো যুক্ত আছেন?<select className="admin-input mt-2" value={v.is_current||'no'} onChange={e=>set('is_current',e.target.value)}><option value="no">না</option><option value="yes">হ্যাঁ</option></select></label>{area('impact_bn','আপনার কাজের প্রভাব / ফলাফল (বাংলা)')}{area('impact_en','Impact / Outcome (English)')}</>}
 {['education','experiences','achievements','testimonials','gallery_items','media_items','volunteer_works'].includes(kind)&&<>{area('description_bn','বিবরণ / বক্তব্য (বাংলা)')}{area('description_en','Description / Message (English)')}</>}
 {['gallery_items','achievements','testimonials','media_items','resumes'].includes(kind)&&field('url','ফাইল / প্রমাণ / ছবি URL (ঐচ্ছিক)')}
 {needsFile&&<label className="text-xs text-white/65 md:col-span-2">ফাইল আপলোড<input className="admin-input mt-2" type="file" accept={kind==='resumes'?'.pdf,application/pdf':kind==='media_items'?'audio/*,video/*,image/*':'image/*'} onChange={e=>setFile(e.target.files?.[0]||null)}/><span className="mt-1 block text-white/35">সর্বোচ্চ ১০ MB</span></label>}
 <button disabled={busy} className="admin-primary md:col-span-2">{busy?'সংরক্ষণ হচ্ছে…':'সংরক্ষণ করুন'}</button></form>
 {notice&&<p className="mb-4 rounded-xl bg-champagne/10 p-3 text-sm text-champagne">{notice}</p>}
 <div className="space-y-3">{rows.map(r=><div key={r.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 p-4"><div><p className="font-bn text-sm">{r.title_bn||r.title_en||r.qualification_bn||r.position_bn||r.person_name||r.label||r.name_bn||r.name_en}</p><p className="mt-1 text-xs text-white/40">{r.institution_bn||r.organization_bn||r.message_bn||r.image_url||r.file_url||r.media_url||r.status||''}</p></div><div className="flex gap-2"><button onClick={()=>toggle(r)} className="admin-ghost text-xs">{r.is_published?'আড়াল করুন':'প্রকাশ করুন'}</button><button onClick={()=>remove(r)} className="admin-ghost text-xs text-red-300">মুছুন</button></div></div>)}{!rows.length&&<p className="py-6 text-center text-sm text-white/40">এখনো কোনো তথ্য নেই।</p>}</div>
 </div>
}
