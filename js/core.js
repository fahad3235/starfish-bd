"use strict";
/* Starfish BD core data + logic. UMD-ish: browser global + Node module for tests. */
const FACTS=[
 {big:"5",en:"arms on most species — some sun stars have up to 40",bn:"বেশিরভাগ প্রজাতির ৫টি বাহু — কোনো কোনো সূর্য-তারার ৪০টি পর্যন্ত",src:"ThoughtCo / Ocean Conservancy"},
 {big:"2,000+",en:"sea-star species in the world's oceans",bn:"বিশ্বের মহাসাগরে সমুদ্র-তারার প্রজাতি",src:"Ocean Conservancy"},
 {big:"0",en:"brains and blood — a nerve ring and seawater do the work",bn:"মস্তিষ্ক ও রক্ত নেই — স্নায়ু-বলয় ও সমুদ্রের পানিই কাজ করে",src:"ThoughtCo"},
 {big:"2",en:"stomachs — the cardiac one can be pushed out to digest prey",bn:"দুটি পাকস্থলী — একটি বাইরে বের করে শিকার হজম করে",src:"Ocean Conservancy"},
 {big:"9",en:"echinoderm species reported from Saint Martin's Island",bn:"সেন্ট মার্টিন দ্বীপ থেকে প্রতিবেদিত কণ্টকত্বক প্রজাতি",src:"St. Martin environmental studies"},
 {big:"~1 yr",en:"for a lost arm to regrow in many species",bn:"অনেক প্রজাতিতে হারানো বাহু আবার গজাতে লাগে প্রায় এক বছর",src:"ThoughtCo / Wild Singapore"}];
/* status: "bay" = recorded from the Bay of Bengal in cited sources;
   "regional" = Indo-Pacific regional species, Bangladesh record unconfirmed. */
