import { useState, useEffect, useRef } from "react";

// ═══ SUPABASE CONFIG ═══
const SUPABASE_URL = "https://biuewzdkbfruhfzasjhn.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJpdWV3emRrYmZydWhmemFzamhuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYwNzcwMDUsImV4cCI6MjA5MTY1MzAwNX0.4ry8dFqR62M7QrF1uy126sM8XAFx2xR0o0VCvbwggdg";

async function sbFetch(table, select = "*", extra = "") {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/${table}?select=${select}${extra}`,
    { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } }
  );
  return res.json();
}

// ═══ TRANSLATIONS ═══
const T = {
  fr: { tagline:"Le savoir qu'on ne t'apprend pas", back:"Retour", score:"Score", question:"Question", of:"sur", correct:"Bonne réponse !", incorrect:"Mauvaise réponse", theAnswer:"Réponse :", next:"Suivante", finish:"Terminer", premium:"Premium", unlock:"Ouvrir le sceau", locked:"Manuscrit scellé", lockedDesc:"Brise le sceau pour accéder aux savoirs interdits", free:"Ouvert", listen:"Écouter", stop:"Arrêter", playAgain:"Relire ce chapitre", chooseAnother:"Autre chapitre", perfect:"Maîtrise absolue !", great:"Savoir remarquable !", keepGoing:"L'apprenti progresse !", tryAgain:"Le chemin est encore long…", qs:"passages", freeS:"Chapitres ouverts", premS:"Manuscrits scellés", unlockFull:"Briser tous les sceaux", premDesc:"Sociétés secrètes, conspirations documentées, hermétisme, histoire cachée et musique sacrée.", loading:"Chargement des manuscrits…", error:"Erreur de chargement", retry:"Réessayer" },
  en: { tagline:"Knowledge they don't teach you", back:"Back", score:"Score", question:"Question", of:"of", correct:"Correct!", incorrect:"Wrong answer", theAnswer:"Answer:", next:"Next", finish:"Finish", premium:"Premium", unlock:"Break the seal", locked:"Sealed manuscript", lockedDesc:"Break the seal to access forbidden knowledge", free:"Open", listen:"Listen", stop:"Stop", playAgain:"Re-read this chapter", chooseAnother:"Another chapter", perfect:"Absolute mastery!", great:"Remarkable knowledge!", keepGoing:"The apprentice progresses!", tryAgain:"The path is still long…", qs:"passages", freeS:"Open chapters", premS:"Sealed manuscripts", unlockFull:"Break all seals", premDesc:"Secret societies, documented conspiracies, hermeticism, hidden history and sacred music.", loading:"Loading manuscripts…", error:"Loading error", retry:"Retry" },
};

// ═══ SHUFFLE ═══
function shuffle(a){const r=[...a];for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r}

// ═══ TRANSFORM SUPABASE DATA → APP FORMAT ═══
function transformData(categories, questions) {
  return categories
    .sort((a, b) => a.sort_order - b.sort_order)
    .map(c => ({
      id: c.id,
      icon: c.icon,
      p: c.premium,
      name: { fr: c.name_fr, en: c.name_en },
      desc: { fr: c.desc_fr, en: c.desc_en },
      q: questions
        .filter(q => q.category_id === c.id)
        .map(q => ({
          type: q.type || "text",
          q: { fr: q.question_fr, en: q.question_en },
          o: {
            fr: [q.option_a_fr, q.option_b_fr, q.option_c_fr, q.option_d_fr],
            en: [q.option_a_en, q.option_b_en, q.option_c_en, q.option_d_en],
          },
          c: q.correct,
          e: { fr: q.explanation_fr, en: q.explanation_en },
        })),
    }));
}

// ═══ PARCHMENT DESIGN SYSTEM ═══
const fonts = `@import url('https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Crimson+Pro:wght@300;400;500;600&family=Cormorant+Upright:wght@400;500;600;700&display=swap');`;

const P = {
  parchment: "#f4ead5", parchDark: "#e8dcc4", parchDeep: "#d9ccb0",
  inkDark: "#2c1810", inkMed: "#4a3728", inkLight: "#7a6452", inkFaded: "#a89480",
  sealRed: "#8b2500", sealGold: "#b8860b", sealGoldLight: "#d4a84420",
  correct: "#2d5a1e", correctBg: "#2d5a1e18",
  incorrect: "#8b2500", incorrectBg: "#8b250012",
  shadow: "rgba(44,24,16,0.08)",
};

const paperTexture = `radial-gradient(ellipse at 20% 50%, #f6edd880 0%, transparent 70%),
  radial-gradient(ellipse at 80% 20%, #f0e0c540 0%, transparent 60%),
  radial-gradient(ellipse at 50% 80%, #efe0c830 0%, transparent 50%),
  linear-gradient(180deg, #f5ebd4 0%, #f0e4ca 40%, #ecdcb8 100%)`;

// ═══ BACKGROUND PATTERN ═══
function BgPattern() {
  const col = "rgba(74,55,40,0.045)";
  const col2 = "rgba(74,55,40,0.035)";
  return (
    <div style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",overflow:"hidden"}}>
      <svg width="100%" height="100%" style={{position:"absolute",inset:0}}>
        <defs>
          <pattern id="bgpat" x="0" y="0" width="420" height="520" patternUnits="userSpaceOnUse">
            <g transform="translate(40,40)" stroke={col} fill="none" strokeWidth="0.8">
              <circle cx="0" cy="0" r="28"/><circle cx="0" cy="0" r="18"/>
              <line x1="-32" y1="0" x2="32" y2="0"/><line x1="0" y1="-32" x2="0" y2="32"/>
              <line x1="-22" y1="-22" x2="22" y2="22"/><line x1="22" y1="-22" x2="-22" y2="22"/>
              <circle cx="0" cy="0" r="3" fill={col}/>
            </g>
            <g transform="translate(280,60)" stroke={col} fill="none" strokeWidth="0.7">
              <ellipse cx="0" cy="0" rx="24" ry="14"/><circle cx="0" cy="0" r="8"/><circle cx="0" cy="0" r="3" fill={col}/>
              <line x1="0" y1="-22" x2="0" y2="-30"/><line x1="-10" y1="-20" x2="-14" y2="-28"/>
              <line x1="10" y1="-20" x2="14" y2="-28"/><line x1="-18" y1="-14" x2="-24" y2="-20"/>
              <line x1="18" y1="-14" x2="24" y2="-20"/>
            </g>
            <g transform="translate(170,160)" stroke={col} fill="none" strokeWidth="0.7">
              <ellipse cx="0" cy="0" rx="30" ry="30"/><ellipse cx="0" cy="0" rx="30" ry="12"/>
              <ellipse cx="0" cy="0" rx="12" ry="30"/><ellipse cx="0" cy="0" rx="22" ry="22" transform="rotate(35)"/>
              <circle cx="0" cy="0" r="4" fill={col}/>
              <line x1="0" y1="30" x2="-10" y2="50"/><line x1="0" y1="30" x2="10" y2="50"/>
              <line x1="-12" y1="50" x2="12" y2="50"/>
            </g>
            <g transform="translate(60,280)" stroke={col2} fill="none" strokeWidth="0.7">
              <ellipse cx="0" cy="10" rx="18" ry="24"/><ellipse cx="0" cy="10" rx="12" ry="16"/>
              <line x1="0" y1="-14" x2="0" y2="-50"/><line x1="-5" y1="-50" x2="5" y2="-50"/>
              <line x1="-3" y1="10" x2="3" y2="10"/><circle cx="0" cy="4" r="3"/>
            </g>
            <g transform="translate(340,200) rotate(-30)" stroke={col} fill="none" strokeWidth="0.6">
              <path d="M0,0 Q8,-20 4,-55 Q2,-60 0,-55 Q-2,-60 -4,-55 Q-8,-20 0,0z"/>
              <line x1="0" y1="0" x2="0" y2="35"/><line x1="0" y1="35" x2="-2" y2="40"/>
            </g>
            <g transform="translate(300,350)" stroke={col} fill="none" strokeWidth="0.7">
              <path d="M0,-35 L-28,25 L28,25 Z"/><path d="M0,-35 L-18,10 L18,10 Z" strokeDasharray="2,2"/>
              <circle cx="0" cy="-5" r="6"/><circle cx="0" cy="-5" r="2.5" fill={col}/>
            </g>
            <g transform="translate(60,430)" stroke={col2} fill="none" strokeWidth="0.6">
              <path d="M-12,-30 Q0,-20 12,-15 Q0,-10 -12,0 Q0,10 12,15 Q0,20 -12,30"/>
              <path d="M12,-30 Q0,-20 -12,-15 Q0,-10 12,0 Q0,10 -12,15 Q0,20 12,30"/>
              <line x1="-8" y1="-22" x2="8" y2="-22" strokeWidth="0.4"/>
              <line x1="-10" y1="-8" x2="10" y2="-8" strokeWidth="0.4"/>
              <line x1="-10" y1="8" x2="10" y2="8" strokeWidth="0.4"/>
              <line x1="-8" y1="22" x2="8" y2="22" strokeWidth="0.4"/>
            </g>
            <g transform="translate(200,400)" stroke={col} fill="none" strokeWidth="0.7">
              <path d="M0,-5 Q-20,-10 -30,-2 L-30,22 Q-20,16 0,20 Q20,16 30,22 L30,-2 Q20,-10 0,-5z"/>
              <line x1="0" y1="-5" x2="0" y2="20"/>
              <line x1="-24" y1="4" x2="-6" y2="2" strokeWidth="0.3"/>
              <line x1="-24" y1="8" x2="-6" y2="6" strokeWidth="0.3"/>
              <line x1="-24" y1="12" x2="-6" y2="10" strokeWidth="0.3"/>
              <line x1="6" y1="2" x2="24" y2="4" strokeWidth="0.3"/>
              <line x1="6" y1="6" x2="24" y2="8" strokeWidth="0.3"/>
              <line x1="6" y1="10" x2="24" y2="12" strokeWidth="0.3"/>
            </g>
            <g transform="translate(380,440)" stroke={col2} fill="none" strokeWidth="0.6">
              <path d="M-5,-30 L-5,-10 L-18,20 Q-18,30 0,30 Q18,30 18,20 L5,-10 L5,-30z"/>
              <line x1="-7" y1="-30" x2="7" y2="-30"/>
              <ellipse cx="0" cy="15" rx="10" ry="5" strokeDasharray="1.5,1.5"/>
              <circle cx="-3" cy="20" r="2" fill={col2}/><circle cx="5" cy="18" r="1.5" fill={col2}/>
            </g>
            <text x="140" y="90" fill={col} fontSize="9" fontFamily="'EB Garamond',serif" fontStyle="italic" opacity="0.7">∑ ∞ π φ</text>
            <text x="350" y="130" fill={col2} fontSize="8" fontFamily="'EB Garamond',serif" fontStyle="italic" opacity="0.5">e=mc²</text>
            <text x="20" y="180" fill={col2} fontSize="8" fontFamily="'EB Garamond',serif" fontStyle="italic" opacity="0.5">√−1</text>
            <text x="250" y="270" fill={col2} fontSize="7" fontFamily="'EB Garamond',serif" fontStyle="italic" opacity="0.4">SOLVE ET COAGULA</text>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bgpat)"/>
      </svg>
    </div>
  );
}

// ═══ ORNAMENT ═══
function Ornament({width=200}) {
  return (
    <svg width={width} height="20" viewBox="0 0 200 20" style={{display:"block",margin:"0 auto",opacity:0.35}}>
      <line x1="0" y1="10" x2="70" y2="10" stroke={P.inkLight} strokeWidth="0.5"/>
      <circle cx="80" cy="10" r="2" fill="none" stroke={P.inkLight} strokeWidth="0.5"/>
      <circle cx="100" cy="10" r="3.5" fill="none" stroke={P.inkMed} strokeWidth="0.7"/>
      <circle cx="100" cy="10" r="1.2" fill={P.inkLight}/>
      <circle cx="120" cy="10" r="2" fill="none" stroke={P.inkLight} strokeWidth="0.5"/>
      <line x1="130" y1="10" x2="200" y2="10" stroke={P.inkLight} strokeWidth="0.5"/>
    </svg>
  );
}

function SealIcon({size=48}) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <circle cx="24" cy="24" r="22" fill={P.sealRed} opacity="0.9"/>
      <circle cx="24" cy="24" r="18" fill="none" stroke="#d4a844" strokeWidth="1" opacity="0.6"/>
      <circle cx="24" cy="24" r="14" fill="none" stroke="#d4a844" strokeWidth="0.5" opacity="0.4"/>
      <text x="24" y="28" textAnchor="middle" fill="#d4a844" fontSize="14" fontFamily="'EB Garamond',serif" fontWeight="600" opacity="0.8">K</text>
    </svg>
  );
}

// ═══ COMPONENTS ═══
function Lock({t,onU}){
  return(
    <div style={{position:"absolute",inset:0,borderRadius:3,background:"rgba(244,234,213,0.92)",backdropFilter:"blur(4px)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",zIndex:2,gap:10}}>
      <SealIcon size={56}/>
      <span style={{fontFamily:"'Cormorant Upright',serif",fontSize:19,fontWeight:600,color:P.sealRed,letterSpacing:0.5}}>{t.locked}</span>
      <span style={{color:P.inkLight,fontSize:13,fontFamily:"'Crimson Pro',serif",textAlign:"center",padding:"0 24px",lineHeight:1.5}}>{t.lockedDesc}</span>
      <button onClick={onU} style={{marginTop:6,padding:"10px 28px",borderRadius:3,background:P.sealRed,border:"none",color:"#f4ead5",fontWeight:600,fontFamily:"'EB Garamond',serif",fontSize:15,cursor:"pointer",letterSpacing:0.5,boxShadow:"0 2px 8px rgba(139,37,0,0.3)"}}>{t.unlock}</button>
    </div>
  )
}

function Card({cat,lang,t,pro,onS,onU}){
  const[h,sH]=useState(false);const lk=cat.p&&!pro;
  return(
    <div onMouseEnter={()=>sH(true)} onMouseLeave={()=>sH(false)} onClick={()=>!lk&&onS(cat.id)}
      style={{position:"relative",borderRadius:3,overflow:"hidden",background:P.parchment,border:`1px solid ${P.parchDeep}`,padding:"28px 24px",cursor:lk?"default":"pointer",transition:"all 0.3s",minHeight:150,display:"flex",flexDirection:"column",justifyContent:"space-between",opacity:lk?.65:1,transform:h&&!lk?"translateY(-2px)":"none",boxShadow:h&&!lk?`0 6px 24px ${P.shadow}, inset 0 0 40px rgba(139,69,19,0.04)`:`0 1px 4px ${P.shadow}, inset 0 0 30px rgba(139,69,19,0.03)`}}>
      {lk&&<Lock t={t} onU={onU}/>}
      <div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
          <span style={{fontSize:30}}>{cat.icon}</span>
          <span style={{fontFamily:"'Crimson Pro',serif",fontSize:11,fontWeight:500,letterSpacing:1.5,textTransform:"uppercase",color:cat.p?P.sealRed:P.correct,borderBottom:`1px solid ${cat.p?P.sealRed+"44":P.correct+"44"}`,paddingBottom:2}}>{cat.p?t.premium:t.free}</span>
        </div>
        <h3 style={{fontFamily:"'Cormorant Upright',serif",fontSize:22,fontWeight:600,color:P.inkDark,margin:"0 0 6px"}}>{cat.name[lang]}</h3>
        <p style={{fontFamily:"'Crimson Pro',serif",fontSize:14,color:P.inkLight,margin:0,lineHeight:1.5,fontStyle:"italic"}}>{cat.desc[lang]}</p>
      </div>
      <div style={{marginTop:16,color:P.inkFaded,fontSize:12,fontFamily:"'Crimson Pro',serif",letterSpacing:0.5}}>{cat.q.length} {t.qs}</div>
    </div>
  )
}

function Quiz({cat,lang,t,onF,onB}){
  const[cur,sC]=useState(0);const[sel,sS]=useState(null);const[ans,sA]=useState(false);const[sc,sSc]=useState(0);const[str,sSt]=useState(0);const[bs,sBs]=useState(0);const[anim,sAn]=useState(true);
  const[shuffledQs]=useState(()=>cat.q.map(q=>{const idx=shuffle([0,1,2,3]);const nc=idx.indexOf(q.c);return{...q,o:{fr:idx.map(i=>q.o.fr[i]),en:idx.map(i=>q.o.en[i])},c:nc}}));
  const q=shuffledQs[cur];const last=cur===shuffledQs.length-1;
  useEffect(()=>{sAn(true);const tm=setTimeout(()=>sAn(false),400);return()=>clearTimeout(tm)},[cur]);
  const pick=(i)=>{if(ans)return;sS(i);sA(true);if(i===q.c){const n=str+1;sSc(s=>s+1);sSt(n);if(n>bs)sBs(n)}else sSt(0)};
  const nxt=()=>{if(last)onF(sc,bs);else{sC(c=>c+1);sS(null);sA(false)}};
  const L=["I","II","III","IV"];
  const sty=(i)=>{
    const b={padding:"16px 20px",borderRadius:3,cursor:ans?"default":"pointer",fontFamily:"'EB Garamond',serif",fontSize:16,fontWeight:400,transition:"all 0.3s",textAlign:"left",width:"100%",display:"flex",alignItems:"center",gap:16,letterSpacing:0.2};
    if(!ans)return{...b,background:"transparent",border:`1px solid ${P.parchDeep}`,color:P.inkDark};
    if(i===q.c)return{...b,background:P.correctBg,border:`1px solid ${P.correct}55`,color:P.correct};
    if(i===sel)return{...b,background:P.incorrectBg,border:`1px solid ${P.incorrect}44`,color:P.incorrect};
    return{...b,background:"transparent",border:`1px solid ${P.parchDeep}`,color:P.inkFaded,opacity:.5};
  };
  return(
    <div style={{maxWidth:620,margin:"0 auto",padding:"24px 18px"}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
        <button onClick={onB} style={{background:"none",border:"none",color:P.inkLight,cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:14}}>← {t.back}</button>
        <div style={{display:"flex",gap:20,fontFamily:"'Crimson Pro',serif",fontSize:13}}>
          <span style={{color:P.inkLight}}>{t.score}: <span style={{color:P.sealRed,fontWeight:600}}>{sc}</span></span>
          {str>1&&<span style={{color:P.correct,fontWeight:600}}>🔥 {str}</span>}
        </div>
      </div>
      <div style={{height:2,background:P.parchDeep,borderRadius:1,overflow:"hidden",width:"100%",marginBottom:6}}>
        <div style={{height:"100%",background:`linear-gradient(90deg,${P.sealRed},${P.sealGold})`,width:`${((cur+1)/shuffledQs.length)*100}%`,transition:"width 0.5s ease",borderRadius:1}}/>
      </div>
      <div style={{marginBottom:28,fontFamily:"'Crimson Pro',serif",fontSize:13,color:P.inkFaded,letterSpacing:0.5}}>
        {t.question} {cur+1} {t.of} {shuffledQs.length}
      </div>
      <div style={{opacity:anim?0:1,transform:anim?"translateY(10px)":"none",transition:"all 0.4s ease"}}>
        <h2 style={{fontFamily:"'EB Garamond',serif",fontSize:22,fontWeight:500,color:P.inkDark,margin:"0 0 8px",lineHeight:1.5,fontStyle:"italic"}}>{q.q[lang]}</h2>
        <Ornament width={160}/>
        <div style={{display:"flex",flexDirection:"column",gap:10,marginTop:20}}>
          {q.o[lang].map((o,i)=>(
            <button key={i} onClick={()=>pick(i)} style={sty(i)}>
              <span style={{width:32,height:32,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:600,flexShrink:0,border:`1px solid ${ans&&i===q.c?P.correct:ans&&i===sel?P.incorrect:P.parchDeep}`,color:"inherit",fontFamily:"'Crimson Pro',serif"}}>{L[i]}</span>
              <span>{o}</span>
            </button>
          ))}
        </div>
        {ans&&<div style={{marginTop:22,padding:"18px 20px",borderRadius:3,background:sel===q.c?P.correctBg:P.incorrectBg,borderLeft:`3px solid ${sel===q.c?P.correct:P.incorrect}`}}>
          <div style={{fontFamily:"'Cormorant Upright',serif",fontSize:16,fontWeight:600,color:sel===q.c?P.correct:P.incorrect,marginBottom:6}}>{sel===q.c?t.correct:t.incorrect}</div>
          {sel!==q.c&&<div style={{fontFamily:"'Crimson Pro',serif",fontSize:14,color:P.inkLight,marginBottom:4}}>{t.theAnswer} <strong style={{color:P.inkDark}}>{q.o[lang][q.c]}</strong></div>}
          <div style={{fontFamily:"'EB Garamond',serif",fontSize:15,color:P.inkMed,lineHeight:1.6,fontStyle:"italic"}}>{q.e[lang]}</div>
        </div>}
        {ans&&<button onClick={nxt} style={{marginTop:20,width:"100%",padding:16,borderRadius:3,border:"none",cursor:"pointer",background:P.sealRed,color:"#f4ead5",fontFamily:"'Cormorant Upright',serif",fontSize:17,fontWeight:600,letterSpacing:0.8,boxShadow:"0 2px 10px rgba(139,37,0,0.25)"}}>{last?t.finish:t.next}</button>}
      </div>
    </div>
  )
}

function Results({cat,lang,t,sc,bs,onR,onH}){
  const tot=cat.q.length;const pct=Math.round((sc/tot)*100);
  const msg=pct===100?t.perfect:pct>=60?t.great:pct>=40?t.keepGoing:t.tryAgain;
  return(
    <div style={{maxWidth:460,margin:"0 auto",padding:"50px 18px",textAlign:"center"}}>
      <SealIcon size={80}/>
      <h2 style={{fontFamily:"'Cormorant Upright',serif",fontSize:28,fontWeight:700,color:P.inkDark,margin:"20px 0 6px"}}>{msg}</h2>
      <p style={{fontFamily:"'EB Garamond',serif",fontSize:16,color:P.inkLight,margin:"0 0 8px",fontStyle:"italic"}}>{cat.name[lang]}</p>
      <Ornament width={140}/>
      <div style={{margin:"28px 0 36px"}}>
        <div style={{fontFamily:"'Cormorant Upright',serif",fontSize:52,fontWeight:700,color:P.sealRed}}>{sc}<span style={{fontSize:24,color:P.inkFaded}}>/{tot}</span></div>
        <div style={{fontFamily:"'Crimson Pro',serif",fontSize:12,color:P.inkFaded,textTransform:"uppercase",letterSpacing:2}}>{t.score}</div>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        <button onClick={onR} style={{padding:16,borderRadius:3,border:"none",cursor:"pointer",background:P.sealRed,color:"#f4ead5",fontFamily:"'Cormorant Upright',serif",fontSize:16,fontWeight:600,letterSpacing:0.5,boxShadow:"0 2px 10px rgba(139,37,0,0.2)"}}>{t.playAgain}</button>
        <button onClick={onH} style={{padding:16,borderRadius:3,cursor:"pointer",background:"transparent",border:`1px solid ${P.parchDeep}`,color:P.inkLight,fontFamily:"'Crimson Pro',serif",fontSize:15}}>{t.chooseAnother}</button>
      </div>
    </div>
  )
}

// ═══ LOADING SCREEN ═══
function LoadingScreen({t}) {
  return (
    <div style={{minHeight:"100vh",background:paperTexture,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:20}}>
      <SealIcon size={72}/>
      <p style={{fontFamily:"'EB Garamond',serif",fontSize:18,color:P.inkLight,fontStyle:"italic"}}>{t.loading}</p>
    </div>
  );
}

// ═══ MAIN ═══
export default function Kultura(){
  const[lang,sL]=useState("fr");
  const[scr,sS]=useState("home");
  const[sel,sSl]=useState(null);
  const[pro,sP]=useState(false);
  const[fs,sFs]=useState(0);
  const[fst,sFst]=useState(0);
  const[modal,sM]=useState(false);
  const[CAT,setCAT]=useState(null);
  const[loading,setLoading]=useState(true);
  const[error,setError]=useState(false);

  // Fallback data for when Supabase is unreachable (sandbox/offline)
  const FALLBACK = [
    { id:"history", icon:"🏛️", p:false, name:{fr:"Histoire générale",en:"World History"}, desc:{fr:"Des pharaons aux révolutions",en:"From pharaohs to revolutions"}, q:[
      {type:"text",q:{fr:"En quelle année la Bastille a-t-elle été prise ?",en:"In what year was the Bastille stormed?"},o:{fr:["1789","1776","1804","1792"],en:["1789","1776","1804","1792"]},c:0,e:{fr:"Le 14 juillet 1789.",en:"July 14, 1789."}},
      {type:"text",q:{fr:"Qui a fondé l'Empire mongol ?",en:"Who founded the Mongol Empire?"},o:{fr:["Gengis Khan","Kubilai Khan","Tamerlan","Attila"],en:["Genghis Khan","Kublai Khan","Tamerlane","Attila"]},c:0,e:{fr:"Gengis Khan (c. 1162–1227).",en:"Genghis Khan (c. 1162–1227)."}},
      {type:"text",q:{fr:"Quel empire africain était le plus riche du XIVe siècle ?",en:"Which African empire was wealthiest in the 14th century?"},o:{fr:["L'Empire du Mali","L'Empire Songhaï","Le Royaume du Kongo","L'Empire Éthiopien"],en:["The Mali Empire","The Songhai Empire","The Kingdom of Kongo","The Ethiopian Empire"]},c:0,e:{fr:"Sous Mansa Moussa.",en:"Under Mansa Musa."}},
      {type:"text",q:{fr:"Quel pharaon est associé au premier monothéisme ?",en:"Which pharaoh is linked to the first monotheism?"},o:{fr:["Akhenaton","Ramsès II","Toutankhamon","Khéops"],en:["Akhenaten","Ramesses II","Tutankhamun","Khufu"]},c:0,e:{fr:"Culte exclusif d'Aton, ~1350 av. J.-C.",en:"Exclusive worship of Aten, ~1350 BCE."}},
      {type:"text",q:{fr:"Quelle conférence a divisé l'Afrique ?",en:"Which conference divided Africa?"},o:{fr:["Berlin (1884)","Vienne (1815)","Yalta (1945)","Tordesillas (1494)"],en:["Berlin (1884)","Vienna (1815)","Yalta (1945)","Tordesillas (1494)"]},c:0,e:{fr:"Sans représentant africain.",en:"Without African representatives."}},
    ]},
    { id:"geography", icon:"🌍", p:false, name:{fr:"Géographie & Civilisations",en:"Geography & Civilizations"}, desc:{fr:"Capitales, routes commerciales",en:"Capitals, trade routes"}, q:[
      {type:"text",q:{fr:"Quel pays a le plus de fuseaux horaires ?",en:"Most time zones?"},o:{fr:["La France","La Russie","Les États-Unis","Le Royaume-Uni"],en:["France","Russia","United States","United Kingdom"]},c:0,e:{fr:"12 fuseaux (outre-mer).",en:"12 time zones (overseas)."}},
      {type:"text",q:{fr:"Plus grand désert du monde ?",en:"Largest desert?"},o:{fr:["L'Antarctique","Le Sahara","L'Arabie","Le Gobi"],en:["Antarctica","The Sahara","Arabia","The Gobi"]},c:0,e:{fr:"Antarctique = 14M km².",en:"Antarctica = 14M km²."}},
      {type:"text",q:{fr:"Qui a fondé Tombouctou ?",en:"Who founded Timbuktu?"},o:{fr:["L'Empire du Mali","L'Empire Songhaï","L'Empire du Ghana","Les Touaregs"],en:["Mali Empire","Songhai Empire","Ghana Empire","Tuareg"]},c:0,e:{fr:"Université de Sankoré, XIVe siècle.",en:"University of Sankore, 14th century."}},
      {type:"text",q:{fr:"Route Chine–Méditerranée ?",en:"China–Mediterranean route?"},o:{fr:["La Route de la Soie","La Route des Épices","La Route de l'Ambre","La Route de l'Encens"],en:["Silk Road","Spice Route","Amber Road","Incense Route"]},c:0,e:{fr:"Soie, épices, idées, religions.",en:"Silk, spices, ideas, religions."}},
      {type:"text",q:{fr:"Pays africain jamais colonisé ?",en:"African country never colonized?"},o:{fr:["L'Éthiopie","Le Liberia","Le Ghana","Le Maroc"],en:["Ethiopia","Liberia","Ghana","Morocco"]},c:0,e:{fr:"Victoire d'Adoua, 1896.",en:"Victory at Adwa, 1896."}},
    ]},
    { id:"science", icon:"🔬", p:false, name:{fr:"Sciences & Découvertes",en:"Science & Discovery"}, desc:{fr:"Physique, biologie, astronomie",en:"Physics, biology, astronomy"}, q:[
      {type:"text",q:{fr:"Père de l'optique ?",en:"Father of optics?"},o:{fr:["Ibn al-Haytham","Al-Khwarizmi","Avicenne","Al-Biruni"],en:["Ibn al-Haytham","Al-Khwarizmi","Avicenna","Al-Biruni"]},c:0,e:{fr:"965–1040.",en:"965–1040."}},
      {type:"text",q:{fr:"Inventeur de l'algorithme ?",en:"Algorithm inventor?"},o:{fr:["Al-Khwarizmi","Euclide","Ada Lovelace","Turing"],en:["Al-Khwarizmi","Euclid","Ada Lovelace","Turing"]},c:0,e:{fr:"IXe siècle.",en:"9th century."}},
      {type:"text",q:{fr:"Incomplétude des systèmes formels ?",en:"Incompleteness of formal systems?"},o:{fr:["Kurt Gödel","Hilbert","Russell","Cantor"],en:["Kurt Gödel","Hilbert","Russell","Cantor"]},c:0,e:{fr:"1931.",en:"1931."}},
      {type:"text",q:{fr:"Molécule de l'information génétique ?",en:"Genetic information molecule?"},o:{fr:["L'ADN","L'ARN","L'ATP","Les protéines"],en:["DNA","RNA","ATP","Proteins"]},c:0,e:{fr:"Double hélice.",en:"Double helix."}},
      {type:"text",q:{fr:"Zéro absolu ?",en:"Absolute zero?"},o:{fr:["-273,15°C","0°C","-100°C","-460°C"],en:["-273.15°C","0°C","-100°C","-460°C"]},c:0,e:{fr:"0 Kelvin.",en:"0 Kelvin."}},
    ]},
    { id:"arts", icon:"🎵", p:false, name:{fr:"Musique & Arts",en:"Music & Arts"}, desc:{fr:"Mouvements, styles, chefs-d'œuvre",en:"Movements, styles, masterpieces"}, q:[
      {type:"text",q:{fr:"Roi de la musique arabe ?",en:"King of Arab music?"},o:{fr:["Le oud","Le qanun","Le nay","Le rebab"],en:["The oud","The qanun","The ney","The rebab"]},c:0,e:{fr:"Ancêtre du luth.",en:"Ancestor of the lute."}},
      {type:"text",q:{fr:"Satie a préfiguré ?",en:"Satie prefigured?"},o:{fr:["L'ambient","Le jazz","Le rock progressif","La musique sérielle"],en:["Ambient","Jazz","Progressive rock","Serial music"]},c:0,e:{fr:"Gymnopédies (1888).",en:"Gymnopédies (1888)."}},
      {type:"text",q:{fr:"L'Astre de l'Orient ?",en:"Star of the East?"},o:{fr:["Oum Kalthoum","Fairuz","Asmahan","Warda"],en:["Umm Kulthum","Fairuz","Asmahan","Warda"]},c:0,e:{fr:"50 ans de domination.",en:"50 years of dominance."}},
      {type:"text",q:{fr:"Émeute en 1913 ?",en:"1913 riot?"},o:{fr:["Stravinsky","Tchaïkovski","Rachmaninov","Chostakovitch"],en:["Stravinsky","Tchaikovsky","Rachmaninoff","Shostakovich"]},c:0,e:{fr:"Le Sacre du Printemps.",en:"The Rite of Spring."}},
      {type:"text",q:{fr:"Genre de Cesária Évora ?",en:"Cesária Évora's genre?"},o:{fr:["La Morna","Le Fado","Le Samba","Le Zouk"],en:["Morna","Fado","Samba","Zouk"]},c:0,e:{fr:"Sodade.",en:"Sodade."}},
    ]},
    { id:"secret_societies", icon:"🔺", p:true, name:{fr:"Sociétés secrètes & Pouvoir",en:"Secret Societies & Power"}, desc:{fr:"Francs-maçons, Skull & Bones",en:"Freemasons, Skull & Bones"}, q:[
      {type:"text",q:{fr:"Fondateur des Illuminati ?",en:"Illuminati founder?"},o:{fr:["Adam Weishaupt","Albert Pike","Crowley","Bacon"],en:["Adam Weishaupt","Albert Pike","Crowley","Bacon"]},c:0,e:{fr:"1er mai 1776.",en:"May 1, 1776."}},
      {type:"text",q:{fr:"Loge P2 scandale ?",en:"P2 Lodge scandal?"},o:{fr:["La loge P2","Le Grand Orient","Alpina","Carbonari"],en:["Lodge P2","Grand Orient","Alpina","Carbonari"]},c:0,e:{fr:"Liste de Gelli, 1981.",en:"Gelli's list, 1981."}},
      {type:"text",q:{fr:"Réunion secrète depuis 1954 ?",en:"Secret meetings since 1954?"},o:{fr:["Le Bilderberg","La Trilatérale","Le Club de Rome","Davos"],en:["Bilderberg","Trilateral","Club of Rome","Davos"]},c:0,e:{fr:"Pays-Bas.",en:"Netherlands."}},
      {type:"text",q:{fr:"Complexe militaro-industriel ?",en:"Military-industrial complex?"},o:{fr:["Eisenhower","Kennedy","Truman","Nixon"],en:["Eisenhower","Kennedy","Truman","Nixon"]},c:0,e:{fr:"17 janvier 1961.",en:"January 17, 1961."}},
      {type:"text",q:{fr:"Bohemian Grove ?",en:"Bohemian Grove?"},o:{fr:["Cremation of Care","Solstice","Minerve","Aube"],en:["Cremation of Care","Solstice","Minerva","Dawn"]},c:0,e:{fr:"Hibou géant de pierre.",en:"Giant stone owl."}},
    ]},
    { id:"conspiracies", icon:"🐍", p:true, name:{fr:"Conspirations documentées",en:"Documented Conspiracies"}, desc:{fr:"MKUltra, Gladio, COINTELPRO",en:"MKUltra, Gladio, COINTELPRO"}, q:[
      {type:"text",q:{fr:"Programme CIA + LSD ?",en:"CIA + LSD program?"},o:{fr:["MKUltra","Mockingbird","Artichoke","Monarch"],en:["MKUltra","Mockingbird","Artichoke","Monarch"]},c:0,e:{fr:"1953–1973.",en:"1953–1973."}},
      {type:"text",q:{fr:"Réseau OTAN secret ?",en:"Secret NATO network?"},o:{fr:["Gladio","Condor","Phoenix","Eclipse"],en:["Gladio","Condor","Phoenix","Eclipse"]},c:0,e:{fr:"Révélé par Andreotti, 1990.",en:"Revealed by Andreotti, 1990."}},
      {type:"text",q:{fr:"Faux drapeaux Cuba ?",en:"False flags Cuba?"},o:{fr:["Northwoods","Baie des Cochons","Mongoose","Zapata"],en:["Northwoods","Bay of Pigs","Mongoose","Zapata"]},c:0,e:{fr:"Rejeté par Kennedy, 1962.",en:"Rejected by Kennedy, 1962."}},
      {type:"text",q:{fr:"Journaliste CIA + crack ?",en:"Journalist CIA + crack?"},o:{fr:["Gary Webb","Hastings","Casolaro","Breitbart"],en:["Gary Webb","Hastings","Casolaro","Breitbart"]},c:0,e:{fr:"Dark Alliance (1996).",en:"Dark Alliance (1996)."}},
      {type:"text",q:{fr:"Surveillance géants tech ?",en:"Tech giant surveillance?"},o:{fr:["PRISM","XKeyscore","Tempora","Boundless Informant"],en:["PRISM","XKeyscore","Tempora","Boundless Informant"]},c:0,e:{fr:"Snowden, 2013.",en:"Snowden, 2013."}},
    ]},
    { id:"hermetism", icon:"⚗️", p:true, name:{fr:"Hermétisme & Traditions initiatiques",en:"Hermeticism & Initiatic Traditions"}, desc:{fr:"Hermès, Kabbale, alchimie, soufisme",en:"Hermes, Kabbalah, alchemy, Sufism"}, q:[
      {type:"text",q:{fr:"Ce qui est en haut… ?",en:"As above, so below?"},o:{fr:["La Table d'Émeraude","Corpus Hermeticum","Le Kybalion","L'Asclepius"],en:["Emerald Tablet","Corpus Hermeticum","The Kybalion","Asclepius"]},c:0,e:{fr:"Texte fondateur.",en:"Foundational text."}},
      {type:"text",q:{fr:"Extinction de l'ego soufi ?",en:"Sufi ego extinction?"},o:{fr:["Le Fanā'","Le Dhikr","Le Wird","La Baraka"],en:["Fana","Dhikr","Wird","Baraka"]},c:0,e:{fr:"Al-Hallaj, 922.",en:"Al-Hallaj, 922."}},
      {type:"text",q:{fr:"Stades alchimiques ?",en:"Alchemical stages?"},o:{fr:["Nigredo, Albedo, Rubedo","Rubedo, Nigredo, Albedo","Albedo, Rubedo, Nigredo","Citrinitas, Nigredo, Rubedo"],en:["Nigredo, Albedo, Rubedo","Rubedo, Nigredo, Albedo","Albedo, Rubedo, Nigredo","Citrinitas, Nigredo, Rubedo"]},c:0,e:{fr:"Noir, Blanc, Rouge.",en:"Black, White, Red."}},
      {type:"text",q:{fr:"Auteur du Masnavi ?",en:"Masnavi author?"},o:{fr:["Rûmî","Hafez","Omar Khayyam","Attar"],en:["Rumi","Hafez","Omar Khayyam","Attar"]},c:0,e:{fr:"+25 000 vers.",en:"25,000+ verses."}},
      {type:"text",q:{fr:"Traditionalisme intégral ?",en:"Integral traditionalism?"},o:{fr:["René Guénon","Corbin","Massignon","Schuon"],en:["René Guénon","Corbin","Massignon","Schuon"]},c:0,e:{fr:"Tradition Primordiale.",en:"Primordial Tradition."}},
    ]},
    { id:"hidden_history", icon:"📜", p:true, name:{fr:"Histoire cachée",en:"Hidden History"}, desc:{fr:"Savoirs effacés, lignées de connaissance",en:"Erased knowledge, lineages"}, q:[
      {type:"text",q:{fr:"400 000 rouleaux ?",en:"400,000 scrolls?"},o:{fr:["Alexandrie","Pergame","Ninive","Constantinople"],en:["Alexandria","Pergamon","Nineveh","Constantinople"]},c:0,e:{fr:"Plus grande perte intellectuelle.",en:"Greatest intellectual loss."}},
      {type:"text",q:{fr:"Premier ordinateur analogique ?",en:"First analog computer?"},o:{fr:["Anticythère","Astrolabe","Héron","Su Song"],en:["Antikythera","Astrolabe","Hero","Su Song"]},c:0,e:{fr:"IIe siècle av. J.-C.",en:"2nd century BCE."}},
      {type:"text",q:{fr:"Brûlé en 1600 ?",en:"Burned in 1600?"},o:{fr:["Giordano Bruno","Galilée","Copernic","Servet"],en:["Giordano Bruno","Galileo","Copernicus","Servetus"]},c:0,e:{fr:"Mondes multiples.",en:"Multiple worlds."}},
      {type:"text",q:{fr:"Savoir tacite ?",en:"Tacit knowledge?"},o:{fr:["Polanyi","Empirique","A priori","Procédural"],en:["Polanyi","Empirical","A priori","Procedural"]},c:0,e:{fr:"'Nous savons plus que ce que nous pouvons dire.'",en:"'We know more than we can tell.'"}},
      {type:"text",q:{fr:"Société scientifique secrète de Bacon ?",en:"Bacon's secret scientific society?"},o:{fr:["La Nouvelle Atlantide","Novum Organum","Instauratio Magna","Les Essais"],en:["New Atlantis","Novum Organum","Instauratio Magna","The Essays"]},c:0,e:{fr:"Maison de Salomon.",en:"Solomon's House."}},
    ]},
    { id:"sacred_music", icon:"🎼", p:true, name:{fr:"Musique sacrée & Transmission",en:"Sacred Music & Transmission"}, desc:{fr:"Micro-intervalles, maqâm",en:"Micro-intervals, maqam"}, q:[
      {type:"text",q:{fr:"Traité d'Al-Fārābī ?",en:"Al-Fārābī's treatise?"},o:{fr:["Kitāb al-Mūsīqā al-Kabīr","Kitāb al-Adwār","Risāla fī al-Mūsīqā","Kitāb al-Nagham"],en:["Kitāb al-Mūsīqā al-Kabīr","Kitāb al-Adwār","Risāla fī al-Mūsīqā","Kitāb al-Nagham"]},c:0,e:{fr:"Micro-intervalles.",en:"Micro-intervals."}},
      {type:"text",q:{fr:"Sons résultants ?",en:"Resultant tones?"},o:{fr:["Tons de Tartini","Écho","Doppler","Résonance"],en:["Tartini tones","Echo","Doppler","Resonance"]},c:0,e:{fr:"Musique microtonale.",en:"Microtonal music."}},
      {type:"text",q:{fr:"Tempérament occidental ?",en:"Western temperament?"},o:{fr:["Égal 12 tons","Mésotonique","Intonation juste","Werckmeister"],en:["12-tone equal","Meantone","Just intonation","Werckmeister"]},c:0,e:{fr:"XVIIIe siècle.",en:"18th century."}},
      {type:"text",q:{fr:"Extase musicale arabe ?",en:"Arab musical ecstasy?"},o:{fr:["Le tarab","Le wajd","Le nashīd","Le samā'"],en:["Tarab","Wajd","Nashid","Sama"]},c:0,e:{fr:"Communion musicien-auditeur.",en:"Musician-listener communion."}},
      {type:"text",q:{fr:"Musique et cosmos ?",en:"Music and cosmos?"},o:{fr:["Musique des Sphères","Nombre d'Or","Quadrature","Harmonie Préétablie"],en:["Music of the Spheres","Golden Ratio","Squaring the Circle","Pre-established Harmony"]},c:0,e:{fr:"Pythagore.",en:"Pythagoras."}},
    ]},
  ];

  // Load data from Supabase on mount, fallback to local data
  useEffect(()=>{
    async function load(){
      try {
        setLoading(true); setError(false);
        const [cats, qs] = await Promise.all([
          sbFetch("categories"),
          sbFetch("questions", "*", "&published=eq.true")
        ]);
        if(!Array.isArray(cats)||!Array.isArray(qs)||cats.length===0) throw new Error("Invalid data");
        setCAT(transformData(cats, qs));
      } catch(e) {
        console.warn("Supabase unavailable, using fallback data:", e.message);
        setCAT(FALLBACK);
      } finally {
        setLoading(false);
      }
    }
    load();
  },[]);

  const t=T[lang];

  if(loading) return <LoadingScreen t={t}/>;
  if(error||!CAT) return (
    <div style={{minHeight:"100vh",background:paperTexture,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:16}}>
      <SealIcon size={64}/>
      <p style={{fontFamily:"'EB Garamond',serif",fontSize:18,color:P.incorrect}}>{t.error}</p>
      <button onClick={()=>window.location.reload()} style={{padding:"10px 28px",borderRadius:3,background:P.sealRed,border:"none",color:"#f4ead5",fontFamily:"'EB Garamond',serif",fontSize:15,cursor:"pointer"}}>{t.retry}</button>
    </div>
  );

  const cat=CAT.find(c=>c.id===sel);
  const free=CAT.filter(c=>!c.p);
  const prem=CAT.filter(c=>c.p);

  return(
    <div style={{minHeight:"100vh",background:paperTexture,color:P.inkDark,position:"relative"}}>
      <BgPattern/>
      <style>{fonts}{`
        *{box-sizing:border-box;margin:0;padding:0}
        button:hover{filter:brightness(1.05)}
        button:active{transform:scale(0.98)}
        ::selection{background:${P.sealGold}40;color:${P.inkDark}}
        ::-webkit-scrollbar{width:8px}
        ::-webkit-scrollbar-track{background:${P.parchDark}}
        ::-webkit-scrollbar-thumb{background:${P.parchDeep};border-radius:4px}
      `}</style>

      {modal&&<div style={{position:"fixed",inset:0,zIndex:100,background:"rgba(44,24,16,0.5)",backdropFilter:"blur(8px)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}} onClick={()=>sM(false)}>
        <div onClick={e=>e.stopPropagation()} style={{background:P.parchment,borderRadius:3,padding:"36px 32px",maxWidth:380,width:"100%",textAlign:"center",border:`1px solid ${P.parchDeep}`,boxShadow:`0 8px 40px rgba(44,24,16,0.2), inset 0 0 60px rgba(139,69,19,0.04)`}}>
          <SealIcon size={64}/>
          <h3 style={{fontFamily:"'Cormorant Upright',serif",fontSize:26,fontWeight:700,color:P.sealRed,margin:"16px 0 8px"}}>Kultura Premium</h3>
          <Ornament width={120}/>
          <p style={{fontFamily:"'EB Garamond',serif",fontSize:15,color:P.inkLight,margin:"14px 0 24px",lineHeight:1.7,fontStyle:"italic"}}>{t.premDesc}</p>
          <button onClick={()=>{sP(true);sM(false)}} style={{width:"100%",padding:16,borderRadius:3,border:"none",cursor:"pointer",fontSize:16,fontWeight:600,background:P.sealRed,color:"#f4ead5",fontFamily:"'Cormorant Upright',serif",marginBottom:12,letterSpacing:0.5,boxShadow:"0 2px 12px rgba(139,37,0,0.3)"}}>{t.unlockFull}</button>
          <button onClick={()=>sM(false)} style={{background:"none",border:"none",color:P.inkFaded,cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:14}}>{t.back}</button>
        </div>
      </div>}

      <header style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"18px 22px",borderBottom:`1px solid ${P.parchDeep}`,position:"relative",zIndex:1,background:P.parchment+"dd"}}>
        <div onClick={()=>{sS("home");sSl(null)}} style={{cursor:"pointer",display:"flex",alignItems:"baseline",gap:8}}>
          <h1 style={{fontFamily:"'Cormorant Upright',serif",fontSize:28,fontWeight:700,color:P.sealRed,letterSpacing:1}}>K</h1>
          <span style={{fontFamily:"'EB Garamond',serif",fontSize:18,color:P.inkLight,fontStyle:"italic"}}>Kultura</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          {pro&&<span style={{fontFamily:"'Crimson Pro',serif",fontSize:11,fontWeight:500,letterSpacing:1.5,textTransform:"uppercase",color:P.sealRed,borderBottom:`1px solid ${P.sealRed}44`,paddingBottom:2}}>Initié</span>}
          <div style={{display:"flex",borderRadius:3,overflow:"hidden",border:`1px solid ${P.parchDeep}`}}>
            {["fr","en"].map(l=><button key={l} onClick={()=>sL(l)} style={{padding:"5px 14px",border:"none",cursor:"pointer",background:lang===l?P.parchDark:"transparent",color:lang===l?P.inkDark:P.inkFaded,fontFamily:"'Crimson Pro',serif",fontSize:13,fontWeight:lang===l?600:400,textTransform:"uppercase",letterSpacing:1}}>{l}</button>)}
          </div>
        </div>
      </header>

      {scr==="home"&&<div style={{maxWidth:760,margin:"0 auto",padding:"36px 18px"}}>
        <div style={{textAlign:"center",marginBottom:12}}>
          <h2 style={{fontFamily:"'Cormorant Upright',serif",fontSize:32,fontWeight:700,color:P.inkDark,letterSpacing:0.5}}>{t.tagline}</h2>
        </div>
        <Ornament width={200}/>

        <div style={{marginTop:36,marginBottom:10,fontFamily:"'Crimson Pro',serif",fontSize:11,fontWeight:500,textTransform:"uppercase",letterSpacing:2.5,color:P.inkFaded}}>{t.freeS}</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:16,marginBottom:40}}>
          {free.map(c=><Card key={c.id} cat={c} lang={lang} t={t} pro={pro} onS={id=>{sSl(id);sS("quiz")}} onU={()=>sM(true)}/>)}
        </div>

        <div style={{marginBottom:10,fontFamily:"'Crimson Pro',serif",fontSize:11,fontWeight:500,textTransform:"uppercase",letterSpacing:2.5,color:P.sealRed}}>{t.premS}</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:16}}>
          {prem.map(c=><Card key={c.id} cat={c} lang={lang} t={t} pro={pro} onS={id=>{sSl(id);sS("quiz")}} onU={()=>sM(true)}/>)}
        </div>
      </div>}

      {scr==="quiz"&&cat&&<Quiz cat={cat} lang={lang} t={t} onF={(s,b)=>{sFs(s);sFst(b);sS("results")}} onB={()=>{sS("home");sSl(null)}}/>}
      {scr==="results"&&cat&&<Results cat={cat} lang={lang} t={t} sc={fs} bs={fst} onR={()=>sS("quiz")} onH={()=>{sS("home");sSl(null)}}/>}
    </div>
  )
}
