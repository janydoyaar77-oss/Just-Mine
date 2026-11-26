// Roman Urdu ke mukhtalif spellings ko aik jaisa banata hai
const SAME = {
  kesi:'kaisi',kaisy:'kaise',kese:'kaise',kesay:'kaise',kaisay:'kaise',kia:'kya',kiya:'kya',
  thik:'theek',tek:'theek',thk:'theek',teek:'theek',
  hy:'hai',he:'hai',h:'hai',hon:'hun',hu:'hun',hoon:'hun',
  ma:'main',mein:'main',mn:'main',me:'main',
  ap:'aap',kr:'kar',rha:'raha',rhi:'rahi',rhe:'rahe',nai:'nahi',nhi:'nahi',ni:'nahi',
  nam:'naam',hal:'haal',acha:'achha',accha:'achha',tm:'tum',liya:'lia',pta:'pata',kyu:'kyun'
};
// Mic Hindi script mein likhta hai: aam alfaz ko Roman banao
const HINDI={};
('सलाम:salam अस्सलाम:assalam वालेकुम:walaikum हेलो:hello हैलो:hello हाय:hi ठीक:theek हो:ho कैसी:kaisi कैसे:kaise क्या:kya हाल:haal है:hai हैं:hain '+
'मैं:main में:main हूं:hun अच्छा:achha अच्छी:achhi अल्हम्दुलिल्लाह:alhamdulillah भी:bhi नहीं:nahi लग:lag रहा:raha रही:rahi उदास:udas परेशान:pareshan दिल:dil मूड:mood ऑफ:off टेंशन:tension '+
'कर:kar तुम:tum तुम्हारा:tumhara आपका:apka आप:aap नाम:naam कौन:kon मेरा:mera पता:pata खाना:khana खाया:khaya खा:kha लिया:lia भूख:bhook गुड:good गुड्ड:good मॉर्निंग:morning नाइट:night सुबह:subah बखैर:bakhair शब:shab '+
'सोने:sone लगा:laga सो:so नींद:neend आ:aa याद:yaad मिस:miss यू:you लव:love प्यार:pyar करता:karta मोहब्बत:mohabbat बोर:bor बोरियत:boriyat जोक:joke सुनाओ:sunao कोई:koi लतीफा:lateefa कहां:kahan से:se रहती:rehti उम्र:umar कितनी:kitni '+
'असली:asli रियल:real इंसान:insan रोबोट:robot शुक्रिया:shukriya थैंक:thank थैंक्स:thanks सॉरी:sorry माफ:maaf नाराज:naraz गुस्सा:gussa बाय:bye अल्लाह:allah हाफिज:hafiz खुदा:khuda ओके:ok हम्म:hmm हां:haan '+
'मरना:marna चाहता:chahta चाहती:chahti खुदकुशी:khudkushi सुसाइड:suicide जीना:jeena जान:jan दे:de दूं:dun बिजी:busy हो:ho').split(' ').forEach(x=>{const [h,r]=x.split(':');HINDI[h]=r});
function words(s){
  return String(s).normalize('NFD').replace(/़/g,'').replace(/ँ/g,'ं').toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s]/gu,' ').split(/\s+/).filter(Boolean)
    .map(w=>HINDI[w]||w).map(w=>SAME[w]||w).map(w=>{const x=w.replace(/(.)\1{2,}/g,'$1');return SAME[x]||x;});
}
// Pattern ke saare alfaz message mein hon to score milta hai; lamba jawab-pattern jeet-ta hai
function score(input,pattern){
  const p=words(pattern); if(!p.length) return 0;
  if(!p.every(w=>input.includes(w))) return 0;
  // chhota pattern lambe jumlay mein ittefaq se match na ho
  if(p.length===1 && input.length>4) return 0.5;
  return p.length + p.length/input.length;
}
// waqt, tareekh aur aasan hisab
function extra(text,input){
  const has=(...w)=>w.some(x=>input.includes(words(x)[0]));
  const now=new Date();
  const m=String(text).match(/(\d+(?:\.\d+)?)\s*([-+*x×÷\/]|plus|minus|jama|zarb|taqseem)\s*(\d+(?:\.\d+)?)/i);
  if(m){const a=+m[1],b=+m[3],o=m[2].toLowerCase();
    const v=/^(\+|plus|jama)$/.test(o)?a+b:/^(-|minus)$/.test(o)?a-b:/^(\*|x|×|zarb)$/.test(o)?a*b:b?a/b:null;
    return v===null?[['Sifar par taqseem nahi hota.','सिफ़र पर तक़सीम नहीं होता।']]:[['Jawab hai '+ +v.toFixed(4),'जवाब है '+ +v.toFixed(4)]]}
  if(has('time','baje','baja','waqt','टाइम','बजे','वक्त') && has('kya','kitne','kitna','क्या','कितने')){
    const t=(now.getHours()%12||12)+':'+String(now.getMinutes()).padStart(2,'0');return [['Abhi '+t+' baje hain.','अभी '+t+' बजे हैं।']]}
  if(has('tareekh','date','तारीख') ){const d=now.getDate()+'/'+(now.getMonth()+1)+'/'+now.getFullYear();return [['Aaj '+d+' hai.','आज '+d+' है।']]}
  if(has('din','दिन') && has('kaunsa','kaun','कौन')){const i=now.getDay();
    return [['Aaj '+['Itwar','Peer','Mangal','Budh','Jumerat','Jumma','Hafta'][i]+' hai.','आज '+['इतवार','पीर','मंगल','बुध','जुमेरात','जुम्मा','हफ़्ता'][i]+' है।']]}
  return null;
}
function findReply(text,custom,fallback){
  const input=words(text); let best=null,top=0;
  // fikar wali baat hamesha pehle
  if(REPLIES[0].p.split('|').some(p=>words(p).every(w=>input.includes(w)))) return REPLIES[0].r[0];
  for(const c of custom){           // aap ke sikhaye jawab pehle
    const s=score(input,c.q); if(s>=1 && s+100>top){top=s+100;best=[[c.a,'']];}
  }
  for(const g of REPLIES) for(const p of g.p.split('|')){
    // "theek nahi" ko "theek" na samjho
    const q=words(p);
    if(input.includes('nahi') && !q.includes('nahi') && (q.includes('theek')||q.includes('achha'))) continue;
    const s=score(input,p); if(s>top){top=s;best=g.r;}
  }
  let list=(top>=1&&best)?best:null;
  if(!list) list=extra(text,input);
  if(!list) for(const k in ASK) if(k.split('|').some(w=>input.includes(words(w)[0]))){list=ASK[k];break}
  list=list||fallback;
  return list[Math.floor(Math.random()*list.length)];
}
