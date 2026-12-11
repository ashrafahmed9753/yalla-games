import{r as g,j as n,R as q,p as pick,s as shuffle,b as sfxTap,h as hasClip,c as say}from"./index-59f8321c.js";import{Q as Quiz}from"./Quiz-VWOZCFjc.js";
const U=f=>""+new URL(f,import.meta.url).href;
const h=(t,p,...c)=>n.jsxs(t,{...p,children:c.length===1?c[0]:c});
const RULES={"red+yellow":"orange","blue+yellow":"green","black+white":"gray","green+red":"brown","blue+red+yellow":"brown","blue+orange":"brown"};
const NAMES={"brown+green":"أَخْضَر دَاكِن","blue+brown":"أَزْرَق رَمَادِيّ","black+gray":"رَمَادِيّ دَاكِن"};
function hsl(hex){const[r,g2,b]=[1,3,5].map(p=>parseInt(hex.slice(p,p+2),16)/255);const mx=Math.max(r,g2,b),mn=Math.min(r,g2,b),l=(mx+mn)/2,d=mx-mn;if(d===0)return[0,0,l];const s=d/(1-Math.abs(2*l-1));let hh=mx===r?((g2-b)/d)%6:mx===g2?(b-r)/d+2:(r-g2)/d+4;hh*=60;if(hh<0)hh+=360;return[hh,s,l]}
function nameOf(hex){const[hh,s,l]=hsl(hex);if(l>.94)return"أَبْيَض";if(l<.1)return"أَسْوَد";if(s<.12)return l<.3?"رَمَادِيّ دَاكِن":l>.78?"رَمَادِيّ فَاتِح":"رَمَادِيّ";const light=l>.6,dark=l<(hh>=95&&hh<165?.27:.4),mod=nn=>light?nn+" فَاتِح":dark?nn+" دَاكِن":nn;
if(hh>=8&&hh<48&&s<.5&&l>=.5)return hh>=38||l>=.75?"رَمْلِيّ":"بُنِّيّ فَاتِح";
if(hh>=8&&hh<48&&l<.6&&(l<.42||s<.5))return l<.3?"بُنِّيّ دَاكِن":"بُنِّيّ";
if(s<.3&&hh>=48&&hh<70)return l>.5?"رَمْلِيّ":"زَيْتُونِيّ";
if((hh<20||hh>=345)&&s<.3&&l>.45)return"وَرْدِيّ";
if(hh<8||hh>=345)return light?"وَرْدِيّ":mod("أَحْمَر");
if(hh<20)return light?"وَرْدِيّ":"أَحْمَر بُرْتُقَالِيّ";
if(hh<31)return light?"خَوْخِيّ":mod("بُرْتُقَالِيّ");
if(hh<42)return light?"خَوْخِيّ":"أَصْفَر بُرْتُقَالِيّ";
if(hh<65)return l<.4&&hh>=46?"زَيْتُونِيّ":l<.48?"أَصْفَر دَاكِن":mod("أَصْفَر");
if(hh<95)return l<.42?"زَيْتُونِيّ":light?"أَخْضَر فَاتِح":"أَخْضَر مُصْفَرّ";
if(hh<165)return mod("أَخْضَر");
if(hh<195)return light?"تُرْكُوَازِيّ فَاتِح":dark?"تُرْكُوَازِيّ دَاكِن":"تُرْكُوَازِيّ";
if(hh<215)return light?"سَمَاوِيّ":dark?"أَزْرَق دَاكِن":"أَزْرَق سَمَاوِيّ";
if(hh<255)return mod("أَزْرَق");
if(hh<275)return light?"بَنَفْسَجِيّ فَاتِح":dark?"نِيلِيّ":"نِيلِيّ";
if(hh<312)return mod("بَنَفْسَجِيّ");
return light?"وَرْدِيّ":dark?"أُرْجُوَانِيّ دَاكِن":"أُرْجُوَانِيّ"}
function mix(cols,ids){const by=Object.fromEntries(cols.map(c=>[c.id,c]));if(!ids.length)return null;if(ids.length===1)return{hex:by[ids[0]].hex,name:by[ids[0]].name};const named=RULES[[...ids].sort().join("+")];if(named)return{hex:by[named].hex,name:by[named].name};const rgb=ids.map(i=>[1,3,5].map(p=>parseInt(by[i].hex.slice(p,p+2),16))),avg=[0,1,2].map(k=>Math.round(rgb.reduce((a,c)=>a+c[k],0)/rgb.length)),hex="#"+avg.map(v=>v.toString(16).padStart(2,"0")).join(""),key=[...ids].sort().join("+");return{hex,name:NAMES[key]||nameOf(hex)}}
const COLS=[
{id:"white",name:"أَبْيَض",acc:"الْأَبْيَضَ",hex:"#ffffff",fill:"#ffffff"},
{id:"black",name:"أَسْوَد",acc:"الْأَسْوَدَ",hex:"#1f2937",fill:"#1f2937"},
{id:"green",name:"أَخْضَر",acc:"الْأَخْضَرَ",hex:"#16a34a",fill:"#16a34a"},
{id:"blue",name:"أَزْرَق",acc:"الْأَزْرَقَ",hex:"#2563eb",fill:"#2563eb"},
{id:"red",name:"أَحْمَر",acc:"الْأَحْمَرَ",hex:"#dc2626",fill:"#dc2626"},
{id:"yellow",name:"أَصْفَر",acc:"الْأَصْفَرَ",hex:"#facc15",fill:"#facc15"},
{id:"brown",name:"بُنِّيّ",acc:"الْبُنِّيَّ",hex:"#8b5a2b",fill:"#8b5a2b"},
{id:"orange",name:"بُرْتُقَالِيّ",acc:"الْبُرْتُقَالِيَّ",hex:"#f97316",fill:"#f97316"},
{id:"gray",name:"رَمَادِيّ",acc:"الرَّمَادِيَّ",hex:"#9ca3af",fill:"#9ca3af"}];
const BY=Object.fromEntries(COLS.map(c=>[c.id,c]));
function distinct(N,first){for(;;){const out=first?[first]:[];for(const c of shuffle(COLS)){if(out.length>=N)break;if(out.every(o=>o.id!==c.id))out.push(c)}if(out.length===N)return out}}
const S={stroke:"#334155",strokeWidth:3,vectorEffect:"non-scaling-stroke"};
const SHAPES=["ball","star","heart","balloon"];
const F=(...c)=>h(q.Fragment,{},...c);
function Art({k,f}){switch(k){
case"ball":return F(n.jsx("circle",{cx:50,cy:50,r:44,fill:f,...S}),n.jsx("path",{d:"M24 36 C30 22 42 16 52 16",fill:"none",stroke:"#fff",strokeWidth:6,strokeLinecap:"round",vectorEffect:"non-scaling-stroke",opacity:.55}));
case"star":return n.jsx("polygon",{points:"50,6 62,38 96,38 68,58 79,92 50,72 21,92 32,58 4,38 38,38",fill:f,strokeLinejoin:"round",...S});
case"heart":return n.jsx("path",{d:"M50 90 C10 60 6 28 28 20 C40 16 48 24 50 32 C52 24 60 16 72 20 C94 28 90 60 50 90Z",fill:f,...S});
case"balloon":return F(n.jsx("path",{d:"M50 78 L44 90 L56 90Z",fill:f,...S}),n.jsx("ellipse",{cx:50,cy:40,rx:30,ry:36,fill:f,...S}),n.jsx("path",{d:"M50 90 C46 96 54 98 50 100",fill:"none",stroke:"#334155",strokeWidth:2,vectorEffect:"non-scaling-stroke"}))}}
const Obj=({k,c,s})=>n.jsx("span",{className:"cl-obj",style:{width:s,height:s},children:n.jsx("svg",{viewBox:"0 0 100 100",width:s,height:s,"aria-hidden":!0,children:n.jsx(Art,{k,f:c.fill})})});
const Dot=({f,s,cls})=>n.jsx("span",{className:"cl-dot "+(cls||""),style:{width:s,height:s},children:n.jsxs("svg",{viewBox:"0 0 100 100",width:s,height:s,"aria-hidden":!0,children:[n.jsx("circle",{cx:50,cy:50,r:46,fill:f,stroke:"#334155",strokeWidth:3,vectorEffect:"non-scaling-stroke"}),n.jsx("path",{d:"M24 36 C30 22 42 16 52 16",fill:"none",stroke:"#fff",strokeWidth:6,strokeLinecap:"round",opacity:.35,vectorEffect:"non-scaling-stroke"})]})});
const nameOpts=cs=>cs.map(c=>({key:c.id,label:c.name}));
const makeSwatch=()=>pick(COLS,8).map(t=>({speak:"مَا هٰذَا اللَّوْنُ؟",vkeys:vk(["colors_23"]),prompt:h("div",{className:"k-eq"},n.jsx("p",{className:"k-ask sz-ask",children:"مَا هٰذَا اللَّوْنُ؟"}),n.jsx("div",{className:"sz-row",children:n.jsx(Dot,{f:t.fill,s:110})})),layout:"names",options:nameOpts(distinct(4,t)),answer:t.id}));
const makeWordPick=()=>pick(COLS,8).map(t=>({speak:"اخْتَرِ اللَّوْنَ "+t.acc,vkeys:vk(["colors_19",accId(t)]),prompt:n.jsxs("p",{className:"k-ask sz-ask",children:["اخْتَرِ اللَّوْنَ ",t.acc]}),layout:"grid",options:distinct(4,t).map(c=>({key:c.id,visual:n.jsx(Dot,{f:c.fill,s:64})})),answer:t.id}));
const makeObjPick=()=>pick(COLS,8).map((t,i)=>{const N=i<4?3:4,cs=distinct(N,t),sh=shuffle(SHAPES);return{prompt:n.jsxs("p",{className:"k-ask sz-ask",children:["اخْتَرِ الشَّيْءَ ",t.acc]}),speak:"اخْتَرِ الشَّيْءَ "+t.acc,vkeys:vk(["colors_20",accId(t)]),layout:N===3?"row":"grid",options:cs.map((c,j)=>({key:c.id,visual:n.jsx(Obj,{k:sh[j],c,s:N===3?56:66})})),answer:t.id}});
const makeObjName=()=>pick(COLS,8).map((t,i)=>({speak:"مَا لَوْنُ هٰذَا الشَّيْءِ؟",vkeys:vk(["colors_24"]),prompt:h("div",{className:"k-eq"},n.jsx("p",{className:"k-ask sz-ask",children:"مَا لَوْنُ هٰذَا الشَّيْءِ؟"}),n.jsx("div",{className:"sz-row",children:n.jsx(Obj,{k:SHAPES[i%4],c:t,s:110})})),layout:"names",options:nameOpts(distinct(4,t)),answer:t.id}));
const makeOdd=()=>Array.from({length:8},()=>{const[a,b]=distinct(2),k=SHAPES[Math.floor(Math.random()*4)],idx=Math.floor(Math.random()*4);return{prompt:h("div",{className:"k-eq"},n.jsx("p",{className:"k-ask sz-ask",children:"مَنِ الْمُخْتَلِفُ؟"}),n.jsx("p",{className:"k-sub",children:"اخْتَرِ الشَّيْءَ الْمُخْتَلِفَ فِي اللَّوْنِ"})),speak:"مَنِ الْمُخْتَلِفُ؟ اخْتَرِ الشَّيْءَ الْمُخْتَلِفَ فِي اللَّوْنِ",vkeys:vk(["colors_25","colors_26"]),layout:"grid",options:Array.from({length:4},(_,j)=>({key:String(j),visual:n.jsx(Obj,{k,c:j===idx?b:a,s:66})})),answer:String(idx)}});
const P={strawberry:U("col_strawberry-c1d87231.webp"),tomato:U("col_tomato-062690cf.webp"),cherry:U("col_cherry-13585ec2.webp"),banana:U("col_banana-0f66304b.webp"),sunflower:U("col_sunflower-4b254b60.webp"),pepper:U("col_pepper-533bf073.webp"),leaf:U("col_leaf-23847722.webp"),cucumber:U("col_cucumber-ee311b3d.webp"),gapple:U("col_gapple-3b6b566a.webp"),peas:U("col_peas-0d8b5922.webp"),sky:U("col_sky-ac04cf27.webp"),blueberry:U("col_blueberry-3582347f.webp"),flower:U("col_flower-f4c27c42.webp"),pool:U("col_pool-85785cc3.webp"),apple:U("apple-BpU3Ox0Q.webp"),lemon:U("lemon-CgvNEHI8.webp")};
const THINGS=[
{id:"apple",n:"تُفَّاحَة",gen:"التُّفَّاحَةِ",c:"red",src:P.apple,grp:"apple"},{id:"strawberry",n:"فَرَاوْلَة",gen:"الْفَرَاوْلَةِ",c:"red",src:P.strawberry,grp:"strawberry"},
{id:"tomato",n:"طَمَاطِم",gen:"الطَّمَاطِمِ",c:"red",src:P.tomato,grp:"tomato"},{id:"cherry",n:"كَرَز",gen:"الْكَرَزِ",c:"red",src:P.cherry,grp:"cherry"},
{id:"banana",n:"مَوْز",gen:"الْمَوْزِ",c:"yellow",src:P.banana,grp:"banana"},{id:"lemon",n:"لَيْمُون",gen:"اللَّيْمُونِ",c:"yellow",src:P.lemon,grp:"lemon"},
{id:"sunflower",n:"عَبَّاد الشَّمْس",gen:"عَبَّادِ الشَّمْسِ",c:"yellow",src:P.sunflower,grp:"sunflower"},{id:"pepper",n:"فِلْفِل",gen:"الْفِلْفِلِ",c:"yellow",src:P.pepper,grp:"pepper"},
{id:"leaf",n:"وَرَقَة شَجَر",gen:"وَرَقَةِ الشَّجَرِ",c:"green",src:P.leaf,grp:"leaf"},{id:"cucumber",n:"خِيَار",gen:"الْخِيَارِ",c:"green",src:P.cucumber,grp:"cucumber"},
{id:"gapple",n:"تُفَّاحَة",gen:"التُّفَّاحَةِ",c:"green",src:P.gapple,grp:"apple"},{id:"peas",n:"بَازِلَّاء",gen:"الْبَازِلَّاءِ",c:"green",src:P.peas,grp:"peas"},
{id:"sky",n:"السَّمَاء",gen:"السَّمَاءِ",c:"blue",src:P.sky,grp:"sky"},{id:"blueberry",n:"التُّوت الْبَرِّيّ",gen:"التُّوتِ الْبَرِّيِّ",c:"blue",src:P.blueberry,grp:"blueberry"},
{id:"flower",n:"زَهْرَة",gen:"الزَّهْرَةِ",c:"blue",src:P.flower,grp:"flower"},{id:"pool",n:"مَاء الْمَسْبَح",gen:"مَاءِ الْمَسْبَحِ",c:"blue",src:P.pool,grp:"pool"}];
const vk=a=>a.filter(hasClip);
const accId=c=>"colors_"+String(10+COLS.findIndex(x=>x.id===c.id)).padStart(2,"0");
const nameId=id=>"colors_"+String(1+COLS.findIndex(x=>x.id===id)).padStart(2,"0");
const GENID={};THINGS.forEach(t=>{GENID[t.gen]=GENID[t.gen]||"colors_"+String(27+Object.keys(GENID).length).padStart(2,"0")});
const Pic=({t,s})=>n.jsx("span",{className:"cl-obj cl-photo","data-thing":t.id,style:{width:s,height:s},children:n.jsx("img",{src:t.src,alt:"",width:s,height:s,draggable:!1,style:{width:s,height:s}})});
const THING_COLORS=["red","yellow","green","blue"];
const makeThingColor=()=>pick(THINGS,8).map(t=>({prompt:h("div",{className:"k-eq"},n.jsxs("p",{className:"k-ask sz-ask",children:["مَا لَوْنُ ",t.gen,"؟"]}),n.jsx("div",{className:"sz-row",children:n.jsx(Pic,{t,s:150})})),speak:"مَا لَوْنُ "+t.gen+"؟",vkeys:vk(["colors_21",GENID[t.gen]]),layout:"names",options:nameOpts(distinct(4,BY[t.c])),answer:t.c}));
const makeThingPick=()=>{const targets=shuffle([...THING_COLORS,...THING_COLORS]);return targets.map(tc=>{for(;;){const opts=shuffle(THING_COLORS).map(c=>{const pool=THINGS.filter(x=>x.c===c);return pool[Math.floor(Math.random()*pool.length)]});if(new Set(opts.map(o=>o.grp)).size===4){const ans=opts.find(o=>o.c===tc);return{prompt:n.jsxs("p",{className:"k-ask sz-ask",children:["أَيُّ شَيْءٍ لَوْنُهُ ",BY[tc].name,"؟"]}),speak:"أَيُّ شَيْءٍ لَوْنُهُ "+BY[tc].name+"؟",vkeys:vk(["colors_22",nameId(tc)]),layout:"grid",options:opts.map(x=>({key:x.id,visual:n.jsx(Pic,{t:x,s:84}),label:x.n})),answer:ans.id}}}})};
const EXS=[{name:"مَا هٰذَا اللَّوْنُ؟",make:makeSwatch},{name:"اخْتَرِ اللَّوْنَ",make:makeWordPick},{name:"اخْتَرِ الشَّيْءَ الْمُلَوَّنَ",make:makeObjPick},{name:"مَا لَوْنُ هٰذَا الشَّيْءِ؟",make:makeObjName},{name:"مَنِ الْمُخْتَلِفُ؟",make:makeOdd},{name:"مَا لَوْنُ الشَّيْءِ؟",make:makeThingColor},{name:"أَيُّ شَيْءٍ بِهٰذَا اللَّوْنِ؟",make:makeThingPick}];
const mixOf=ids=>{const m=mix(COLS,ids);return m?{fill:ids.length===1?BY[ids[0]].fill:m.hex,name:m.name}:null};
function Mixer(){g.useEffect(()=>{say(vk(["colors_42","colors_43"]))},[]);const[sel,setSel]=g.useState([]),m=mixOf(sel),toggle=id=>{sfxTap(),setSel(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id])};
return n.jsxs("div",{className:"k-card cl-mix",children:[n.jsx("h2",{children:"أَخْلِطُ الْأَلْوَان"}),n.jsx("p",{className:"k-sub",children:"اخْتَرْ لَوْنَيْنِ أَوْ أَكْثَرَ وَشَاهِدِ اللَّوْنَ الْجَدِيدَ"}),
n.jsxs("div",{className:"cl-bowl","aria-live":"polite",children:[n.jsx("div",{className:"cl-chips",children:sel.length?sel.map((id,i)=>n.jsxs(q.Fragment,{children:[i>0&&n.jsx("span",{className:"cl-op",children:"+"}),n.jsx("span",{className:"cl-chip",children:n.jsx(Dot,{f:BY[id].fill,s:40})})]},id)):n.jsx("span",{className:"cl-hint",children:"لَمْ تَخْتَرْ أَلْوَانًا بَعْدُ"})}),sel.length>0&&n.jsx("div",{className:"cl-eq",children:"="}),n.jsx("div",{className:"cl-result"+(m?"":" empty"),children:m?n.jsx(Dot,{f:m.fill,s:120,cls:"cl-res"}):n.jsx("span",{className:"cl-ph",children:"؟"})}),n.jsx("div",{className:"cl-rname",children:m?m.name:"\u00a0"})]}),
n.jsx("div",{className:"cl-pal",children:COLS.map(c=>{const on=sel.includes(c.id);return n.jsxs("button",{type:"button",className:"cl-pick"+(on?" on":""),"aria-pressed":on,onClick:()=>toggle(c.id),children:[n.jsx(Dot,{f:c.fill,s:46}),n.jsx("span",{children:c.name})]},c.id)})}),
n.jsx("div",{className:"k-row",children:n.jsx("button",{type:"button",className:"k-btn",onClick:()=>setSel([]),disabled:!sel.length,children:"🧹 مَسْح"})})]})}
const CL="#7c3aed";
function Colors({onExit}){const[sel,setSel]=g.useState(null);
if(sel===7)return n.jsxs("div",{children:[n.jsx("button",{type:"button",className:"k-back",onClick:()=>setSel(null),children:"↩ لُعْبَة أُخْرَى"}),n.jsx(Mixer,{})]});
if(sel!==null){const e=EXS[sel];return n.jsxs("div",{children:[n.jsx("button",{type:"button",className:"k-back",onClick:()=>setSel(null),children:"↩ تَمْرِين آخَر"}),n.jsx(Quiz,{title:sel>=5?"أَلْوَانُ الْأَشْيَاءِ":"الْأَلْوَان",make:e.make,onExit,color:CL,autoSpeak:!0},sel)]})}
return n.jsxs("div",{className:"k-card",children:[n.jsx("h2",{children:"الْأَلْوَان"}),n.jsx("h3",{className:"k-hard sz-head",style:{color:CL},children:"تَمَارِين"}),
n.jsx("div",{className:"k-menu col",children:EXS.slice(0,5).map((e,ei)=>n.jsxs("button",{type:"button",className:"k-tile wide sz-tile",style:{background:CL},onClick:()=>setSel(ei),children:[n.jsx("span",{className:"sz-n",children:["١","٢","٣","٤","٥"][ei]}),n.jsx("span",{children:e.name})]},ei))}),
n.jsx("h3",{className:"k-hard sz-head",style:{color:"#15803d"},children:"أَلْوَانُ الْأَشْيَاءِ"}),
n.jsx("div",{className:"k-menu col",children:EXS.slice(5).map((e,ei)=>n.jsxs("button",{type:"button",className:"k-tile wide sz-tile",style:{background:"#15803d"},onClick:()=>setSel(5+ei),children:[n.jsx("span",{className:"sz-n",children:["١","٢"][ei]}),n.jsx("span",{children:e.name})]},ei))}),
n.jsx("h3",{className:"k-hard sz-head",style:{color:"#be185d"},children:"لُعْبَة حُرَّة"}),
n.jsx("div",{className:"k-menu col",children:n.jsxs("button",{type:"button",className:"k-tile wide sz-tile cl-mix-tile",onClick:()=>setSel(7),children:[n.jsx("span",{className:"sz-n",children:"🎨"}),n.jsx("span",{children:"أَخْلِطُ الْأَلْوَان"})]})})]})}
export{Colors};
/*ch:XDJp6B5A*//*ch:uqJxIZFG*//*ch:Yd_qy-aR*//*ch:C08XzKz6*/