export type GalleryCategory='child-protection'|'climate'|'drowning-prevention'|'disaster-service'|'leadership'|'humanitarian'|'recognition'

export type GalleryPhoto={
 id:string
 category:GalleryCategory
 image:string
 title_bn:string
 title_en:string
 description_bn:string
 description_en:string
}

export const galleryCategories:{id:'all'|GalleryCategory;bn:string;en:string}[]=[
 {id:'all',bn:'সব ছবি',en:'All photos'},
 {id:'child-protection',bn:'শিশু সুরক্ষা',en:'Child protection'},
 {id:'climate',bn:'জলবায়ু ও পরিবেশ',en:'Climate & environment'},
 {id:'drowning-prevention',bn:'শিশু ডুবি প্রতিরোধ',en:'Drowning prevention'},
 {id:'disaster-service',bn:'দুর্যোগ ও সেবা',en:'Disaster & service'},
 {id:'leadership',bn:'নেতৃত্ব ও বক্তব্য',en:'Leadership & speaking'},
 {id:'humanitarian',bn:'মানবিক সহায়তা',en:'Humanitarian support'},
 {id:'recognition',bn:'অর্জন ও স্বীকৃতি',en:'Recognition'},
]

export const galleryPhotos:GalleryPhoto[]=[
 {
  id:'fire-rescue-volunteer',category:'disaster-service',image:'/gallery/fire-rescue-volunteer.jpg',
  title_bn:'ফায়ার অ্যান্ড রেসকিউ ভলান্টিয়ার হিসেবে',title_en:'As a fire and rescue volunteer',
  description_bn:'অগ্নিনির্বাপণ ও উদ্ধারকাজের স্বেচ্ছাসেবী হিসেবে সহকর্মী ভলান্টিয়ারের সঙ্গে একটি মুহূর্ত। দুর্যোগে মানুষের পাশে দাঁড়ানোর প্রস্তুতিই এই সেবার মূল কথা।',
  description_en:'A moment with a fellow volunteer in fire and rescue service. Being ready to stand beside people in times of disaster is at the heart of this work.',
 },
 {
  id:'imam-training-certificate-2025',category:'recognition',image:'/gallery/imam-training-certificate-2025.jpg',
  title_bn:'ইমাম প্রশিক্ষণ একাডেমির সনদ ও সম্মাননা গ্রহণ',title_en:'Receiving certificate and crest at Imam Training Academy',
  description_bn:'ইসলামিক ফাউন্ডেশনের ইমাম প্রশিক্ষণ একাডেমি, চট্টগ্রাম কেন্দ্রে ১১৯৯তম দলের প্রশিক্ষণ শেষে সমাপনী ও সনদ বিতরণী অনুষ্ঠানে সনদ ও সম্মাননা স্মারক গ্রহণের মুহূর্ত, ১ ডিসেম্বর ২০২৫।',
  description_en:'Receiving the certificate and crest at the closing ceremony of the 1199th batch at the Imam Training Academy, Chattogram centre of Islamic Foundation, on 1 December 2025.',
 },
 {
  id:'computer-training-certificate',category:'recognition',image:'/gallery/computer-training-certificate.jpg',
  title_bn:'কম্পিউটার প্রশিক্ষণ কোর্সের সনদ গ্রহণ',title_en:'Receiving the computer training course certificate',
  description_bn:'ইমাম প্রশিক্ষণ একাডেমি, চট্টগ্রামে হাফেজ, ইমাম, মাদ্রাসা ছাত্র ও বেকার যুবকদের জন্য আয়োজিত দুই মাসব্যাপী কম্পিউটার প্রশিক্ষণ কোর্সের সমাপনী ও সনদ বিতরণী অনুষ্ঠানে সনদ গ্রহণের মুহূর্ত।',
  description_en:'Receiving the certificate at the closing ceremony of the two-month computer training course for hafez, imams, madrasa students and unemployed youth at the Imam Training Academy, Chattogram.',
 },

 {
  id:'climate-strike-2023',category:'climate',image:'/gallery/climate-strike-2023.jpg',
  title_bn:'জলবায়ু আন্দোলনে অংশগ্রহণ',title_en:'Taking part in a climate strike',
  description_bn:'পরিবেশ ও জলবায়ু রক্ষার দাবিতে তরুণদের সচেতনতামূলক কর্মসূচিতে অংশগ্রহণের একটি মুহূর্ত।',
  description_en:'A moment from a youth awareness action calling for climate and environmental protection.',
 },
 {
  id:'barishal-childrens-climate-summit-2023',category:'climate',image:'/gallery/barishal-childrens-climate-summit-2023.jpg',
  title_bn:'বরিশাল শিশু জলবায়ু সম্মেলন ২০২৩',title_en:'Barishal Children’s Climate Summit 2023',
  description_bn:'বরিশাল শিল্পকলা একাডেমিতে অনুষ্ঠিত শিশু জলবায়ু সম্মেলনে মঞ্চে বক্তব্য দেওয়ার মুহূর্ত।',
  description_en:'Speaking on stage at the Children’s Climate Summit held at Barishal Shilpakala Academy.',
 },
 {
  id:'good-touch-bad-touch-session',category:'child-protection',image:'/gallery/good-touch-bad-touch-session.jpg',
  title_bn:'ভালো স্পর্শ ও খারাপ স্পর্শ সচেতনতা',title_en:'Good touch and bad touch awareness',
  description_bn:'শিশু শিক্ষার্থীদের নিরাপদ ও অনিরাপদ স্পর্শ সম্পর্কে সহজ ভাষায় সচেতন করার একটি সেশন।',
  description_en:'A session helping schoolchildren understand safe and unsafe touch in simple, age-appropriate language.',
 },
 {
  id:'school-child-protection-session',category:'child-protection',image:'/gallery/school-child-protection-session.jpg',
  title_bn:'বিদ্যালয়ে শিশু সুরক্ষা সেশন',title_en:'Child protection session at school',
  description_bn:'লাল সবুজ সোসাইটির উদ্যোগে বিদ্যালয়ের শিশুদের সঙ্গে সুরক্ষা ও সচেতনতা বিষয়ক আলোচনা।',
  description_en:'Discussing safety and awareness with schoolchildren through a Lal Sabuj Society initiative.',
 },
 {
  id:'puppet-based-child-awareness',category:'child-protection',image:'/gallery/puppet-based-child-awareness.jpg',
  title_bn:'পাপেটের মাধ্যমে শিশুদের শেখানো',title_en:'Teaching children through puppetry',
  description_bn:'কঠিন বিষয় শিশুদের কাছে সহজ ও আনন্দময় করে তুলতে পাপেট ব্যবহার করে সচেতনতামূলক উপস্থাপনা।',
  description_en:'Using a puppet to make an important safety topic easier and more engaging for children.',
 },
 {
  id:'drowning-prevention-courtyard-session',category:'drowning-prevention',image:'/gallery/drowning-prevention-courtyard-session.jpg',
  title_bn:'পানিতে ডুবে শিশুমৃত্যু রোধে উঠান বৈঠক',title_en:'Courtyard meeting on child drowning prevention',
  description_bn:'শিশু ও অভিভাবকদের নিয়ে পানিতে ডুবে শিশুমৃত্যু প্রতিরোধে সচেতনতামূলক উঠান বৈঠক।',
  description_en:'A courtyard awareness meeting with children and caregivers on preventing child drowning.',
 },
 {
  id:'drowning-prevention-first-aid-demo',category:'drowning-prevention',image:'/gallery/drowning-prevention-first-aid-demo.jpg',
  title_bn:'প্রাথমিক চিকিৎসার ব্যবহারিক প্রদর্শনী',title_en:'Practical first-aid demonstration',
  description_bn:'দুর্ঘটনার পর দ্রুত সাড়া দেওয়ার গুরুত্ব বোঝাতে অংশগ্রহণকারীদের সামনে ব্যবহারিক প্রদর্শনী।',
  description_en:'A practical demonstration showing why a quick response matters after an emergency.',
 },
 {
  id:'cyclone-mocha-awareness-fire-service',category:'disaster-service',image:'/gallery/cyclone-mocha-awareness-fire-service.jpg',
  title_bn:'ঘূর্ণিঝড় মোখা সচেতনতা কর্মসূচি',title_en:'Cyclone Mocha awareness programme',
  description_bn:'ফায়ার সার্ভিস ও সিভিল ডিফেন্স, বরিশালের সঙ্গে ঘূর্ণিঝড় মোখা বিষয়ক সচেতনতা কর্মসূচিতে অংশগ্রহণ।',
  description_en:'Taking part in a Cyclone Mocha awareness programme with Fire Service and Civil Defence, Barishal.',
 },
 {
  id:'fire-service-volunteer',category:'disaster-service',image:'/gallery/fire-service-volunteer.jpg',
  title_bn:'ফায়ার সার্ভিস স্বেচ্ছাসেবক হিসেবে',title_en:'As a Fire Service volunteer',
  description_bn:'জরুরি সেবা ও দুর্যোগ মোকাবিলায় স্বেচ্ছাসেবক হিসেবে প্রশিক্ষণ ও কাজের অভিজ্ঞতার একটি মুহূর্ত।',
  description_en:'A moment from volunteer training and service experience in emergency response and disaster preparedness.',
 },
 {
  id:'learn-to-lead-leadership-training',category:'leadership',image:'/gallery/learn-to-lead-leadership-training.jpg',
  title_bn:'Learn to Lead নেতৃত্ব প্রশিক্ষণ',title_en:'Learn to Lead leadership training',
  description_bn:'লাল সবুজ সোসাইটির Learn to Lead নেতৃত্ব দক্ষতা প্রশিক্ষণে অংশগ্রহণের মুহূর্ত।',
  description_en:'Taking part in Lal Sabuj Society’s Learn to Lead leadership skills training.',
 },
 {
  id:'public-speaking-programme',category:'leadership',image:'/gallery/public-speaking-programme.jpg',
  title_bn:'আলোচনা অনুষ্ঠানে বক্তব্য',title_en:'Speaking at a discussion programme',
  description_bn:'সামাজিক ও সাংস্কৃতিক আলোচনা অনুষ্ঠানে বক্তব্য রাখার একটি মুহূর্ত।',
  description_en:'A moment speaking at a social and cultural discussion programme.',
 },
 {
  id:'winter-clothing-distribution',category:'humanitarian',image:'/gallery/winter-clothing-distribution.jpg',
  title_bn:'শীত সামগ্রী বিতরণ',title_en:'Winter clothing distribution',
  description_bn:'শীতার্ত মানুষের পাশে দাঁড়াতে শীত সামগ্রী বিতরণ কর্মসূচিতে অংশগ্রহণ।',
  description_en:'Helping distribute winter clothing to people facing the cold.',
 },
 {
  id:'food-support-waterlogged-area',category:'humanitarian',image:'/gallery/food-support-waterlogged-area.jpg',
  title_bn:'জলাবদ্ধ এলাকায় খাদ্য সহায়তা',title_en:'Food support in a waterlogged area',
  description_bn:'জলাবদ্ধ এলাকার মানুষের কাছে খাদ্য সহায়তা পৌঁছে দেওয়ার কাজে অংশগ্রহণের মুহূর্ত।',
  description_en:'Helping carry food support to people in a waterlogged neighbourhood.',
 },
 {
  id:'annual-milad-prize-2023',category:'recognition',image:'/gallery/annual-milad-prize-2023.jpg',
  title_bn:'বার্ষিক মিলাদ-দোয়া ও পুরস্কার বিতরণ',title_en:'Annual Milad, prayer and prize-giving',
  description_bn:'২০২৩ সালের বার্ষিক মিলাদ-দোয়া ও পুরস্কার বিতরণ অনুষ্ঠানে পুরস্কার গ্রহণের মুহূর্ত।',
  description_en:'Receiving a prize at the annual Milad, prayer and prize-giving programme in 2023.',
 },
 {
  id:'first-prize-recognition',category:'recognition',image:'/gallery/first-prize-recognition.jpg',
  title_bn:'প্রথম স্থানের পুরস্কার গ্রহণ',title_en:'Receiving a first-place prize',
  description_bn:'আলোচনা অনুষ্ঠানে প্রথম স্থান অর্জনের পুরস্কার গ্রহণের আনন্দের মুহূর্ত।',
  description_en:'Receiving the first-place prize at a discussion programme.',
 },
 {
  id:'certificate-receiving-ceremony',category:'recognition',image:'/gallery/certificate-receiving-ceremony.jpg',
  title_bn:'অনুষ্ঠানে সনদ গ্রহণ',title_en:'Receiving a certificate at a ceremony',
  description_bn:'একটি অনুষ্ঠানে সনদ গ্রহণের আনন্দের মুহূর্ত।',
  description_en:'A happy moment receiving a certificate at a ceremony.',
 },
 {
  id:'group-certificate-receiving',category:'recognition',image:'/gallery/group-certificate-receiving.jpg',
  title_bn:'সহকর্মীদের সঙ্গে সনদ গ্রহণ',title_en:'Receiving certificates with colleagues',
  description_bn:'সহকর্মীদের সঙ্গে একসঙ্গে সনদ গ্রহণের পরের মুহূর্ত।',
  description_en:'A moment after receiving certificates together with colleagues.',
 },
 {
  id:'training-certificate-receiving',category:'recognition',image:'/gallery/training-certificate-receiving.jpg',
  title_bn:'প্রশিক্ষণ শেষে সনদ গ্রহণ',title_en:'Receiving a training certificate',
  description_bn:'প্রশিক্ষণ বা কর্মশালা শেষে সনদ গ্রহণের মুহূর্ত।',
  description_en:'Receiving a certificate at the end of a training or workshop.',
 },
 {
  id:'learn-to-lead-certificate',category:'recognition',image:'/gallery/learn-to-lead-certificate.jpg',
  title_bn:'Learn to Lead প্রশিক্ষণের সনদ',title_en:'Learn to Lead training certificate',
  description_bn:'লাল সবুজ সোসাইটির নেতৃত্ব প্রশিক্ষণ শেষে সনদ গ্রহণের মুহূর্ত।',
  description_en:'Receiving the certificate after Lal Sabuj Society’s leadership training.',
 },
 {
  id:'newspaper-child-protection-report',category:'recognition',image:'/gallery/newspaper-child-protection-report.jpg',
  title_bn:'সংবাদপত্রে শিশু সুরক্ষা কার্যক্রমের খবর',title_en:'Child protection work reported in a newspaper',
  description_bn:'“ভালো আর খারাপ স্পর্শ শিখলো ওরা” শিরোনামে শিশু সুরক্ষা কার্যক্রম নিয়ে সংবাদপত্রে প্রকাশিত প্রতিবেদন।',
  description_en:'A newspaper report on the child protection sessions, headlined about children learning good and bad touch.',
 },
 {
  id:'small-group-child-discussion',category:'child-protection',image:'/gallery/small-group-child-discussion.jpg',
  title_bn:'শিশুদের সঙ্গে ছোট দলে আলোচনা',title_en:'Small-group discussion with children',
  description_bn:'শিশুদের সঙ্গে বসে সুরক্ষা ও সচেতনতা নিয়ে আলোচনার মুহূর্ত।',
  description_en:'Sitting with children to discuss safety and awareness.',
 },
 {
  id:'green-puppet-awareness',category:'child-protection',image:'/gallery/green-puppet-awareness.jpg',
  title_bn:'পাপেট দিয়ে সচেতনতা কার্যক্রম',title_en:'Awareness activity with a puppet',
  description_bn:'শিশুদের কাছে সহজ ভাষায় গুরুত্বপূর্ণ বিষয় পৌঁছে দিতে পাপেট ব্যবহারের একটি মুহূর্ত।',
  description_en:'Using a puppet to share an important message with children in simple language.',
 },
 {
  id:'classroom-puppet-session',category:'child-protection',image:'/gallery/classroom-puppet-session.jpg',
  title_bn:'শ্রেণিকক্ষে পাপেট সেশন',title_en:'Puppet session in the classroom',
  description_bn:'শ্রেণিকক্ষে শিশু শিক্ষার্থীদের সামনে পাপেট দিয়ে সচেতনতামূলক উপস্থাপনা।',
  description_en:'An awareness presentation with puppets in front of schoolchildren.',
 },
 {
  id:'girls-classroom-safety-session',category:'child-protection',image:'/gallery/girls-classroom-safety-session.jpg',
  title_bn:'মেয়ে শিক্ষার্থীদের সুরক্ষা সেশন',title_en:'Safety session for girl students',
  description_bn:'মেয়ে শিক্ষার্থীদের সঙ্গে শিশু সুরক্ষা বিষয়ক সচেতনতামূলক সেশন।',
  description_en:'A child protection awareness session with girl students.',
 },
 {
  id:'puppet-presentation-with-colleague',category:'child-protection',image:'/gallery/puppet-presentation-with-colleague.jpg',
  title_bn:'সহকর্মীর সঙ্গে পাপেট উপস্থাপনা',title_en:'Puppet presentation with a colleague',
  description_bn:'সহকর্মীর সঙ্গে মিলে শিশুদের জন্য পাপেট উপস্থাপনার মুহূর্ত।',
  description_en:'Presenting with puppets for children alongside a colleague.',
 },
 {
  id:'awareness-stall-child-smile',category:'child-protection',image:'/gallery/awareness-stall-child-smile.jpg',
  title_bn:'সচেতনতা স্টলে শিশুর হাসি',title_en:'A child smiling at the awareness stall',
  description_bn:'লাল সবুজ সোসাইটির সচেতনতা স্টলে একটি শিশুর আনন্দের মুহূর্ত।',
  description_en:'A joyful moment with a child at the Lal Sabuj Society awareness stall.',
 },
 {
  id:'kuakata-clean-beach-awareness',category:'climate',image:'/gallery/kuakata-clean-beach-awareness.jpg',
  title_bn:'কুয়াকাটায় পরিচ্ছন্ন সৈকত সচেতনতা',title_en:'Clean beach awareness at Kuakata',
  description_bn:'পরিবেশবান্ধব পর্যটন ও পরিচ্ছন্ন সৈকতের বার্তা নিয়ে সচেতনতা কার্যক্রমে অংশগ্রহণ।',
  description_en:'Taking part in an awareness campaign for eco-friendly tourism and a clean beach.',
 },
 {
  id:'courtyard-meeting-speaking',category:'drowning-prevention',image:'/gallery/courtyard-meeting-speaking.jpg',
  title_bn:'উঠান বৈঠকে বক্তব্য',title_en:'Speaking at a courtyard meeting',
  description_bn:'শিশু ও অভিভাবকদের সামনে পানিতে ডুবে শিশুমৃত্যু প্রতিরোধ নিয়ে কথা বলার মুহূর্ত।',
  description_en:'Speaking to children and caregivers about preventing child drowning.',
 },
 {
  id:'emergency-response-practice',category:'drowning-prevention',image:'/gallery/emergency-response-practice.jpg',
  title_bn:'জরুরি সাড়া দেওয়ার অনুশীলন',title_en:'Emergency response practice',
  description_bn:'দুর্ঘটনার মুহূর্তে কীভাবে দ্রুত সাড়া দিতে হয়, তা হাতে-কলমে দেখানোর অনুশীলন।',
  description_en:'A hands-on practice showing how to respond quickly in an emergency.',
 },
 {
  id:'fire-service-training-helmet',category:'disaster-service',image:'/gallery/fire-service-training-helmet.jpg',
  title_bn:'ফায়ার সার্ভিস প্রশিক্ষণে',title_en:'At Fire Service training',
  description_bn:'ফায়ার সার্ভিস ও সিভিল ডিফেন্সের স্বেচ্ছাসেবক প্রশিক্ষণের একটি মুহূর্ত।',
  description_en:'A moment from Fire Service and Civil Defence volunteer training.',
 },
 {
  id:'winter-clothing-elderly',category:'humanitarian',image:'/gallery/winter-clothing-elderly.jpg',
  title_bn:'প্রবীণকে শীত সামগ্রী বিতরণ',title_en:'Giving winter clothing to an elderly man',
  description_bn:'শীতার্ত প্রবীণ মানুষের হাতে শীত সামগ্রী তুলে দেওয়ার মুহূর্ত।',
  description_en:'Handing winter clothing to an elderly man facing the cold.',
 },
 {
  id:'carrying-relief-supplies',category:'humanitarian',image:'/gallery/carrying-relief-supplies.jpg',
  title_bn:'সহায়তা সামগ্রী পৌঁছে দেওয়ার পথে',title_en:'Carrying relief supplies to people',
  description_bn:'সহকর্মীদের সঙ্গে সহায়তা সামগ্রী নিয়ে মানুষের কাছে পৌঁছে দেওয়ার মুহূর্ত।',
  description_en:'Carrying relief supplies with colleagues to reach people in need.',
 },
 {
  id:'annual-planning-meeting-speech',category:'leadership',image:'/gallery/annual-planning-meeting-speech.jpg',
  title_bn:'বার্ষিক পরিকল্পনা সভায় বক্তব্য',title_en:'Speaking at the annual planning meeting',
  description_bn:'লাল সবুজ সোসাইটির বর্ষবরণ ও বার্ষিক পরিকল্পনা সভায় বক্তব্য রাখার মুহূর্ত।',
  description_en:'Speaking at Lal Sabuj Society’s new-year and annual planning meeting.',
 },
 {
  id:'annual-planning-badge',category:'leadership',image:'/gallery/annual-planning-badge.jpg',
  title_bn:'বার্ষিক পরিকল্পনা সভায় ব্যাজ প্রদান',title_en:'Badge presentation at the annual planning meeting',
  description_bn:'বার্ষিক পরিকল্পনা সভায় ব্যাজ পরিয়ে দেওয়ার আনন্দের মুহূর্ত।',
  description_en:'A happy badge-presentation moment at the annual planning meeting.',
 },
 {
  id:'group-planning-writing',category:'leadership',image:'/gallery/group-planning-writing.jpg',
  title_bn:'দলগত পরিকল্পনা ও লেখালেখি',title_en:'Group planning and writing',
  description_bn:'দল বেঁধে পরিকল্পনা সাজানো ও লেখালেখির কাজের একটি মুহূর্ত।',
  description_en:'Working together on planning and writing.',
 },
]