const SPECIES=[
 {id:"astropecten-indicus",en:"Indian Sand Star",bn:"ভারতীয় বালু-তারা",sci:"Astropecten indicus",status:"bay",habitat:"sand",arms:5,size:12,
  idEn:"Flat, pale sand-coloured star with a fringe of short spines along each arm edge; burrows in sand by day.",
  idBn:"চ্যাপ্টা, ফ্যাকাশে বালু-রঙা তারা; প্রতিটি বাহুর ধারে ছোট কাঁটার ঝালর; দিনে বালুতে লুকিয়ে থাকে।",
  noteEn:"Bay of Bengal specimen record (Chennai, 1911, Harvard MCZ). Swallows small prey whole instead of everting its stomach.",
  noteBn:"বঙ্গোপসাগর থেকে নমুনার রেকর্ড আছে (চেন্নাই, ১৯১১)। পাকস্থলী বের না করে ছোট শিকার গোটা গিলে খায়।"},
 {id:"astropecten-polyacanthus",en:"Comb Sand Star",bn:"চিরুনি বালু-তারা",sci:"Astropecten polyacanthus",status:"bay",habitat:"sand",arms:5,size:15,
  idEn:"Long tapering arms edged with prominent comb-like spines; mottled brown-grey above.",
  idBn:"লম্বা সরু বাহু, ধারে স্পষ্ট চিরুনির মতো কাঁটা; উপরিভাগ বাদামি-ধূসর ছোপছোপ।",
  noteEn:"Recorded from the Gulf of Martaban in Bell's 1889 additions to the Bay of Bengal echinoderm fauna.",
  noteBn:"বেলের ১৮৮৯ সালের বঙ্গোপসাগরের কণ্টকত্বক তালিকায় মার্তাবান উপসাগর থেকে নথিভুক্ত।"},
 {id:"echinaster-luzonicus",en:"Luzon Sea Star",bn:"লুজন সমুদ্র-তারা",sci:"Echinaster luzonicus",status:"bay",habitat:"reef",arms:5,size:15,
  idEn:"Slender cylindrical arms, usually orange-red, with a rough spiny surface; small central disc.",
  idBn:"সরু নলাকার বাহু, সাধারণত কমলা-লাল, খসখসে কাঁটাময় পৃষ্ঠ; মাঝখানের চাকতি ছোট।",
  noteEn:"Listed for the Bay of Bengal in the World Asteroidea Database (WoRMS).",
  noteBn:"ওয়ার্ল্ড অ্যাস্টেরয়ডিয়া ডেটাবেসে (WoRMS) বঙ্গোপসাগরের জন্য তালিকাভুক্ত।"},
 {id:"protoreaster-lincki",en:"Red-knobbed Sea Star",bn:"লাল-গুটি সমুদ্র-তারা",sci:"Protoreaster lincki",status:"bay",habitat:"reef",arms:5,size:30,
  idEn:"Stout triangular arms with rows of blunt red-tipped knobs on a cream or grey body.",
  idBn:"মোটা ত্রিভুজাকার বাহু, ক্রিম বা ধূসর দেহে লাল-মাথা ভোঁতা গুটির সারি।",
  noteEn:"Reported from the Andaman Islands, Bay of Bengal, in the Zoological Survey of India annotated list (Sastry 2005).",
  noteBn:"ভারতীয় প্রাণিবিদ্যা জরিপের তালিকায় (শাস্ত্রী ২০০৫) বঙ্গোপসাগরের আন্দামান দ্বীপপুঞ্জ থেকে প্রতিবেদিত।"},
 {id:"linckia-laevigata",en:"Blue Sea Star",bn:"নীল সমুদ্র-তারা",sci:"Linckia laevigata",status:"regional",habitat:"reef",arms:5,size:30,
  idEn:"Smooth, vivid blue (sometimes orange) cylindrical arms; a classic Indo-Pacific reef star.",
  idBn:"মসৃণ, উজ্জ্বল নীল (কখনো কমলা) নলাকার বাহু; ভারত-প্রশান্ত মহাসাগরীয় প্রবালপ্রাচীরের পরিচিত তারা।",
  noteEn:"Widespread Indo-Pacific reef species. No confirmed Bangladesh record found — treat any local sighting as noteworthy and photograph it.",
  noteBn:"ভারত-প্রশান্ত অঞ্চলে বিস্তৃত প্রবালপ্রাচীরের প্রজাতি। বাংলাদেশে নিশ্চিত রেকর্ড পাওয়া যায়নি — স্থানীয়ভাবে দেখলে ছবি তুলে রাখুন।"},
 {id:"acanthaster-planci",en:"Crown-of-thorns Starfish",bn:"কাঁটার-মুকুট তারা",sci:"Acanthaster planci",status:"regional",habitat:"reef",arms:15,size:35,
  idEn:"Many arms (often 12–19) covered in long sharp venomous spines. Do not touch.",
  idBn:"অনেক বাহু (সাধারণত ১২–১৯টি), লম্বা ধারালো বিষাক্ত কাঁটায় ঢাকা। ছোঁবেন না।",
  noteEn:"Coral-eating Indo-Pacific species; outbreaks can damage reefs. Bangladesh record unconfirmed — report, never handle.",
  noteBn:"প্রবাল-খেকো ভারত-প্রশান্ত প্রজাতি; সংখ্যা বেড়ে গেলে প্রবালপ্রাচীর ক্ষতিগ্রস্ত হয়। বাংলাদেশে রেকর্ড অনিশ্চিত — দেখলে জানান, ধরবেন না।"},
 {id:"culcita-novaeguineae",en:"Cushion Star",bn:"গদি-তারা",sci:"Culcita novaeguineae",status:"regional",habitat:"reef",arms:5,size:30,
  idEn:"Inflated pentagon cushion — the five arms are so short the animal looks like a pillow.",
  idBn:"ফোলানো পঞ্চভুজ গদি — পাঁচটি বাহু এত ছোট যে প্রাণীটিকে বালিশের মতো দেখায়।",
  noteEn:"Indo-Pacific reef and seagrass species. Bangladesh record unconfirmed.",
  noteBn:"ভারত-প্রশান্ত অঞ্চলের প্রবাল ও সামুদ্রিক ঘাসের প্রজাতি। বাংলাদেশে রেকর্ড অনিশ্চিত।"},
 {id:"archaster-typicus",en:"Sand-sifting Sea Star",bn:"বালু-ছাঁকনি সমুদ্র-তারা",sci:"Archaster typicus",status:"regional",habitat:"sand",arms:5,size:15,
  idEn:"Neat grey-brown star with a distinct dark band pattern; half-buried in clean sand flats.",
  idBn:"পরিপাটি ধূসর-বাদামি তারা, স্পষ্ট গাঢ় ডোরার নকশা; পরিষ্কার বালুচরে আধা-পোঁতা থাকে।",
  noteEn:"Common on Indo-Pacific sand flats and listed in regional monographs; a Bangladesh voucher was not confirmed in sources checked.",
  noteBn:"ভারত-প্রশান্ত বালুচরে সাধারণ এবং আঞ্চলিক গ্রন্থে তালিকাভুক্ত; যাচাই করা সূত্রে বাংলাদেশের নমুনা নিশ্চিত হয়নি।"}];
