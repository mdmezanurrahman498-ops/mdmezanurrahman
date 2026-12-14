import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Download, ExternalLink, X, ZoomIn, ZoomOut } from 'lucide-react'

type Props={
 bn:boolean
 image:string
 title:string
 subtitle?:string
 description?:string
 downloadName:string
 whiteBackground?:boolean
 onClose:()=>void
}

const zoomLevels=[1,1.5,2,2.5,3]

export default function ImageLightbox({bn,image,title,subtitle,description,downloadName,whiteBackground,onClose}:Props){
 const [zoomIndex,setZoomIndex]=useState(0)
 const [downloading,setDownloading]=useState(false)
 const zoom=zoomLevels[zoomIndex]

 useEffect(()=>{
  const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')onClose()}
  document.addEventListener('keydown',onKey)
  const previousOverflow=document.body.style.overflow
  document.body.style.overflow='hidden'
  return ()=>{
   document.removeEventListener('keydown',onKey)
   document.body.style.overflow=previousOverflow
  }
 },[onClose])

 async function downloadImage(){
  if(downloading)return
  setDownloading(true)
  try{
   const response=await fetch(image)
   if(!response.ok)throw new Error('download failed')
   const blob=await response.blob()
   const extension=(blob.type.split('/')[1]||'jpg').replace('jpeg','jpg')
   const safeName=downloadName.replace(/[^a-zA-Z0-9._-]+/g,'-').replace(/^-+|-+$/g,'')||'image'
   const url=URL.createObjectURL(blob)
   const link=document.createElement('a')
   link.href=url
   link.download=safeName.includes('.')?safeName:`${safeName}.${extension}`
   document.body.appendChild(link)
   link.click()
   link.remove()
   window.setTimeout(()=>URL.revokeObjectURL(url),1000)
  }catch{
   window.open(image,'_blank','noopener,noreferrer')
  }finally{
   setDownloading(false)
  }
 }

 const buttonClass='glass inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-xs text-white/85 transition hover:text-champagne disabled:opacity-50'

 // Rendered in a portal at body level: the page sections use CSS perspective,
 // which would otherwise make this fixed overlay position against the whole
 // section instead of the viewport and push the dialog off-screen.
 return createPortal(<div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-2 text-[#f5f1e9] sm:p-4" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
  <div className="flex max-h-[96dvh] w-full max-w-6xl flex-col rounded-2xl bg-[#11131a] p-3 shadow-2xl sm:p-5" onClick={e=>e.stopPropagation()}>
   <div className="mb-3 flex shrink-0 flex-wrap items-start justify-between gap-3">
    <div className="min-w-0">
     <h3 className="font-bn text-lg font-semibold leading-7 sm:text-xl">{title}</h3>
     {subtitle&&<p className="font-bn mt-1 text-sm text-champagne">{subtitle}</p>}
    </div>
    <div className="flex flex-wrap items-center gap-2">
     <button onClick={()=>setZoomIndex(Math.max(0,zoomIndex-1))} disabled={zoomIndex===0} className={buttonClass} aria-label={bn?'ছোট করুন':'Zoom out'}><ZoomOut size={15}/></button>
     <span className="min-w-12 text-center text-xs text-white/60">{Math.round(zoom*100)}%</span>
     <button onClick={()=>setZoomIndex(Math.min(zoomLevels.length-1,zoomIndex+1))} disabled={zoomIndex===zoomLevels.length-1} className={buttonClass} aria-label={bn?'বড় করুন':'Zoom in'}><ZoomIn size={15}/></button>
     <button onClick={downloadImage} disabled={downloading} className={buttonClass}><Download size={15}/>{downloading?(bn?'নামছে…':'Downloading…'):(bn?'ডাউনলোড':'Download')}</button>
     <a href={image} target="_blank" rel="noreferrer" className={buttonClass}><ExternalLink size={15}/>{bn?'মূল ছবি':'Original'}</a>
     <button onClick={onClose} className={buttonClass} aria-label={bn?'বন্ধ করুন':'Close'}><X size={16}/></button>
    </div>
   </div>
   <div className="min-h-0 flex-1 overflow-auto rounded-xl">
    <img
     src={image}
     alt={title}
     onClick={()=>setZoomIndex(zoomIndex===0?2:0)}
     className={`mx-auto block rounded-xl object-contain ${whiteBackground?'bg-white':''} ${zoomIndex===0?'cursor-zoom-in':'cursor-zoom-out'}`}
     style={zoomIndex===0
      ?{width:'auto',maxWidth:'100%',maxHeight:'78dvh'}
      :{width:`${zoom*100}%`,maxWidth:'none',maxHeight:'none'}}
    />
   </div>
   {description&&<p className="font-bn mx-auto mt-3 max-h-24 shrink-0 overflow-auto text-center text-sm leading-7 text-white/60">{description}</p>}
  </div>
 </div>,document.body)
}