export type GalleryAdminEntry=GalleryPhoto&{
 rowId?:string
 source:'static'|'dynamic'
 hidden:boolean
 published:boolean
 sortOrder:number
}

const categoryIds:GalleryCategory[]=['child-protection','climate','drowning-prevention','disaster-service','leadership','humanitarian','recognition']

export function parseGalleryMarkers(row:Record<string,any>){
 const altEn=String(row.alt_en||'')
 const match=altEn.match(/^(?:\[gallery-id:([a-z0-9-]+)\])?(?:\[category:([a-z-]+)\])?\s*/)
 const altBn=String(row.alt_bn||'')
 return {
  galleryId:match?.[1]||'',
  category:(categoryIds.includes(match?.[2] as GalleryCategory)?match?.[2]:'leadership') as GalleryCategory,
  description_en:altEn.replace(/^(?:\[gallery-id:[a-z0-9-]+\])?(?:\[category:[a-z-]+\])?\s*/,''),
  description_bn:altBn.replace(/^\[hidden\]\s*/,''),
  hidden:altBn.startsWith('[hidden]'),
 }
}

export function encodeGalleryAltEn(galleryId:string,category:GalleryCategory,descriptionEn:string){
 return `${galleryId?`[gallery-id:${galleryId}]`:''}[category:${category}] ${descriptionEn||''}`.trim()
}