const FEATURES=[
 {id:"manyArms",en:"More than 5 arms (12 or more)",bn:"৫টির বেশি বাহু (১২টি বা তার বেশি)"},
 {id:"longSpines",en:"Long sharp spines all over",bn:"সারা গায়ে লম্বা ধারালো কাঁটা"},
 {id:"blueSmooth",en:"Smooth vivid blue arms",bn:"মসৃণ উজ্জ্বল নীল বাহু"},
 {id:"cushion",en:"Pillow / cushion shape, arms barely visible",bn:"বালিশ/গদির আকার, বাহু প্রায় দেখা যায় না"},
 {id:"redKnobs",en:"Rows of red-tipped knobs",bn:"লাল-মাথা গুটির সারি"},
 {id:"sandBuried",en:"Half-buried in sand, pale and flat",bn:"বালুতে আধা-পোঁতা, ফ্যাকাশে ও চ্যাপ্টা"},
 {id:"combSpines",en:"Comb-like spines along arm edges",bn:"বাহুর ধারে চিরুনির মতো কাঁটা"},
 {id:"orangeSlender",en:"Slender orange-red cylindrical arms",bn:"সরু কমলা-লাল নলাকার বাহু"}];
const FEATURE_MAP={manyArms:"acanthaster-planci",longSpines:"acanthaster-planci",blueSmooth:"linckia-laevigata",
 cushion:"culcita-novaeguineae",redKnobs:"protoreaster-lincki",sandBuried:"astropecten-indicus",
 combSpines:"astropecten-polyacanthus",orangeSlender:"echinaster-luzonicus"};
const PROTECT=[
 {en:"Look, don't lift",bn:"দেখুন, তুলবেন না",
  dEn:"Sea stars breathe and feed through their underside. Lifting one out of water — even briefly — can injure or kill it. Photograph it where it lies.",
  dBn:"সমুদ্র-তারা নিচের দিক দিয়ে শ্বাস নেয় ও খায়। পানির বাইরে তুললে — অল্প সময়ের জন্যও — এটি আহত বা মারা যেতে পারে। যেখানে আছে সেখানেই ছবি তুলুন।"},
 {en:"Saint Martin's rules",bn:"সেন্ট মার্টিনের নিয়ম",
  dEn:"Collecting or buying coral, shells or any marine life is banned on Saint Martin's Island, Bangladesh's only coral island. Starfish seen in the shallows at low tide must stay there.",
  dBn:"বাংলাদেশের একমাত্র প্রবাল দ্বীপ সেন্ট মার্টিনে প্রবাল, ঝিনুক বা যেকোনো সামুদ্রিক প্রাণী সংগ্রহ বা কেনা নিষিদ্ধ। ভাটায় অগভীর পানিতে দেখা তারা সেখানেই থাকতে হবে।"},
 {en:"Mind the crown-of-thorns",bn:"কাঁটার-মুকুট থেকে সাবধান",
  dEn:"The crown-of-thorns carries venomous spines that cause painful wounds. Never handle a many-armed spiny star; note the place and tell local authorities or researchers.",
  dBn:"কাঁটার-মুকুট তারার বিষাক্ত কাঁটা যন্ত্রণাদায়ক ক্ষত করে। বহু-বাহু কাঁটাময় তারা কখনো ধরবেন না; জায়গাটি লিখে স্থানীয় কর্তৃপক্ষ বা গবেষকদের জানান।"},
 {en:"A lost arm is not a souvenir",bn:"ঝরা বাহু স্মারক নয়",
  dEn:"Regrowing an arm takes months to about a year and leaves the animal vulnerable to infection. Dried starfish sold as curios were taken alive from the reef — don't buy them.",
  dBn:"বাহু আবার গজাতে মাস থেকে প্রায় এক বছর লাগে এবং ততদিন প্রাণীটি সংক্রমণের ঝুঁকিতে থাকে। শুকনো তারা জীবন্ত অবস্থায় প্রবালপ্রাচীর থেকে তোলা — কিনবেন না।"}];
