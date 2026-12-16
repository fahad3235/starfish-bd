"use strict";
(function(){
const C=window.StarfishCore;
let lang=localStorage.getItem("starfishbd-lang")==="bn"?"bn":"en";
const T={
 en:{sub:"Sea stars (সমুদ্র-তারা) of the Bay of Bengal and the Bangladesh coast — an offline field guide. Species are labelled honestly: recorded from the Bay of Bengal, or regional with Bangladesh presence unconfirmed.",
  tabs:["Guide","Species","Identify","Protect","My Sightings","Quiz"],
  bay:"Bay of Bengal recorded",regional:"Regional · BD unconfirmed",sand:"Sand flats",reef:"Reef / rocky shallows",
  arms:"arms",upto:"up to",cm:"cm",search:"Search name, Bangla, scientific…",empty:"No species match. Try another search.",
  idIntro:"Tick what you saw, then check. This gives the closest match in the guide — always confirm with the species cards.",
  idBtn:"Identify",idEmpty:"Tick at least one feature first.",idBest:"Closest match",idScore:"features matched",
  place:"Place (e.g. Saint Martin's Island)",add:"Add sighting",export:"Export JSON",clear:"Erase all",
  entries:"entries",individuals:"individuals",speciesSeen:"species",
  quizBtn:"Check answers",score:"Your score",best:"Best score",
  err:{species:"Pick a species.",date:"Enter a valid date.",future:"Date cannot be in the future.",place:"Enter where you saw it.",count:"Count must be 1–999."},
  added:"Sighting saved on this device.",confirmClear:"Type DELETE to erase all sightings:",cleared:"All sightings erased.",
  del:"Delete",foot:"Offline field guide · data stays in your browser (localStorage) · facts checked 2026-12-16 against Ocean Conservancy, ThoughtCo, WoRMS and Saint Martin environmental studies. Not a substitute for expert identification."},
 bn:{sub:"বঙ্গোপসাগর ও বাংলাদেশ উপকূলের সমুদ্র-তারা — একটি অফলাইন মাঠ-নির্দেশিকা। প্রজাতিগুলো সৎভাবে চিহ্নিত: বঙ্গোপসাগর থেকে নথিভুক্ত, অথবা আঞ্চলিক যার বাংলাদেশে উপস্থিতি অনিশ্চিত।",
  tabs:["নির্দেশিকা","প্রজাতি","শনাক্ত করুন","রক্ষা করুন","আমার দেখা","কুইজ"],
  bay:"বঙ্গোপসাগরে নথিভুক্ত",regional:"আঞ্চলিক · বাংলাদেশে অনিশ্চিত",sand:"বালুচর",reef:"প্রবাল / পাথুরে অগভীর পানি",
  arms:"বাহু",upto:"সর্বোচ্চ",cm:"সেমি",search:"নাম, বাংলা বা বৈজ্ঞানিক নাম খুঁজুন…",empty:"কোনো প্রজাতি মিলল না। অন্য কিছু খুঁজুন।",
  idIntro:"যা দেখেছেন তাতে টিক দিন, তারপর যাচাই করুন। এটি নির্দেশিকার সবচেয়ে কাছের মিল দেয় — প্রজাতির কার্ড দিয়ে সবসময় নিশ্চিত করুন।",
  idBtn:"শনাক্ত করুন",idEmpty:"আগে অন্তত একটি বৈশিষ্ট্যে টিক দিন।",idBest:"সবচেয়ে কাছের মিল",idScore:"টি বৈশিষ্ট্য মিলেছে",
  place:"জায়গা (যেমন সেন্ট মার্টিন দ্বীপ)",add:"দেখা যোগ করুন",export:"JSON রপ্তানি",clear:"সব মুছুন",
  entries:"টি এন্ট্রি",individuals:"টি প্রাণী",speciesSeen:"টি প্রজাতি",
  quizBtn:"উত্তর যাচাই",score:"আপনার স্কোর",best:"সেরা স্কোর",
  err:{species:"একটি প্রজাতি বাছুন।",date:"সঠিক তারিখ দিন।",future:"তারিখ ভবিষ্যতের হতে পারে না।",place:"কোথায় দেখেছেন লিখুন।",count:"সংখ্যা ১–৯৯৯ হতে হবে।"},
  added:"দেখাটি এই ডিভাইসে সংরক্ষিত হয়েছে।",confirmClear:"সব দেখা মুছতে DELETE লিখুন:",cleared:"সব দেখা মুছে ফেলা হয়েছে।",
  del:"মুছুন",foot:"অফলাইন মাঠ-নির্দেশিকা · তথ্য আপনার ব্রাউজারেই থাকে (localStorage) · তথ্য যাচাই ২০২৬-১২-১৬: Ocean Conservancy, ThoughtCo, WoRMS ও সেন্ট মার্টিন পরিবেশ গবেষণা। বিশেষজ্ঞ শনাক্তকরণের বিকল্প নয়।"}};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const t=()=>T[lang], f=v=>C.fmt(v,lang);
let tab=0;
function renderTabs(){
 $("tabs").innerHTML=t().tabs.map((x,i)=>`<button type="button" role="tab" aria-selected="${i===tab}" data-tab="${i}">${x}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=+b.dataset.tab;render();});
 ["guide","species","identify","protect","log","quiz"].forEach((id,i)=>$("tab-"+id).hidden=i!==tab);}
function renderGuide(){
 $("tab-guide").innerHTML=`<div class="grid">${C.FACTS.map(x=>`<article class="card"><div class="big">${esc(lang==="bn"?C.bnNum(x.big):x.big)}</div><p>${esc(lang==="bn"?x.bn:x.en)}</p><p class="src">${esc(x.src)}</p></article>`).join("")}</div>`;}
function speciesCard(s){
 return `<article class="card"><h3>${esc(lang==="bn"?s.bn:s.en)}</h3><p class="sci">${esc(s.sci)}</p>
 <span class="badge ${s.status}">${t()[s.status]}</span><span class="badge hab">${t()[s.habitat]}</span>
 <p>${f(s.arms)} ${t().arms} · ${t().upto} ${f(s.size)} ${t().cm}</p>
 <p>${esc(lang==="bn"?s.idBn:s.idEn)}</p><p>${esc(lang==="bn"?s.noteBn:s.noteEn)}</p></article>`;}
function renderSpecies(){
 const list=C.searchSpecies($("q").value,$("kind").value);
 $("spList").innerHTML=list.map(speciesCard).join("");
 $("spEmpty").hidden=list.length>0;$("spEmpty").textContent=t().empty;}
function renderIdentify(){
 $("idBox").innerHTML=`<p>${t().idIntro}</p>`+C.FEATURES.map(x=>
  `<label class="feat-row"><input type="checkbox" class="feat" value="${x.id}"> ${esc(lang==="bn"?x.bn:x.en)}</label>`).join("");
 $("idBtn").textContent=t().idBtn;$("idOut").innerHTML="";}
function renderProtect(){
 $("protectList").innerHTML=C.PROTECT.map(p=>`<article class="card"><h3>${esc(lang==="bn"?p.bn:p.en)}</h3><p>${esc(lang==="bn"?p.dBn:p.dEn)}</p></article>`).join("");}
function loadLog(){try{return JSON.parse(localStorage.getItem("starfishbd-log")||"[]");}catch(e){return[];}}
function saveLog(l){localStorage.setItem("starfishbd-log",JSON.stringify(l));}
function renderLog(){
 $("lSpecies").innerHTML=C.SPECIES.map(s=>`<option value="${s.id}">${esc(lang==="bn"?s.bn:s.en)}</option>`).join("");
 $("lPlace").placeholder=t().place;$("lAdd").textContent=t().add;
 $("lExport").textContent=t().export;$("lClear").textContent=t().clear;
 const list=loadLog(),st=C.logStats(list);
 $("lStats").innerHTML=`<p><strong>${f(st.entries)} ${t().entries}</strong> · ${f(st.individuals)} ${t().individuals} · ${f(st.species)} ${t().speciesSeen}</p>`;
 $("lList").innerHTML=list.map((e,i)=>{const s=C.SPECIES.find(x=>x.id===e.species);
  return `<div class="log-item"><span>${esc(lang==="bn"?s.bn:s.en)} — ${esc(e.place)} · ${f(e.date)} · ×${f(e.count)}</span><button type="button" data-del="${i}">${t().del}</button></div>`;}).join("");
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const l=loadLog();l.splice(+b.dataset.del,1);saveLog(l);renderLog();});}
function renderQuiz(){
 $("quizBox").innerHTML=C.QUIZ.map((q,i)=>`<div class="quiz-q"><p><strong>${f(i+1)}.</strong> ${esc(lang==="bn"?q.qBn:q.qEn)}</p>${
  (lang==="bn"?q.oBn:q.oEn).map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}</div>`).join("");
 $("qBtn").textContent=t().quizBtn;
 const best=localStorage.getItem("starfishbd-best");
 $("qOut").textContent=best?`${t().best}: ${f(best)}/${f(C.QUIZ.length)}`:"";}
function render(){
 document.documentElement.lang=lang==="bn"?"bn":"en";
 $("subtitle").textContent=t().sub;
 $("langBtn").textContent=lang==="bn"?"English":"বাংলা";
 $("q").placeholder=t().search;$("foot").textContent=t().foot;
 renderTabs();renderGuide();renderSpecies();renderIdentify();renderProtect();renderLog();renderQuiz();}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("starfishbd-lang",lang);render();};
$("q").addEventListener("input",renderSpecies);
$("kind").addEventListener("change",renderSpecies);
$("idBtn").onclick=()=>{
 const picked=[...document.querySelectorAll(".feat:checked")].map(x=>x.value);
 const r=C.identify(picked);
 if(r.error){$("idOut").innerHTML=`<p class="msg">${t().idEmpty}</p>`;return;}
 $("idOut").innerHTML=`<p><strong>${t().idBest}</strong> (${f(r.score)}/${f(r.total)} ${t().idScore}):</p><div class="grid">${r.best.map(speciesCard).join("")}</div>`;};
$("lAdd").onclick=()=>{
 const e={species:$("lSpecies").value,date:$("lDate").value,place:$("lPlace").value.trim(),count:Number($("lCount").value)};
 const err=C.validateLog(e,new Date().toISOString().slice(0,10));
 if(err){$("lMsg").textContent=t().err[err];return;}
 const l=loadLog();l.push(e);saveLog(l);$("lMsg").textContent=t().added;renderLog();};
$("lExport").onclick=()=>{
 const blob=new Blob([JSON.stringify(loadLog(),null,2)],{type:"application/json"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="starfish-bd-sightings.json";a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),1000);};
$("lClear").onclick=()=>{
 if(prompt(t().confirmClear)==="DELETE"){saveLog([]);$("lMsg").textContent=t().cleared;renderLog();}};
$("qBtn").onclick=()=>{
 const answers=C.QUIZ.map((q,i)=>{const el=document.querySelector(`input[name=q${i}]:checked`);return el?+el.value:-1;});
 const r=C.gradeQuiz(answers);
 const prev=Number(localStorage.getItem("starfishbd-best")||0);
 if(r.score>prev)localStorage.setItem("starfishbd-best",String(r.score));
 $("qOut").textContent=`${t().score}: ${f(r.score)}/${f(r.total)} · ${t().best}: ${f(Math.max(prev,r.score))}/${f(r.total)}`;};
render();
})();