export function mergeGalleryEntries(dynamicRows:Record<string,any>[]=[]):GalleryAdminEntry[]{
 const entries=new Map<string,GalleryAdminEntry>()
 galleryPhotos.forEach((photo,index)=>entries.set(photo.id,{...photo,source:'static',hidden:false,published:true,sortOrder:(index+1)*10}))
 const staticByImage=new Map(galleryPhotos.map(photo=>[photo.image,photo.id]))
 for(const row of dynamicRows){
  if(!row.image_url)continue
  const markers=parseGalleryMarkers(row)
  const staticId=markers.galleryId&&entries.has(markers.galleryId)?markers.galleryId:staticByImage.get(row.image_url)
  const base=staticId?entries.get(staticId):undefined
  const entry:GalleryAdminEntry={
   id:staticId||'admin-'+row.id,
   rowId:row.id,
   source:staticId?'static':'dynamic',
   category:markers.category,
   image:row.image_url,
   title_bn:row.title_bn||base?.title_bn||row.title_en||'কাজের মুহূর্ত',
   title_en:row.title_en||base?.title_en||row.title_bn||'A moment from my work',
   description_bn:markers.description_bn||base?.description_bn||'',
   description_en:markers.description_en||base?.description_en||'',
   hidden:markers.hidden,
   published:row.is_published!==false,
   sortOrder:typeof row.sort_order==='number'&&row.sort_order>0?row.sort_order:(base?.sortOrder||1000),
  }
  entries.set(entry.id,entry)
 }
 return [...entries.values()].sort((a,b)=>a.sortOrder-b.sortOrder)
}