const QUIZ=[
 {qEn:"How many arms do most sea stars have?",qBn:"বেশিরভাগ সমুদ্র-তারার কয়টি বাহু থাকে?",
  oEn:["Three","Five","Eight","Ten"],oBn:["তিনটি","পাঁচটি","আটটি","দশটি"],a:1,
  fEn:"Five is standard; some sun stars reach 40.",fBn:"পাঁচটিই স্বাভাবিক; কোনো সূর্য-তারার ৪০টি পর্যন্ত হয়।"},
 {qEn:"Sea stars move using…",qBn:"সমুদ্র-তারা চলাচল করে…",
  oEn:["Fins","Tube feet filled with seawater","A tail","Jet propulsion"],oBn:["পাখনা দিয়ে","সমুদ্রের পানিতে ভরা নল-পা দিয়ে","লেজ দিয়ে","জেট ধাক্কায়"],a:1,
  fEn:"Hundreds of tube feet grip with a glue-like secretion.",fBn:"শত শত নল-পা আঠার মতো পদার্থে আটকে ধরে।"},
 {qEn:"How does a sea star eat a clam?",qBn:"সমুদ্র-তারা ঝিনুক খায় কীভাবে?",
  oEn:["Crushes the shell","Pushes its stomach into the shell","Swallows it whole, always","Uses teeth"],oBn:["খোলস গুঁড়িয়ে","পাকস্থলী খোলসের ভিতরে ঢুকিয়ে","সবসময় গোটা গিলে","দাঁত দিয়ে"],a:1,
  fEn:"The cardiac stomach everts through the mouth and digests prey in its own shell.",fBn:"কার্ডিয়াক পাকস্থলী মুখ দিয়ে বেরিয়ে শিকারকে তার নিজের খোলসেই হজম করে।"},
 {qEn:"Where are a sea star's eyes?",qBn:"সমুদ্র-তারার চোখ কোথায় থাকে?",
  oEn:["On top of the disc","It has none at all","At the tip of each arm","Under the mouth"],oBn:["চাকতির উপরে","একদমই নেই","প্রতিটি বাহুর ডগায়","মুখের নিচে"],a:2,
  fEn:"Each arm tip has an eyespot of about 80–200 simple ocelli.",fBn:"প্রতিটি বাহুর ডগায় ৮০–২০০টি সরল চক্ষুবিন্দুর একটি চোখ-দাগ থাকে।"},
 {qEn:"A sea star's mouth is…",qBn:"সমুদ্র-তারার মুখ থাকে…",
  oEn:["On the underside","On top","At an arm tip","It has no mouth"],oBn:["নিচের দিকে","উপরে","বাহুর ডগায়","মুখই নেই"],a:0,
  fEn:"The mouth faces the ground; seawater enters through the madreporite on top.",fBn:"মুখ মাটির দিকে থাকে; উপরের ম্যাড্রেপোরাইট দিয়ে সমুদ্রের পানি ঢোকে।"},
 {qEn:"Which Bangladeshi island is famous for coral and starfish in its shallows?",qBn:"কোন বাংলাদেশি দ্বীপ প্রবাল ও অগভীর পানির তারার জন্য বিখ্যাত?",
  oEn:["Bhola","Saint Martin's Island","Hatiya","Sandwip"],oBn:["ভোলা","সেন্ট মার্টিন দ্বীপ","হাতিয়া","সন্দ্বীপ"],a:1,
  fEn:"Saint Martin's (Narikel Jinjira) is Bangladesh's only coral island.",fBn:"সেন্ট মার্টিন (নারিকেল জিঞ্জিরা) বাংলাদেশের একমাত্র প্রবাল দ্বীপ।"},
 {qEn:"If a sea star loses an arm, it…",qBn:"সমুদ্র-তারা একটি বাহু হারালে…",
  oEn:["Dies at once","Regrows it over months","Grows wings","Never moves again"],oBn:["সঙ্গে সঙ্গে মারা যায়","মাস ধরে আবার গজায়","ডানা গজায়","আর নড়ে না"],a:1,
  fEn:"Regrowth takes months to about a year; a few species regrow a whole body from one arm plus part of the disc.",
   fBn:"আবার গজাতে মাস থেকে প্রায় এক বছর লাগে; কয়েকটি প্রজাতি একটি বাহু ও চাকতির অংশ থেকে পুরো দেহ গজাতে পারে।"},
 {qEn:"The crown-of-thorns starfish is dangerous because…",qBn:"কাঁটার-মুকুট তারা বিপজ্জনক কারণ…",
  oEn:["It bites","Its spines are venomous","It is electric","It chases people"],oBn:["এটি কামড়ায়","এর কাঁটা বিষাক্ত","এটি বৈদ্যুতিক","এটি মানুষ তাড়া করে"],a:1,
  fEn:"Its long spines cause painful wounds — never handle it.",fBn:"এর লম্বা কাঁটা যন্ত্রণাদায়ক ক্ষত করে — কখনো ধরবেন না।"}];
