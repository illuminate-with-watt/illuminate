/* Illuminate health check. Runs on GitHub after every change (see .github/workflows/check.yml).
   1) app.js and sw.js must have no syntax errors.
   2) Every question generator is run many times; each question must have a prompt and an answer,
      the answer must be one of the choices, and choices must not repeat.
   Run it yourself with:  node tests/check.js            */
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..');let fail=0;const bad=(m)=>{fail++;if(fail<=40)console.log('  ✗ '+m);};
for(const f of ['app.js','sw.js']){try{new vm.Script(fs.readFileSync(path.join(root,f),'utf8'),{filename:f});console.log('✓ '+f+' has no syntax errors');}catch(e){bad(f+': '+e.message);}}
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const need of ['app.js','app.css','manifest.webmanifest'])if(!html.includes(need))bad('index.html does not load '+need);
for(const f of ['settings.json','promo.json','manifest.webmanifest']){try{JSON.parse(fs.readFileSync(path.join(root,f),'utf8'));}catch(e){bad(f+' is not valid JSON: '+e.message);}}
const app=fs.readFileSync(path.join(root,'app.js'),'utf8'),cut=app.indexOf('/*@@APP@@*/');
if(cut<0)bad('app.js is missing the /*@@APP@@*/ marker');
else{
 const stub=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':stub(),apply:()=>stub(),construct:()=>stub()});
 const ctx={console,Math,JSON,Date,localStorage:{getItem:()=>null,setItem(){},removeItem(){}},document:stub(),window:{},navigator:{language:'en'},location:{hash:'',search:'',href:''},matchMedia:()=>({matches:false,addEventListener(){}}),setTimeout:()=>0,clearTimeout(){},requestAnimationFrame:()=>0,atob:s=>Buffer.from(s,'base64').toString('binary'),btoa:s=>Buffer.from(s,'binary').toString('base64')};
 ctx.window=ctx;ctx.self=ctx;vm.createContext(ctx);
 try{vm.runInContext(app.slice(0,cut)+'\n;globalThis.__G=G;globalThis.__S=typeof SECTION_DEFS!=="undefined"?SECTION_DEFS:null;globalThis.__T=typeof TEACH!=="undefined"?TEACH:null;globalThis.__C=typeof COURSE_INFO!=="undefined"?COURSE_INFO:null;',ctx,{filename:'generators'});}catch(e){bad('generators failed to load: '+e.message);}
 const G=ctx.__G||{},keys=Object.keys(G),RUNS=+(process.env.RUNS||300);let n=0;
 for(const k of keys){const g=G[k]&&G[k].g;if(typeof g!=='function')continue;
  for(let i=0;i<RUNS;i++){const d=1+(i%4);let it;try{it=g(d);}catch(e){bad(`${k}: crashed (${e.message})`);break;}n++;
   if(!it||typeof it!=='object'){bad(`${k}: returned nothing`);break;}
   if(!it.prompt&&!it.passage&&!it.pairs&&!it.words){bad(`${k}: question has no prompt`);break;}
   if(it.answer===undefined&&!it.pairs&&!it.words&&!it.order){bad(`${k}: question has no answer`);break;}
   if(Array.isArray(it.options)&&it.answer!==undefined&&!Array.isArray(it.answer)){
    if(!it.options.map(String).includes(String(it.answer))){bad(`${k}: answer "${it.answer}" is not a choice in "${String(it.prompt).slice(0,60)}"`);break;}
    if(new Set(it.options.map(String)).size!==it.options.length){bad(`${k}: repeated choices in "${String(it.prompt).slice(0,60)}"`);break;}}
   if(it.type==='order'){if(!Array.isArray(it.answer)||it.answer.length<3||!Array.isArray(it.tiles)||[...it.tiles].sort().join('|')!==[...it.answer].sort().join('|')){bad(`${k}: broken ordering question`);break;}continue;}
   if(it.type==='multi'){if(!Array.isArray(it.answer)||!it.answer.length||!it.answer.every(x=>it.options.includes(x))||it.options.length-it.answer.length<1||new Set(it.options).size!==it.options.length){bad(`${k}: broken select-all question`);break;}continue;}
   if(it.type==='plot'){if(!Array.isArray(it.answer)||it.answer.length!==2||!it.answer.every(v=>Number.isInteger(v)&&Math.abs(v)<=6)){bad(`${k}: plot point off the grid ${JSON.stringify(it.answer)}`);break;}continue;}
   if(it.type==='write'){if(!it.prompt||!it.answer||!Array.isArray(it.points)){bad(`${k}: broken written-answer question`);break;}continue;}
   if(it.type==='mc'&&it.options.length<2){bad(`${k}: fewer than 2 choices in "${String(it.prompt).slice(0,60)}"`);break;}
   if(/NaN|\[object Object\]|\bundefined\b(?!")|"undefined\w/.test(it.pairs||it.words?"":JSON.stringify([it.prompt,it.answer]))||[...(it.pairs||it.words?[]:[it.prompt,it.answer]),...(it.options||[])].some(x=>x===undefined||x===null||/NaN|\[object Object\]|\w+undefined|undefined\w+/.test(String(x)))){bad(`${k}: text contains undefined/NaN in "${String(it.prompt).slice(0,60)}"`);break;}}}
 console.log(`✓ ran ${keys.length} question generators ${n.toLocaleString()} times`);
 const T=ctx.__T,CI=ctx.__C;if(T){const used=new Set(Object.values(ctx.__S||{}).flat().flatMap(x=>x.k));const miss=[...used].filter(k=>!T[k]||!Array.isArray(T[k].l)||!T[k].l.length||!Array.isArray(T[k].k));if(miss.length)bad('skills without a teaching lesson: '+miss.join(', '));else console.log(`✓ all ${used.size} skills in use have a teaching lesson`);
  const noIntro=Object.values(ctx.__S||{}).flat().filter(x=>!CI||!CI[x.t]||!CI[x.t].intro).map(x=>x.t);if(noIntro.length)bad('courses without an overview: '+noIntro.join(', '));else console.log('✓ every course has an overview lesson');}
 const S=ctx.__S;if(S){const miss=[];for(const [sj,list] of Object.entries(S))for(const sec of list)for(const sk of (sec.skills||[]))if(!G[sk])miss.push(`${sj}/${sec.id||sec.t}: ${sk}`);if(miss.length)bad('sections use missing generators: '+miss.slice(0,8).join(', '));else console.log('✓ every section points to real generators');}
}
if(fail){console.log(`\n${fail} problem(s) found.`);process.exit(1);}console.log('\nAll checks passed.');
