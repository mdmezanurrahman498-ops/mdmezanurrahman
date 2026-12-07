import {useEffect,useState} from 'react'
import {supabase} from './lib/supabase'
export default function BlogArticle({slug}:{slug:string}){
 const [post,setPost]=useState<Record<string,any>|null>(null),[loading,setLoading]=useState(true)
 useEffect(()=>{let live=true;supabase.from('blog_posts').select('*').eq('slug',slug).eq('status','published').maybeSingle().then(({data})=>{if(live){setPost(data);setLoading(false)}});return()=>{live=false}},[slug])
 const bn=(localStorage.getItem('portfolio-language')||'bn')==='bn'
 return <main className="min-h-screen bg-forest px-5 py-12 text-ivory"><article className="mx-auto max-w-3xl">{loading?<p className="text-white/60">{bn?'লেখাটি লোড হচ্ছে…':'Loading article…'}</p>:!post?<p className="text-white/60">{bn?'লেখাটি পাওয়া যায়নি।':'Article not found.'}</p>:<><a href="/#journal" className="text-sm text-champagne">← {bn?'সব লেখা':'All articles'}</a><p className="mt-10 text-xs tracking-[.25em] text-champagne">JOURNAL</p><h1 className="font-bn mt-4 text-4xl font-semibold leading-tight md:text-6xl">{bn?(post.title_bn||post.title_en):(post.title_en||post.title_bn)}</h1><p className="mt-5 text-sm text-white/40">{post.published_at?new Date(post.published_at).toLocaleDateString(bn?'bn-BD':'en-US'):''}</p><div className="font-bn mt-10 whitespace-pre-wrap text-base leading-9 text-white/75">{bn?(post.body_bn||post.body_en):(post.body_en||post.body_bn)}</div></>}</article></main>
}