const BN_DIGITS="০১২৩৪৫৬৭৮৯";
function bnNum(v){return String(v).replace(/[0-9]/g,d=>BN_DIGITS[+d]);}
function fmt(v,lang){return lang==="bn"?bnNum(v):String(v);}
function searchSpecies(q,status){
 q=(q||"").trim().toLowerCase();
 return SPECIES.filter(s=>{
  if(status&&status!=="all"&&s.status!==status)return false;
  if(!q)return true;
  return (s.en+" "+s.bn+" "+s.sci+" "+s.habitat).toLowerCase().includes(q);});}
function identify(picked){
 if(!picked||!picked.length)return{error:"empty"};
 const scores={};
 picked.forEach(f=>{const id=FEATURE_MAP[f];if(id)scores[id]=(scores[id]||0)+1;});
 const ranked=Object.entries(scores).sort((a,b)=>b[1]-a[1]);
 if(!ranked.length)return{error:"unknown"};
 const top=ranked[0][1];
 const best=ranked.filter(r=>r[1]===top).map(r=>SPECIES.find(s=>s.id===r[0]));
 return{best,score:top,total:picked.length};}
function validateLog(e,today){
 if(!e||!SPECIES.some(s=>s.id===e.species))return"species";
 if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date||""))return"date";
 if(e.date>today)return"future";
 if(!(e.place||"").trim())return"place";
 const c=Number(e.count);
 if(!Number.isInteger(c)||c<1||c>999)return"count";
 return null;}
function logStats(list){
 const species=new Set(list.map(e=>e.species));
 return{entries:list.length,individuals:list.reduce((a,e)=>a+Number(e.count||0),0),species:species.size};}
function gradeQuiz(answers){
 let score=0;QUIZ.forEach((q,i)=>{if(answers[i]===q.a)score++;});
 return{score,total:QUIZ.length};}
const Core={FACTS,SPECIES,FEATURES,FEATURE_MAP,PROTECT,QUIZ,bnNum,fmt,searchSpecies,identify,validateLog,logStats,gradeQuiz};
if(typeof module!=="undefined"&&module.exports)module.exports=Core;
if(typeof window!=="undefined")window.StarfishCore=Core;
