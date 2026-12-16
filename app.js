:root{color-scheme:light dark;
--bg:light-dark(#ffffff,#050c1d);--bg2:light-dark(#f2f6ff,#091431);--card:light-dark(#ffffff,#0d1a3a);--glass:light-dark(rgba(255,255,255,.72),rgba(13,26,58,.72));--line:light-dark(#d9e3f6,#1c2c55);
--ink:light-dark(#0a1838,#eef3ff);--muted:light-dark(#53638b,#9db0d9);--blue:light-dark(#1f5fd6,#4f8bff);--blue2:light-dark(#1546a3,#1d4fb8);--btn:light-dark(#1f5fd6,#2b67e0);--sky:light-dark(#dce9ff,#13285a);
--gold:#f2b632;--gold2:light-dark(#8a5d00,#f2b632);--goldsoft:light-dark(#fff3d1,#3a2d0b);--good:light-dark(#14804f,#34c47f);--good2:light-dark(#0c5c37,#5fe0a0);--goodsh:#0c5c37;--goodbtn:#14804f;--bad:light-dark(#d93036,#ff6b6f);--bad2:light-dark(#9e2a2f,#ff9a9d);--badsh:#9e2a2f;--badbtn:light-dark(#d93036,#c4282e);
--serif:"Instrument Serif",Georgia,serif;--ui:"Sora",system-ui,sans-serif;--mono:"JetBrains Mono",ui-monospace,monospace;--hand:"Caveat",cursive}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;scroll-padding-top:80px}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 var(--ui);overflow-x:clip;-webkit-font-smoothing:antialiased}
h1,h2,h3{font-family:var(--serif);font-weight:400;line-height:1.02;margin:0;letter-spacing:-.01em}
h1 em,h2 em{font-style:italic;color:var(--blue)}
button,input,select,textarea{font:inherit;color:inherit}
a{color:inherit}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.5em;min-height:48px;padding:0 22px;border-radius:14px;border:0;font-weight:700;cursor:pointer;background:var(--btn);color:#fff;box-shadow:0 4px 0 var(--blue2);transition:transform .08s,box-shadow .08s,filter .2s;text-decoration:none;white-space:nowrap}
.btn:hover{filter:brightness(1.08)}.btn:active{transform:translateY(3px);box-shadow:0 1px 0 var(--blue2)}
.btn.ghost{background:var(--card);color:var(--ink);box-shadow:0 4px 0 var(--line);border:1.5px solid var(--line)}
.btn.gold{background:var(--gold);color:#2b1d00;box-shadow:0 4px 0 var(--gold2)}
.btn.good{background:var(--goodbtn);box-shadow:0 4px 0 var(--goodsh)}.btn.bad{background:var(--badbtn);box-shadow:0 4px 0 var(--badsh)}
.btn:disabled{opacity:.45;cursor:not-allowed;transform:none}
.link{color:var(--blue);font-weight:700;text-decoration:none;background:none;border:0;cursor:pointer;padding:0;min-height:44px;display:inline-flex;align-items:center;gap:6px}
.link:hover{text-decoration:underline}
.chipm{display:inline-flex;align-items:center;gap:8px;font:600 12px/1 var(--mono);color:var(--blue);padding:7px 11px;border-radius:99px;border:1px solid color-mix(in srgb,var(--blue) 35%,transparent);background:color-mix(in srgb,var(--blue) 8%,transparent)}
.chipm i{width:7px;height:7px;border-radius:50%;background:var(--gold);box-shadow:0 0 8px var(--gold)}
:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
.wrap{max-width:1240px;margin:0 auto;padding:0 20px}
.hidden{display:none!important}
.grid-bg{background-image:linear-gradient(color-mix(in srgb,var(--blue) 9%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--blue) 9%,transparent) 1px,transparent 1px);background-size:44px 44px}
.wash{background-size:cover;background-position:center}
.charSvg{width:100%;height:auto;display:block;animation:float 5s ease-in-out infinite;transform-origin:50% 90%;will-change:transform;user-select:none}
@keyframes float{50%{transform:translateY(-4px) rotate(1.5deg)}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}


.nav{position:fixed;inset:0 0 auto;z-index:40;display:flex;align-items:center;gap:20px;padding:12px clamp(16px,3vw,36px);transition:background .3s,border-color .3s;border-bottom:1px solid transparent}
.nav.solid{background:color-mix(in srgb,var(--bg) 92%,transparent);border-color:var(--line)}
.brand{display:flex;align-items:center;gap:9px;font:600 21px/1 var(--ui);letter-spacing:-.02em;text-decoration:none}
.brand svg{width:30px;height:30px;flex:none}
.nav .links{display:flex;gap:4px}
.nav .links a{font-size:14px;font-weight:500;text-decoration:none;padding:10px 12px;border-radius:10px;color:var(--muted)}
.nav .links a:hover{color:var(--ink);background:var(--bg2)}
.nav .sp{flex:1}
.iconbtn{width:44px;height:44px;border-radius:12px;border:1px solid var(--line);background:var(--glass);display:grid;place-items:center;cursor:pointer;flex:none}
.iconbtn svg{width:20px;height:20px}
.nav .signin{font-weight:600;background:none;border:0;cursor:pointer;min-height:44px;padding:0 10px;font-size:15px}
.nav .btn{min-height:44px;padding:0 18px;font-size:15px}
@media(max-width:860px){.nav .links,.nav .signin{display:none}}
.dk .wash{opacity:.45!important;mix-blend-mode:screen}.dk .final .wash{opacity:.9!important;mix-blend-mode:normal}


.hero{position:relative;min-height:100svh;padding:110px 0 60px;display:flex;align-items:center;overflow:hidden;isolation:isolate}
.hero .wash{position:absolute;inset:0;z-index:-3;opacity:.9}
#heroCv{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
.hero .grid-bg{position:absolute;inset:0;z-index:-2;mask-image:radial-gradient(80% 70% at 60% 45%,#000 20%,transparent 75%)}
.hero .spot{position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(420px circle at var(--mx,70%) var(--my,40%),color-mix(in srgb,var(--gold) 26%,transparent),transparent 60%)}
.heroGrid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:clamp(24px,4vw,60px);align-items:center}
.hero h1{font-size:clamp(46px,6.4vw,88px);margin:18px 0 18px}
@media(min-width:1600px){.hero>.wrap{max-width:1480px}.hero h1{font-size:clamp(84px,min(5vw,10.5vh),108px)}.hero .sub{font-size:21px}}
@media(min-width:1600px) and (min-height:1000px){.stage{transform:scale(1.1);transform-origin:center left}}
@media(min-width:2100px){.hero>.wrap{max-width:1640px}}
.hero .sub{font-size:clamp(17px,1.6vw,20px);color:var(--muted);max-width:34em;margin:0 0 26px}
.who{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;max-width:720px}
.who button.main{background:var(--btn,#1d5bd8);border-color:transparent;color:#fff;box-shadow:0 12px 30px -14px rgba(29,91,216,.7)}.who button.main small,.who button.main span.ar{color:#e8f0ff}.who button.main:hover{border-color:transparent}
@media(max-width:1100px) and (min-width:901px){.who{grid-template-columns:1fr 1fr}.who button.main{grid-column:1/-1}}
.who button{display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;min-height:68px;padding:12px 18px;border-radius:16px;border:1.5px solid var(--line);background:var(--glass);cursor:pointer;font-weight:600;transition:border-color .2s,transform .2s}
.who button:hover{border-color:var(--blue);transform:translateY(-2px)}
.who button small{display:block;font-weight:400;color:var(--muted);font-size:13px}
.who button span.ar{font-size:20px;color:var(--blue)}
.trust{display:flex;flex-wrap:wrap;gap:14px 0;margin-top:30px;font:500 12px/1.3 var(--mono);color:var(--muted)}
.trust>span{padding:0 26px;border-left:1px solid var(--line);white-space:nowrap}.trust>span:first-child{padding-left:0;border-left:0}
.trust b{display:block;font:400 30px/1 var(--serif);color:var(--ink);margin-bottom:4px;white-space:nowrap}
.stage{perspective:1400px}
.lcard{position:relative;transform:rotateY(-14deg) rotateX(8deg) rotateZ(1deg);transform-style:preserve-3d;transition:transform .25s ease-out;border-radius:26px;background:var(--glass);border:1px solid var(--line);box-shadow:0 40px 80px -30px rgba(10,30,80,.45),0 0 0 1px rgba(255,255,255,.04) inset;padding:22px;backdrop-filter:blur(2px)}
.lcard .top{display:flex;align-items:center;gap:12px;font:600 12px var(--mono);color:var(--muted)}
.lcard .top .bar{flex:1;height:8px;border-radius:9px;background:var(--line);overflow:hidden}.lcard .top .bar i{display:block;height:100%;width:62%;background:var(--good);border-radius:9px;transition:width .5s}
.lcard h3{font-family:var(--ui);font-weight:700;font-size:19px;line-height:1.3;margin:16px 0 4px}
.lcard p{margin:0;color:var(--muted);font-size:14px}
#circuit{width:100%;height:auto;display:block;margin:10px 0 4px;cursor:pointer}
#circuit .sw{cursor:pointer}
#circuit .sw:hover rect{stroke:var(--gold)}
.lcard .row{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.lcard .fb{font-weight:600;font-size:14px;min-height:22px}
.lcard .watt{position:absolute;right:-30px;top:-70px;width:104px;transform:translateZ(60px);pointer-events:none}
.lcard .tag{position:absolute;left:22px;top:-15px;transform:translateZ(40px) rotate(-6deg);background:var(--gold);color:#2b1d00;font:700 12px var(--mono);padding:6px 10px;border-radius:8px;box-shadow:0 8px 20px rgba(0,0,0,.2)}
@media(max-width:900px){.heroGrid{grid-template-columns:1fr}.lcard{transform:none}.lcard .watt{right:-4px;top:-50px;width:76px}.who{grid-template-columns:1fr}}


.band{padding:clamp(72px,10vw,130px) 0;position:relative}
.band h2{font-size:clamp(40px,5vw,66px)}
.lede{color:var(--muted);max-width:40em;margin:16px 0 0;font-size:18px}
.ctr{text-align:center}.ctr .lede{margin-left:auto;margin-right:auto}
.seg{display:inline-flex;gap:4px;padding:5px;border-radius:16px;background:var(--bg2);border:1px solid var(--line);margin:30px 0 10px}
.seg button{min-height:44px;padding:0 20px;border-radius:12px;border:0;background:none;cursor:pointer;font-weight:600;color:var(--muted)}
.seg button.on{background:var(--card);color:var(--ink);box-shadow:0 2px 8px rgba(10,30,80,.12)}
.feat{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(24px,5vw,70px);align-items:center;margin-top:clamp(50px,7vw,90px)}
.feat.flip>:first-child{order:2}
.feat h3{font-size:clamp(32px,3.6vw,46px)}
.feat p{color:var(--muted);font-size:17px;margin:14px 0 12px;max-width:30em}
.demo{position:relative;border-radius:26px;border:1px solid var(--line);background:var(--card);padding:22px;min-height:340px;overflow:hidden;box-shadow:0 30px 60px -30px rgba(10,30,80,.35)}
.demo .wash{position:absolute;inset:0;opacity:.55;pointer-events:none}
.demo>*{position:relative}
.demo .lab{font:600 11px var(--mono);color:var(--muted);display:flex;justify-content:space-between;margin-bottom:10px}
.slider{display:grid;grid-template-columns:70px minmax(0,1fr) 54px;align-items:center;gap:10px;font:600 13px var(--mono);margin-top:8px}
.slider input{accent-color:var(--blue);width:100%;height:28px}
#graph,#pend{width:100%;height:auto;display:block;border-radius:14px;background:var(--bg2);border:1px solid var(--line)}
.tiles{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.tiles button{min-height:44px;padding:0 14px;border-radius:12px;border:1.5px solid var(--line);border-bottom-width:4px;background:var(--card);font-weight:600;cursor:pointer}
.tiles button.used{visibility:hidden}
.sentence{min-height:58px;border-bottom:2px dashed var(--line);display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding-bottom:8px}
.chatDemo{display:flex;flex-direction:column;gap:10px}
.bub{max-width:88%;padding:11px 14px;border-radius:16px;font-size:15px;line-height:1.45}
.bub.u{align-self:flex-end;background:var(--btn);color:#fff;border-bottom-right-radius:5px}
.bub.w{align-self:flex-start;background:var(--bg2);border:1px solid var(--line);border-bottom-left-radius:5px}
.bub.w b{font:600 11px var(--mono);color:var(--gold2);display:block;margin-bottom:4px}
.caret{display:inline-block;width:8px;height:16px;background:var(--blue);vertical-align:-3px;animation:blinkc .8s steps(1) infinite}@keyframes blinkc{50%{opacity:0}}
.prog{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.prog .k{border:1px solid var(--line);border-radius:16px;padding:14px;background:var(--glass)}
.prog .k b{font:400 34px/1 var(--serif);display:block}.prog .k small{font:600 11px var(--mono);color:var(--muted)}
.bars{display:flex;align-items:flex-end;gap:8px;height:130px;margin-top:16px;padding:10px;border-radius:14px;background:var(--bg2);border:1px solid var(--line)}
.bars i{flex:1;border-radius:8px 8px 3px 3px;background:linear-gradient(var(--gold),color-mix(in srgb,var(--gold) 55%,var(--blue)));height:10%;transition:height .8s cubic-bezier(.2,.8,.2,1);position:relative}
.bars i span{position:absolute;bottom:-20px;left:0;right:0;text-align:center;font:600 10px var(--mono);color:var(--muted)}
@media(max-width:860px){.feat,.feat.flip{grid-template-columns:1fr}.feat.flip>:first-child{order:0}}


.catalog{background:var(--bg2);border-block:1px solid var(--line);overflow:hidden}
.catalog .wash{position:absolute;inset:0;opacity:.7}
#traceCv{position:absolute;inset:0;width:100%;height:100%;opacity:.55}
.catalog .wrap{position:relative}
.ctabs{display:flex;gap:8px;overflow-x:auto;margin:30px 0 22px;padding-bottom:6px}
.ctabs button{flex:none;display:flex;align-items:center;gap:10px;min-height:52px;padding:0 18px 0 8px;border-radius:16px;border:1.5px solid var(--line);background:var(--card);cursor:pointer;font-weight:600}
.ctabs button .mini{width:36px}
.ctabs button.on{border-color:var(--c);box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 22%,transparent)}
.cpanel{border-radius:26px;background:var(--glass);border:1px solid var(--line);padding:clamp(18px,3vw,34px);display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,2fr);gap:28px}
.cpanel .guide{display:flex;flex-direction:column;gap:10px}
.cpanel .guide .ch{width:130px}
.cpanel .guide h3{font-size:38px}
.cpanel .guide p{margin:0;color:var(--muted)}
.topics{columns:2 240px;column-gap:28px;list-style:none;margin:0;padding:0}
.topics li{break-inside:avoid;padding:9px 0;border-bottom:1px solid var(--line)}
.topics button{background:none;border:0;padding:0;text-align:left;cursor:pointer;font-weight:500;display:flex;gap:10px;align-items:baseline;width:100%;min-height:28px}
.topics button:hover{color:var(--blue)}
.topics small{font:500 11px var(--mono);color:var(--muted);white-space:nowrap;margin-left:auto}
.more{margin-top:14px}
@media(max-width:760px){.cpanel{grid-template-columns:1fr}}


.gtabs{display:flex;gap:6px;flex-wrap:wrap;margin:28px 0 20px}
.gtabs button{min-height:44px;padding:0 16px;border-radius:99px;border:1.5px solid var(--line);background:var(--card);cursor:pointer;font-weight:600;display:flex;gap:8px;align-items:center}
.gtabs button svg{width:22px;height:22px}
.gtabs button.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.gpanel{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(20px,4vw,50px);align-items:center}
.gpanel h3{font-size:clamp(30px,3.2vw,42px)}.gpanel p{color:var(--muted);font-size:17px}
.gview{border-radius:26px;border:1px solid var(--line);background:var(--card);padding:24px;min-height:320px;position:relative;overflow:hidden}
.flameBig{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}
.flameBig svg{width:120px;height:120px;transition:transform .3s}
.flameBig b{font:400 64px/1 var(--serif)}
.week{display:flex;gap:6px;justify-content:center;margin:8px 0}
.week i{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font:600 11px var(--mono);font-style:normal;background:var(--bg2);border:1.5px solid var(--line)}
.week i.on{background:var(--gold);border-color:var(--gold2);color:#2b1d00}
.mini-lb{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.mini-lb li{display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:14px;border:1px solid var(--line);background:var(--bg2);font-weight:600;transition:transform .5s}
.mini-lb li.me{background:color-mix(in srgb,var(--blue) 14%,var(--card));border-color:var(--blue)}
.mini-lb .av{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:13px}
.mini-lb .x{margin-left:auto;font:600 13px var(--mono)}
@media(max-width:860px){.gpanel{grid-template-columns:1fr}}


.split{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.panel{position:relative;border-radius:28px;overflow:hidden;border:1px solid var(--line);background:var(--card);padding:clamp(22px,3vw,38px);display:flex;flex-direction:column;gap:12px;min-height:420px}
.panel .wash{position:absolute;inset:0;opacity:.75}
.panel>*{position:relative}
.panel h3{font-size:clamp(30px,3vw,40px)}.panel p{color:var(--muted);margin:0}
.crew{display:flex;align-items:flex-end;margin-top:auto;gap:0}
.crew .charSvg{width:20%;margin-right:-3%}
.qmock{border-radius:18px;border:1px solid var(--line);background:var(--bg);padding:16px;margin-top:auto}
.qmock .opt{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;border-radius:12px;border:1.5px solid var(--line);margin-top:8px;font-weight:600;font-size:15px}
.qmock .opt.no{border-color:var(--bad);color:var(--bad2);background:color-mix(in srgb,var(--bad) 8%,transparent)}
.qmock .opt.ok{border-color:var(--good);color:var(--good2)}
.explain{font-family:var(--hand);font-size:23px;line-height:1.15;margin-top:12px;min-height:56px;color:var(--ink)}
@media(max-width:860px){.split{grid-template-columns:1fr}}


.cstats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px;background:var(--line);border:1px solid var(--line);border-radius:24px;overflow:hidden;margin-top:34px}
.cstats div{background:var(--card);padding:26px 22px}
.cstats b{font:400 clamp(44px,5vw,64px)/1 var(--serif);display:block;color:var(--blue)}
.cstats span{color:var(--muted);font-size:15px}
@media(max-width:760px){.cstats{grid-template-columns:repeat(2,minmax(0,1fr))}}
.marquee{overflow:hidden;margin-top:60px;mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.mtrack{display:flex;gap:16px;width:max-content;animation:mq 50s linear infinite}
.marquee:hover .mtrack{animation-play-state:paused}
@keyframes mq{to{transform:translateX(-50%)}}
.mcard{width:280px;flex:none;border-radius:22px;border:1px solid var(--line);background:var(--card);padding:18px;display:flex;gap:14px;align-items:center}
.mcard .ch{width:78px;flex:none}
.mcard b{font:400 26px/1 var(--serif);display:block}.mcard small{font:600 11px var(--mono);color:var(--muted);display:block;margin:3px 0 6px}
.mcard i{font-family:var(--hand);font-size:20px;font-style:normal;line-height:1.1;color:var(--c)}


.pricing{background:var(--bg2);border-block:1px solid var(--line);overflow:hidden}
.pricing .wash{position:absolute;inset:0;opacity:.6}
.pricing .wrap{position:relative}
.bill{display:inline-flex;gap:4px;padding:5px;border-radius:16px;background:var(--card);border:1px solid var(--line);margin:26px 0}
.bill button{min-height:44px;padding:0 18px;border-radius:12px;border:0;background:none;cursor:pointer;font-weight:600;color:var(--muted)}
.bill button.on{background:var(--btn);color:#fff}
.bill em{font-style:normal;font:600 11px var(--mono);color:var(--gold2);margin-left:6px}
.bill button.on em{color:#fff;text-decoration:underline;text-decoration-color:#ffe08a;text-decoration-thickness:2px;text-underline-offset:3px}
.plans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;text-align:left}
.plan{position:relative;border-radius:26px;border:1.5px solid var(--line);background:var(--card);padding:26px;display:flex;flex-direction:column;gap:10px}
.plan.best{border-color:var(--gold);box-shadow:0 30px 60px -30px rgba(201,138,16,.5)}
.plan .badge{position:absolute;top:-13px;left:24px;background:var(--gold);color:#2b1d00;font:700 11px var(--mono);padding:5px 10px;border-radius:8px}
.plan h3{font-family:var(--ui);font-weight:700;font-size:20px}
.plan .price{font:400 54px/1 var(--serif)}.plan .price small{font:500 15px var(--ui);color:var(--muted)}
.plan .pnote{font:500 12px var(--mono);color:var(--muted);min-height:18px}
.plan ul{list-style:none;margin:6px 0 10px;padding:0;display:flex;flex-direction:column;gap:9px;font-size:15px}
.plan li{display:flex;gap:10px}.plan li::before{content:"";flex:none;width:18px;height:18px;margin-top:3px;border-radius:50%;background:var(--goldsoft) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 8.5l2.5 2.5L12 5.5' stroke='%23c98a10' stroke-width='2' fill='none' stroke-linecap='round'/%3E%3C/svg%3E") center/14px no-repeat}
.plan .btn{margin-top:auto}
.compare{margin-top:26px;border-radius:20px;border:1px solid var(--line);background:var(--card);padding:18px 20px;display:grid;gap:10px}
.crow{display:grid;grid-template-columns:150px minmax(0,1fr) 90px;align-items:center;gap:12px;font-size:14px}
.crow .tr{height:12px;border-radius:9px;background:var(--line);overflow:hidden}.crow .tr i{display:block;height:100%;border-radius:9px;background:var(--muted)}
.crow.me .tr i{background:linear-gradient(90deg,var(--blue),var(--gold))}.crow.me{font-weight:700}
.crow b{font:600 13px var(--mono);text-align:right}
.promoL{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:22px}
.promoL input{min-height:48px;border-radius:14px;border:1.5px solid var(--line);background:var(--card);padding:0 14px;font:600 16px var(--mono);width:min(100%,260px);text-transform:uppercase}
@media(max-width:900px){.plans{grid-template-columns:1fr}.crow{grid-template-columns:110px minmax(0,1fr) 80px}}


.teach{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(24px,4vw,56px);align-items:center;margin-top:34px}
.tlist{display:grid;gap:14px;margin:0;padding:0;list-style:none}
.tlist li{display:flex;gap:14px;align-items:flex-start;padding:16px 18px;border:1px solid var(--line);border-radius:18px;background:var(--glass)}
.tlist li i{flex:none;width:60px;height:60px;display:grid;place-items:center;font-style:normal;margin:-6px 0;border-radius:18px;background:transparent}
.dk .tlist li i{background:radial-gradient(circle at 50% 46%,rgba(255,224,138,.26),rgba(156,192,255,.12) 58%,transparent 76%)}.tlist li i svg{display:block;overflow:visible}
.tlist b{display:block;font-size:17px;margin-bottom:2px}.tlist span{color:var(--muted);font-size:15px;line-height:1.5}
.tdash{position:relative;border-radius:24px;border:1px solid var(--line);background:var(--card);padding:18px;box-shadow:0 40px 80px -40px rgba(10,30,80,.45);overflow:hidden}
.tdash table{width:100%;border-collapse:collapse;font-size:14px}.tdash th{font:600 11px var(--mono);color:var(--muted);text-align:left;padding:8px 6px;border-bottom:1px solid var(--line)}
.tdash td{padding:10px 6px;border-bottom:1px solid var(--line)}.tdash tr:last-child td{border-bottom:0}
.tdash .pb{height:8px;border-radius:9px;background:var(--line);overflow:hidden;min-width:70px}.tdash .pb i{display:block;height:100%;background:var(--blue);border-radius:9px}
.tbtns{display:flex;gap:12px;flex-wrap:wrap;margin-top:22px}
@media(max-width:900px){.teach{grid-template-columns:1fr}}


 footer a.ytLink{display:inline-flex!important;align-items:center;gap:10px;margin-top:14px;padding:9px 14px;border:1px solid var(--line);border-radius:12px;background:var(--card);font-weight:600}
 footer a.ytLink:hover{border-color:#ff0000}
 .founder .fdGrid{display:grid;grid-template-columns:minmax(240px,380px) 1fr;gap:56px;align-items:center;max-width:1040px;margin:44px auto 0}
 .fdPhoto{position:relative;margin:0}
 .fdPhoto img{position:relative;display:block;width:100%;height:auto;aspect-ratio:3/4;object-fit:cover;border-radius:28px;border:6px solid var(--card,#fff);box-shadow:0 30px 60px -24px rgba(13,47,122,.45);transform:rotate(-2deg)}
 .fdGlow{position:absolute;inset:-26px;border-radius:44px;background:radial-gradient(60% 50% at 30% 25%,rgba(246,197,68,.55),transparent 70%),radial-gradient(60% 60% at 80% 80%,rgba(43,108,230,.45),transparent 70%);filter:blur(18px)}
 .fdPhoto figcaption{position:relative;margin:-34px 18px 0;padding:14px 18px;border-radius:18px;background:var(--card,#fff);border:1px solid var(--line);box-shadow:0 14px 30px -18px rgba(13,47,122,.4);display:flex;flex-direction:column;gap:2px;transform:rotate(1deg)}
 .fdPhoto figcaption b{font-family:'Instrument Serif',serif;font-weight:400;font-size:28px;line-height:1.05;color:var(--ink)}
 .fdPhoto figcaption span{font:600 11px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--blue)}
 .fdText{display:flex;flex-direction:column;gap:18px}
 .fdCard{background:var(--card,#fff);border:1px solid var(--line);border-radius:22px;padding:24px 26px}
 .fdCard h3{margin:0 0 8px;font-family:'Instrument Serif',serif;font-weight:400;font-size:28px;color:var(--ink)}
 .fdCard p{margin:0;color:var(--muted);font-size:16px;line-height:1.65}
 .fdQuote{background:linear-gradient(135deg,color-mix(in srgb,var(--gold,#f6c544) 16%,var(--card,#fff)),var(--card,#fff))}
 .fdQuote blockquote{margin:0;font-family:'Instrument Serif',serif;font-style:italic;font-size:22px;line-height:1.45;color:var(--ink);position:relative;padding-left:18px;border-left:3px solid var(--gold,#f6c544)}
 .fdSig{margin-top:12px!important;font-family:'Caveat',cursive;font-size:24px!important;color:var(--blue)!important}
 .fdLink{align-self:flex-start;display:inline-flex;align-items:center;gap:10px;padding:12px 18px;border-radius:14px;border:1px solid var(--line);background:var(--card,#fff);color:var(--ink);font-weight:600;text-decoration:none}
 .fdLink:hover{border-color:var(--blue);color:var(--blue)}
 @media (max-width:820px){.founder .fdGrid{grid-template-columns:1fr;gap:40px}.fdPhoto{max-width:340px;margin:0 auto}.fdQuote blockquote{font-size:20px}}
 

.final{position:relative;overflow:hidden;min-height:620px;display:grid;place-items:center;text-align:center;background:light-dark(#0b1d47,#030817);color:#fff}
.final .wash{position:absolute;inset:0;opacity:.9}
.final .wrap{position:relative}
.final h2{font-size:clamp(46px,6vw,84px)}
.final h2 em{color:var(--gold)}
.final p{color:#c9d6f5;font-size:18px;margin:16px 0 26px}
.pull{position:relative;width:180px;margin:0 auto 10px;cursor:grab;touch-action:none;user-select:none}
.pull svg{width:100%;height:auto;display:block;overflow:visible}
.pull .cord{transition:transform .35s cubic-bezier(.3,1.6,.5,1)}
.pull small{display:block;font:600 11px var(--mono);color:#9fb5e8;margin-top:6px}


footer{padding:56px 0 30px;border-top:1px solid var(--line)}
.fcols{display:grid;grid-template-columns:1.3fr repeat(4,minmax(0,1fr));gap:24px}
.fcols h4{font:600 12px var(--mono);color:var(--muted);margin:0 0 12px}
.fcols a,.fcols button{display:block;text-decoration:none;font-size:14px;padding:5px 0;background:none;border:0;cursor:pointer;text-align:left}
.fcols a:hover,.fcols button:hover{color:var(--blue)}
.legal{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-top:40px;padding-top:20px;border-top:1px solid var(--line);color:var(--muted);font-size:13px}
@media(max-width:760px){.fcols{grid-template-columns:repeat(2,minmax(0,1fr))}}


.modal{position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:16px;background:rgba(4,10,28,.6)}
.sheet{position:relative;width:min(100%,460px);max-height:92svh;overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:26px;padding:28px 26px 24px;box-shadow:0 40px 90px rgba(0,0,0,.4);animation:pop .22s ease}
.sheet.wide{width:min(100%,760px)}
@keyframes pop{from{transform:scale(.95);opacity:0}}
.sheet .x{position:absolute;right:10px;top:10px;width:44px;height:44px;border:0;background:none;font-size:26px;cursor:pointer;color:var(--muted)}
.sheet h2{font-size:38px;text-align:center}
.sheet .ch{width:96px;margin:0 auto 6px}
.field{display:block;margin:12px 0}
.field span{display:block;font-weight:600;font-size:13px;margin-bottom:5px}
.field input,.field select,.field textarea{width:100%;min-height:50px;font-size:16px;padding:0 14px;border-radius:14px;border:1.5px solid var(--line);background:var(--bg)}
.field textarea{padding:12px 14px;min-height:120px;font:13px/1.5 var(--mono)}
.field input:focus{border-color:var(--blue);outline:0}
.err{color:var(--bad);font-weight:600;font-size:14px;min-height:20px}
.swap{text-align:center;margin-top:14px;font-size:15px;color:var(--muted)}
.swap button{border:0;background:none;color:var(--blue);font-weight:700;cursor:pointer;min-height:44px}
.note{font-size:12px;color:var(--muted);text-align:center;margin-top:8px}
.choices{display:grid;gap:10px;margin:16px 0}
.choice{display:flex;align-items:center;gap:12px;min-height:58px;padding:8px 14px;border-radius:16px;border:1.5px solid var(--line);background:var(--bg);cursor:pointer;text-align:left;font-weight:600}
.choice.on{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 10%,var(--bg))}
.choice .mini{width:44px;flex:none}
.choice small{display:block;font-weight:400;color:var(--muted)}
.langSw{display:inline-flex;border:1.5px solid var(--line);border-radius:999px;padding:2px;gap:2px;background:var(--card)}.langSw button{border:0;background:none;color:var(--ink);font:600 13px/1 var(--fb,inherit);padding:7px 11px;border-radius:999px;cursor:pointer}.langSw button.on{background:var(--btn,#1d5bd8);color:#fff}
.labOpts .opt.sel{outline:3px solid var(--blue,#1d5bd8);outline-offset:1px}
body:has(#lesson:not(.hidden)) #cookieBar,body:has(#satView:not(.hidden)) #cookieBar,body:has(#labView:not(.hidden)) #cookieBar{display:none}
.langSel{appearance:none;-webkit-appearance:none;border:1.5px solid var(--line);background:var(--card) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%236b7a99' stroke-width='1.6' fill='none'/%3E%3C/svg%3E") no-repeat right 10px center;color:var(--ink);font:600 13px/1 var(--ui,inherit);padding:9px 28px 9px 12px;border-radius:999px;cursor:pointer;max-width:150px}
#examView{position:fixed;inset:0;z-index:8000;background:var(--bg);overflow:auto;color:var(--ink)}#examView.hidden{display:none}
body:has(#examView:not(.hidden)) .modal{z-index:9500}body:has(#examView:not(.hidden)) #cookieBar{display:none}body:has(#examView:not(.hidden)) #toasts{z-index:9700}
.fcCard{border:1.5px solid var(--line);border-radius:20px;padding:20px;background:var(--card);min-height:150px}.fcCard.back{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 5%,var(--card))}
.langMenu{position:relative;display:inline-block}
.langBtn,.fcols .langMenu .langBtn{display:inline-flex;align-items:center;gap:7px;height:44px;padding:0 12px;border-radius:12px;border:1px solid var(--line);background:var(--glass,var(--card));color:var(--ink);font:600 13.5px/1 var(--ui,inherit);cursor:pointer;transition:border-color .15s,background .15s}
.langBtn:hover{border-color:color-mix(in srgb,var(--blue) 45%,var(--line))}.langBtn .cv{opacity:.55;transition:transform .2s}.langBtn[aria-expanded=true] .cv{transform:rotate(180deg)}.langBtn[aria-expanded=true]{border-color:var(--blue)}
.langPop{position:absolute;right:0;top:calc(100% + 8px);z-index:9600;min-width:200px;padding:6px;border-radius:16px;border:1px solid var(--line);background:var(--card);box-shadow:0 24px 50px -18px rgba(10,30,80,.45);animation:lpIn .16s ease-out}
.langMenu.up .langPop,.langMenu.flip .langPop{top:auto;bottom:calc(100% + 8px)}.langMenu.wide .langPop{left:0;right:auto}.setrow .langMenu .langPop{left:auto;right:0}
@keyframes lpIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
.langPop button,.fcols .langPop button{display:flex;width:100%;align-items:center;justify-content:space-between;gap:16px;padding:10px 12px;border:0;border-radius:10px;background:none;color:var(--ink);font:500 15px/1.2 var(--ui,inherit);cursor:pointer;text-align:left}
.langPop button:hover,.langPop button:focus-visible{background:color-mix(in srgb,var(--blue) 10%,transparent);outline:none}
.langPop button .ck{opacity:0;color:var(--blue)}.langPop button[aria-checked=true]{font-weight:700}.langPop button[aria-checked=true] .ck{opacity:1}
.langPop .lnote{margin:4px 8px 4px;padding-top:8px;border-top:1px solid var(--line);font-size:11.5px;color:var(--muted)}
@media(max-width:560px){.nav #navLang .lc,.nav #navLang .cv{display:none}.nav #navLang .langBtn{width:44px;padding:0;justify-content:center}}
.wci{display:inline-block;vertical-align:-.25em;flex:none;overflow:visible}#lcHearts{display:inline-flex;align-items:center;gap:4px}#lcHearts .wci{vertical-align:middle}


#app{min-height:100svh;display:grid;grid-template-columns:250px minmax(0,1fr) 350px}
.side{position:sticky;top:0;height:100svh;padding:20px 14px;border-right:1px solid var(--line);display:flex;flex-direction:column;gap:3px;overflow:auto}
.side .brand{padding:4px 12px 20px}
.tab{display:flex;align-items:center;gap:14px;min-height:50px;padding:0 14px;border-radius:14px;border:1.5px solid transparent;background:none;cursor:pointer;font-weight:600;font-size:14px;text-align:left}
.tab svg{width:28px;height:28px;flex:none}
.tab:hover{background:var(--bg2)}
.tab.on{border-color:color-mix(in srgb,var(--blue) 45%,transparent);background:color-mix(in srgb,var(--blue) 10%,transparent);color:var(--blue)}
.side .sp{flex:1}
.proCta{margin:10px 4px;border-radius:18px;padding:14px;background:linear-gradient(135deg,var(--blue),#0d2f7a);color:#fff;display:flex;flex-direction:column;gap:8px}
.proCta b{font:400 24px/1 var(--serif)}.proCta small{opacity:.85;font-size:12px}
main.center{padding:24px clamp(14px,3vw,40px) 120px;min-width:0}
.rail{position:sticky;top:0;height:100svh;overflow:auto;padding:20px 22px 40px;display:flex;flex-direction:column;gap:14px}
.stats{display:flex;justify-content:space-between;gap:4px;align-items:center}
.stat{display:flex;align-items:center;gap:6px;font-weight:700;padding:6px 8px;border-radius:12px;background:none;border:0;font-size:15px}
.stat svg{width:26px;height:26px}
.box{border:1px solid var(--line);border-radius:20px;padding:18px;background:var(--card)}
.box h3{font-family:var(--ui);font-weight:700;font-size:16px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px}
.box h3 a{font-size:13px;color:var(--blue);text-decoration:none;cursor:pointer}
.bar{height:14px;border-radius:99px;background:var(--line);overflow:hidden}
.bar>i{display:block;height:100%;border-radius:99px;background:var(--gold);transition:width .5s}
.qrow{display:flex;gap:12px;align-items:center;margin:12px 0}
.qrow svg{width:34px;height:34px;flex:none}
.qrow .t{flex:1;font-weight:600;font-size:14px}
.qrow .bar{height:12px;margin-top:5px}
.topbar{display:none}.mobnav{display:none}
@media(max-width:1200px){#app{grid-template-columns:86px minmax(0,1fr) 320px}.side .wm,.tab span,.proCta{display:none}.side .brand{justify-content:center;padding:4px 0 20px}}
@media(max-width:920px){#app{grid-template-columns:minmax(0,1fr)}.side,.rail{display:none}
 .topbar{display:flex;position:sticky;top:0;z-index:30;justify-content:space-between;align-items:center;gap:6px;padding:8px 12px;background:var(--bg);border-bottom:1px solid var(--line)}
 .mobnav{display:flex;position:fixed;bottom:0;left:0;right:0;z-index:30;justify-content:space-around;background:var(--bg);border-top:1px solid var(--line);padding:6px 4px calc(6px + env(safe-area-inset-bottom))}
 .mobnav .tab{padding:0 10px}.mobnav .tab span{display:none}
 main.center{padding-bottom:110px}}
.unitHead{position:relative;border-radius:22px;padding:18px 20px;color:#fff;background:var(--uc);box-shadow:0 5px 0 color-mix(in srgb,var(--uc) 65%,#000);display:flex;justify-content:space-between;align-items:center;gap:12px;margin:28px 0 10px;overflow:hidden}
.unitHead::after{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px);background-size:22px 22px;pointer-events:none}
.unitHead small{display:block;font:600 11px var(--mono);opacity:.85}
.unitHead b{font:400 28px/1.05 var(--serif)}
.unitHead .acts{display:flex;gap:8px;position:relative;z-index:1;flex-wrap:wrap;justify-content:flex-end}
.unitHead .btn{background:rgba(255,255,255,.18);box-shadow:0 4px 0 rgba(0,0,0,.2);border:1.5px solid rgba(255,255,255,.4);min-height:42px;padding:0 14px;font-size:14px}
.path{position:relative;display:flex;flex-direction:column;align-items:center;gap:18px;padding:22px 0 10px}
.node{--o:0px;position:relative;transform:translateX(var(--o));width:76px;height:70px;border-radius:50%;border:0;cursor:pointer;background:var(--uc);box-shadow:0 7px 0 color-mix(in srgb,var(--uc) 60%,#000);display:grid;place-items:center}
.node:active{transform:translateX(var(--o)) translateY(5px);box-shadow:0 2px 0 color-mix(in srgb,var(--uc) 60%,#000)}
.node svg{width:36px;height:36px}
.node.locked{background:var(--line);box-shadow:0 7px 0 color-mix(in srgb,var(--line) 65%,#000)}
.node.locked svg{opacity:.55}
.node.legend{background:linear-gradient(135deg,#f6c544,#c98a10);box-shadow:0 7px 0 #8a5e08}
.node.cur::after{content:"";position:absolute;inset:-10px;border-radius:50%;border:5px solid color-mix(in srgb,var(--uc) 35%,transparent);animation:ring 1.8s ease-in-out infinite}
@keyframes ring{50%{inset:-14px;opacity:.5}}
.node .start{position:absolute;top:-46px;left:50%;transform:translateX(-50%);background:var(--card);border:1.5px solid var(--line);color:color-mix(in srgb,var(--uc) 60%,var(--ink));font-weight:700;padding:6px 14px;border-radius:12px;white-space:nowrap;animation:bob2 1.6s ease-in-out infinite;font-size:14px}
@keyframes bob2{50%{transform:translate(-50%,-4px)}}
.pathMate{position:absolute;width:130px;pointer-events:none}
@media(max-width:600px){.pathMate{width:84px}}
.courseBar{display:flex;gap:8px;overflow-x:auto;padding-bottom:6px;margin-bottom:12px}
.courseBar button{flex:none;display:flex;align-items:center;gap:8px;min-height:44px;padding:0 14px 0 6px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);cursor:pointer;font-weight:600;font-size:13px;max-width:240px}
.courseBar button span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.courseBar button .mini{width:30px;flex:none}
.courseBar button.on{border-color:var(--c);background:color-mix(in srgb,var(--c) 10%,var(--card))}
.courseHead h1{font-size:clamp(34px,4vw,48px)}
.meta{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0}
.meta span{font:600 11px var(--mono);padding:6px 10px;border-radius:99px;background:var(--bg2);border:1px solid var(--line)}
.desc{color:var(--muted);font-size:15px;margin:10px 0 0;max-width:70ch}
.banner{display:flex;gap:14px;align-items:center;flex-wrap:wrap;border-radius:18px;padding:14px 16px;margin-top:16px;border:1.5px solid var(--gold);background:var(--goldsoft)}
.banner svg{width:36px;height:36px;flex:none}.banner .t{flex:1;font-weight:600;font-size:14px}
.catTabs{display:flex;gap:8px;overflow-x:auto;padding:4px 0 10px;margin:14px 0}
.catTabs button{flex:none;min-height:44px;padding:0 16px;border-radius:99px;border:1.5px solid var(--line);background:var(--card);font-weight:600;cursor:pointer}
.catTabs button.on{background:var(--c);border-color:var(--c);color:#fff}
.search{width:100%;min-height:50px;border-radius:14px;border:1.5px solid var(--line);background:var(--card);padding:0 16px;font-size:16px}
.clist{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr));gap:14px;margin-top:14px}
.course{display:flex;flex-direction:column;gap:6px;padding:18px;border-radius:18px;border:1px solid var(--line);background:var(--card)}
.course h3{font-family:var(--ui);font-weight:700;font-size:16px;line-height:1.3}
.course p{margin:0;color:var(--muted);font-size:14px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.course .row{display:flex;gap:8px;margin-top:auto;padding-top:8px;flex-wrap:wrap}
.course .btn{min-height:40px;padding:0 14px;font-size:14px}
.tag{font:600 11px var(--mono);color:color-mix(in srgb,var(--c) 62%,var(--ink))}
.pageH{font-size:clamp(36px,4.4vw,54px);margin-bottom:6px}
.sub{color:var(--muted);margin:0 0 18px}
.subtabs{display:inline-flex;gap:4px;padding:4px;border-radius:14px;background:var(--bg2);border:1px solid var(--line);margin-bottom:18px;flex-wrap:wrap}
.subtabs button{min-height:42px;padding:0 16px;border-radius:10px;border:0;background:none;cursor:pointer;font-weight:600;color:var(--muted)}
.subtabs button.on{background:var(--card);color:var(--ink);box-shadow:0 2px 6px rgba(10,30,80,.12)}
.leagueRow{display:flex;gap:8px;justify-content:center;margin:10px 0 18px;flex-wrap:wrap}
.lgem{width:52px;height:52px;opacity:.35}.lgem.on{opacity:1;transform:scale(1.2)}
.lgi{width:48px;height:48px;flex:none}
.lb{list-style:none;padding:0;margin:0;border:1px solid var(--line);border-radius:20px;overflow:hidden;background:var(--card)}
.lb li{display:flex;align-items:center;gap:14px;padding:11px 18px;border-bottom:1px solid var(--line);font-weight:600}
.lb li.me{background:color-mix(in srgb,var(--blue) 12%,transparent)}
.lb .rk{width:28px;text-align:center;font:600 13px var(--mono);color:var(--muted)}
.lb .rk.top{color:var(--gold2)}
.lb .av{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:700;flex:none}
.lb .nm{flex:1;display:flex;align-items:center;gap:8px}.lb .nm small{font:600 10px var(--mono);padding:3px 6px;border-radius:6px;background:var(--gold);color:#2b1d00}
.lb .xp{font:600 14px var(--mono)}
.lb .zone{font:600 11px var(--mono);color:var(--good);padding:6px 18px;background:var(--bg2)}.lb .zone.dn{color:var(--bad)}
.lb .act{min-height:36px;padding:0 12px;font-size:13px}
.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:14px}
.item{display:flex;gap:16px;align-items:center;padding:18px;border-radius:18px;border:1px solid var(--line);background:var(--card)}
.item>svg,.item>.ch{width:56px;flex:none}
.item .t{flex:1}.item b{display:block;font-size:16px}.item small{color:var(--muted);font-size:13px;display:block}
.item .btn{min-height:42px;padding:0 14px;font-size:14px}
.badges{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:12px}
.badge{text-align:center;padding:14px 8px;border-radius:18px;border:1px solid var(--line);background:var(--card)}
.badge svg{width:64px;height:64px}.badge.off svg{opacity:.4;filter:grayscale(1)}.badge.off b{color:var(--muted)}.badge.off small{color:var(--muted)}
.badge b{display:block;font-size:13px}.badge small{color:var(--muted);font-size:12px;display:block}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;max-width:360px}
.cal i{aspect-ratio:1;border-radius:9px;background:var(--line);font:600 11px var(--mono);font-style:normal;display:grid;place-items:center;color:var(--muted)}
.cal i.on{background:var(--gold);color:#2b1d00}.cal i.today{outline:2px solid var(--blue)}
.bigstats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:16px 0}
.bigstats div{padding:16px;border-radius:16px;border:1px solid var(--line);background:var(--card);display:flex;gap:10px;align-items:center}
.bigstats svg{width:30px;height:30px;flex:none}.bigstats b{font:400 30px/1 var(--serif);display:block}.bigstats small{color:var(--muted);font-size:12px}
.wkbars{display:flex;gap:8px;align-items:flex-end;height:150px;padding:12px 12px 26px;border-radius:16px;border:1px solid var(--line);background:var(--card)}
.wkbars i{flex:1;position:relative;border-radius:8px 8px 3px 3px;background:linear-gradient(var(--gold),var(--blue));min-height:3px}
.wkbars i span{position:absolute;bottom:-20px;left:0;right:0;text-align:center;font:600 10px var(--mono);color:var(--muted);font-style:normal}
.wkbars i em{position:absolute;top:-18px;left:0;right:0;text-align:center;font:600 10px var(--mono);font-style:normal}
.setrow{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--line);font-weight:600;flex-wrap:wrap}
.setrow input,.setrow select{min-height:44px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);padding:0 12px;font-size:16px}
.toggle{width:54px;height:32px;border-radius:99px;border:0;background:var(--line);position:relative;cursor:pointer;flex:none}
.toggle::after{content:"";position:absolute;left:4px;top:4px;width:24px;height:24px;border-radius:50%;background:#fff;transition:left .2s}
.toggle.on{background:var(--good)}.toggle.on::after{left:26px}
.hues{display:flex;gap:8px;flex-wrap:wrap}
.hues button{width:40px;height:40px;border-radius:50%;border:3px solid transparent;cursor:pointer}
.hues button.on{border-color:var(--ink)}
#toasts{position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:130;display:flex;flex-direction:column;gap:8px;align-items:center;pointer-events:none}
.toast{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 18px;font-weight:600;box-shadow:0 14px 40px rgba(0,0,0,.25);display:flex;gap:10px;align-items:center;animation:pop .25s;max-width:calc(100vw - 24px)}
.toast svg,.toast img{width:28px;height:28px;flex:none}
.storyLine{display:flex;gap:12px;align-items:flex-start;margin:12px 0}
.storyLine .ch{width:64px;flex:none}
.storyLine .say{flex:1;padding:12px 16px;border-radius:16px;border:1px solid var(--line);background:var(--card);font-size:17px}
.storyLine .say small{display:block;color:var(--muted);font-size:14px;margin-top:4px}
.storyLine.me{flex-direction:row-reverse}.storyLine.me .say{background:color-mix(in srgb,var(--blue) 10%,var(--card))}
.proHero{position:relative;overflow:hidden;border-radius:26px;padding:clamp(22px,4vw,40px);background:linear-gradient(135deg,#0d2f7a,#1f5fd6 55%,#c98a10);color:#fff}
.proHero h1{font-size:clamp(40px,5vw,62px)}.proHero h1 em{color:#ffe08a}
.proHero p{color:#dbe6ff;max-width:min(36em,calc(100% - 130px))}
.proHero .ch{position:absolute;right:12px;bottom:-10px;width:120px}
@media(max-width:600px){.proHero .ch{width:90px;opacity:.6}}
.feats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:12px;margin:20px 0}
.feats div{padding:16px;border-radius:16px;border:1px solid var(--line);background:var(--card);display:flex;gap:12px;align-items:flex-start}
.feats svg{width:30px;height:30px;flex:none}.feats b{display:block}.feats small{color:var(--muted)}
.adm table{width:100%;border-collapse:collapse;font-size:14px}.adm td,.adm th{padding:8px;border-bottom:1px solid var(--line);text-align:left}
.adm code{font:600 13px var(--mono);background:var(--bg2);padding:3px 6px;border-radius:6px}


#lesson{position:fixed;inset:0;z-index:70;background:var(--bg);display:flex;flex-direction:column}
#lesson.legendary{background:radial-gradient(120% 80% at 50% 0%,color-mix(in srgb,var(--gold) 18%,var(--bg)),var(--bg))}
.lTop{display:flex;align-items:center;gap:16px;max-width:1000px;width:100%;margin:0 auto;padding:20px 20px 8px}
.lTop .x{width:44px;height:44px;border:0;background:none;font-size:30px;cursor:pointer;color:var(--muted)}
.lTop .bar{flex:1;height:16px}.lTop .bar>i{background:var(--good)}
.hearts{display:flex;align-items:center;gap:6px;font-weight:700;color:var(--bad)}
.hearts svg{width:28px;height:28px}
.combo{font:600 12px var(--mono);color:var(--gold2);min-width:80px;text-align:right}
.timer{font:600 20px var(--mono);color:var(--blue);min-width:60px;text-align:right}
.lBody{flex:1;overflow:auto;display:flex;justify-content:center;padding:14px 20px}
.ex{width:100%;max-width:640px;display:flex;flex-direction:column;gap:18px}
.ex .kind{font:600 12px var(--mono);color:var(--blue)}
.ex .kind .hard{color:var(--bad);margin-left:8px}
.ex h2{font-family:var(--ui);font-weight:700;font-size:clamp(21px,2.8vw,26px);line-height:1.3}
.speak{display:flex;gap:12px;align-items:flex-end}
.speak .ch{width:104px;flex:none}
.speak .say{position:relative;flex:1;padding:16px 18px;border:1.5px solid var(--line);border-radius:18px;font-size:17px;font-weight:500;background:var(--card)}
.opts{display:grid;gap:12px}
.opt{display:flex;align-items:center;gap:14px;min-height:60px;padding:10px 16px;border-radius:16px;border:1.5px solid var(--line);border-bottom-width:4px;background:var(--card);cursor:pointer;font-weight:600;font-size:16px;text-align:left}
.opt .k{width:30px;height:30px;flex:none;border-radius:9px;border:1.5px solid var(--line);display:grid;place-items:center;font:600 12px var(--mono);color:var(--muted)}
.opt:hover{background:var(--bg2)}
.opt.sel{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 10%,var(--card));color:var(--blue)}
.opt.ok{border-color:var(--good);color:var(--good2)}.opt.no{border-color:var(--bad);color:var(--bad2)}
.pairs{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.pairs .opt{justify-content:center;text-align:center;min-height:62px;font-size:14px}
.pairs .opt.done{opacity:.3;pointer-events:none;border-color:var(--good)}
.pairs .opt.shake{animation:shake .35s}
@keyframes shake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.typeIn{width:100%;min-height:110px;border-radius:16px;border:1.5px solid var(--line);background:var(--card);padding:16px;font-size:18px;resize:vertical}
.bank{display:flex;flex-wrap:wrap;gap:10px;min-height:60px}
.answerLine{min-height:64px;border-bottom:2px solid var(--line);padding-bottom:10px;display:flex;flex-wrap:wrap;gap:10px;align-content:flex-start}
.word{min-height:48px;padding:0 16px;border-radius:14px;border:1.5px solid var(--line);border-bottom-width:4px;background:var(--card);font-weight:600;cursor:pointer;font-size:16px}
.word.used{visibility:hidden}
.listen{display:flex;gap:14px;align-items:center}
.listen button{width:110px;height:110px;border-radius:24px;border:0;background:var(--blue);box-shadow:0 6px 0 var(--blue2);cursor:pointer;display:grid;place-items:center}
.listen button.slow{width:70px;height:70px;border-radius:18px}
.listen svg{width:52px;height:52px;fill:#fff}
.lFoot{border-top:1px solid var(--line);padding:18px 20px calc(18px + env(safe-area-inset-bottom))}
.lFoot .in{max-width:1000px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
.lFoot .fb{display:flex;align-items:center;gap:14px;flex:1;min-width:240px}
.lFoot .fb .ic{width:60px;height:60px;border-radius:50%;background:var(--card);display:grid;place-items:center;flex:none}
.lFoot .fb .ic svg{width:36px;height:36px}
.lFoot .fb b{font-size:20px;font-weight:700;display:block}
.lFoot .fb small{font-size:15px;display:block}
.lFoot.ok{background:color-mix(in srgb,var(--good) 15%,var(--bg));border-color:transparent;color:var(--good2)}
.lFoot.no{background:color-mix(in srgb,var(--bad) 13%,var(--bg));border-color:transparent;color:var(--bad2)}
.lFoot .acts{display:flex;gap:10px;flex-wrap:wrap}
.lFoot .btn{min-width:140px;min-height:52px}
.askW{background:none;border:1.5px solid currentColor;color:inherit;border-radius:12px;min-height:42px;padding:0 12px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:8px;margin-top:8px}
.wattNote{font-family:var(--hand);font-size:22px;line-height:1.15;color:var(--ink);background:var(--card);border:2px dashed var(--gold);border-radius:16px;padding:10px 14px;margin-top:8px;max-width:640px}
.done{text-align:center;display:flex;flex-direction:column;align-items:center;gap:18px;padding-top:3vh}
.done .ch,.done>.charSvg{width:170px}
.done h2{font-family:var(--serif);font-size:clamp(40px,5vw,56px);color:var(--gold2)}
.chips{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.chip{width:150px;border-radius:16px;border:2px solid var(--c);overflow:hidden;background:var(--c)}
.chip small{display:block;color:#fff;font:600 11px var(--mono);padding:5px}
.chip b{display:flex;gap:6px;justify-content:center;align-items:center;background:var(--card);color:var(--c);font-size:22px;padding:12px 4px;border-radius:14px 14px 0 0}
.chip svg{width:24px;height:24px}
.adCard{max-width:520px;border-radius:24px;padding:24px;background:linear-gradient(135deg,#0d2f7a,#1f5fd6);color:#fff;text-align:left;display:flex;gap:16px;align-items:center}
.adCard .ch{width:90px;flex:none}

/* ---- v3: auth, builder, friends, ads, owner ---- */
.gbtn{width:100%;gap:12px;margin-top:14px}
.orline{display:flex;align-items:center;gap:12px;color:var(--muted);font:600 12px var(--mono);margin:14px 0 2px}.orline::before,.orline::after{content:"";flex:1;height:1px;background:var(--line)}
.bld{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:22px;margin-top:10px}
.bldPrev{display:flex;flex-direction:column;align-items:center;gap:12px;position:sticky;top:0}
.bldPrev .ring{width:100%;max-width:240px;border-radius:28px;padding:16px;background:radial-gradient(circle at 50% 40%,var(--goldsoft),var(--bg2));border:1px solid var(--line)}
.bldCtl{display:flex;flex-direction:column;gap:14px}.bldCtl .grp b{display:block;font-size:13px;margin-bottom:8px}
.sw{display:flex;flex-wrap:wrap;gap:8px}.sw button{width:40px;height:40px;border-radius:50%;border:3px solid transparent;cursor:pointer;box-shadow:0 0 0 1px var(--line)}.sw button.on{border-color:var(--ink)}
.pills{display:flex;flex-wrap:wrap;gap:6px}.pills button{min-height:38px;padding:0 12px;border-radius:99px;border:1.5px solid var(--line);background:var(--card);cursor:pointer;font-weight:600;font-size:13px}
.pills button.on{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 12%,var(--card));color:var(--blue)}.pills button:disabled{opacity:.45;cursor:not-allowed}
@media(max-width:700px){.bld{grid-template-columns:1fr}.bldPrev{position:static}.bldPrev .ring{max-width:170px}}
.lb .av.bulbav{background:var(--bg2);border:1px solid var(--line);padding:2px;cursor:pointer;overflow:hidden}
.lb .av.bulbav .charSvg{width:100%}
.mecard{display:flex;gap:18px;align-items:center;flex-wrap:wrap;border-radius:24px;padding:18px 20px;background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 10%,var(--card)),color-mix(in srgb,var(--gold) 14%,var(--card)));border:1px solid var(--line)}
.mecard .t{flex:1;min-width:180px}
.fgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:10px}
.fcard{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:18px;border:1px solid var(--line);background:var(--card)}
.fcard .fav{width:54px;height:54px;flex:none;border-radius:16px;border:1px solid var(--line);background:var(--bg2);padding:2px;cursor:pointer}
.fcard .t{flex:1;min-width:0}.fcard b{display:block;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fcard small{color:var(--muted);font-size:12px}
.fcard .acts{display:flex;gap:6px}.fcard .act{min-height:36px;padding:0 10px;font-size:12px}
.adBig{position:relative;overflow:hidden;width:min(100%,640px);min-height:400px;border-radius:30px;color:#fff;text-align:left;padding:28px;display:flex;flex-direction:column;justify-content:flex-end;box-shadow:0 30px 70px -20px rgba(5,12,29,.55);isolation:isolate}
.adBig .wash{position:absolute;inset:0;background-size:cover;opacity:.6;mix-blend-mode:screen;z-index:-2}
.adGrid{position:absolute;inset:0;z-index:-1;background-image:linear-gradient(rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px);background-size:28px 28px;mask-image:linear-gradient(transparent,#000 40%,transparent)}
.adCast{position:absolute;right:16px;top:14px;display:flex;align-items:flex-end}
.adc{width:120px;margin-left:-30px;animation:float 4s ease-in-out infinite;filter:drop-shadow(0 12px 18px rgba(0,0,0,.35))}
.adc .charSvg{animation:none}
.adTxt{max-width:440px}
.adK{font:600 11px var(--mono);letter-spacing:.06em;color:#ffe08a;display:block;margin-bottom:8px}
.adBig h3{font:400 clamp(34px,4.4vw,46px)/1.02 var(--serif);color:#fff;margin:0 0 10px}
.adBig p{color:rgba(255,255,255,.88);font-size:16px;margin:0 0 18px}
.adRow{display:flex;gap:10px;flex-wrap:wrap}.adNo{background:rgba(255,255,255,.14);box-shadow:0 4px 0 rgba(0,0,0,.2);border:1px solid rgba(255,255,255,.35)}
.adTag{position:absolute;left:18px;top:14px;font:600 10px var(--mono);padding:4px 8px;border-radius:6px;background:rgba(0,0,0,.25);color:rgba(255,255,255,.85)}
@media(max-width:600px){.adBig{min-height:460px;padding:22px}.adc{width:90px}.adCast{top:30px}}
.adMini{position:relative;overflow:hidden;border-radius:20px;padding:16px 16px 16px 96px;color:#fff;display:flex;flex-direction:column;gap:6px;min-height:120px}
.adMini .adMc{position:absolute;left:8px;bottom:6px;width:82px}.adMini .adMc .adc{width:82px;margin:0}
.adMini b{font:400 21px/1.08 var(--serif)}.adMini .adK{margin:0}.adMini .btn{align-self:flex-start}.adMini .adTag{left:auto;right:10px;top:10px}
.ost{font:600 11px var(--mono);color:var(--muted);margin-left:8px}.ost.on{color:var(--good2)}
.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px}@media(max-width:600px){.two{grid-template-columns:1fr}}
.otabs{display:flex;flex-wrap:wrap}
.adm .box{margin-top:12px}.scroll{overflow-x:auto}
.rail>*{flex:none}

/* ---- v4: sections, levels, code, certificate ---- */
.secStrip{display:flex;align-items:stretch;gap:10px;overflow-x:auto;padding:4px 2px 12px;scroll-snap-type:x proximity}
.secCard{flex:none;width:210px;scroll-snap-align:start;display:flex;flex-direction:column;gap:6px;text-align:left;padding:14px;border-radius:18px;border:1.5px solid var(--line);background:var(--card);cursor:pointer}
.secCard small{font:600 10px var(--mono);color:var(--muted)}.secCard b{font:400 22px/1.05 var(--serif)}.secCard em{font-style:normal;font-size:12px;color:var(--muted)}
.secCard .bar{display:block;width:100%;height:8px}.secCard.s-done{border-color:color-mix(in srgb,var(--c) 45%,var(--line))}.secCard.s-cur{border-color:var(--c);box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 18%,transparent)}
.secCard.s-locked{opacity:.75}.secCard.s-new{border-style:dashed}.agree{display:flex;gap:10px;align-items:flex-start;margin:4px 0 14px;padding:12px 14px;border:1.5px solid var(--line);border-radius:14px;background:var(--bg2);font-size:13.5px;line-height:1.45;text-align:left;cursor:pointer}.agree input{width:20px;height:20px;flex:none;margin-top:1px;accent-color:var(--blue)}.agree a{color:var(--blue);font-weight:600}.agree.shake{animation:shk .4s;border-color:var(--bad)}@keyframes shk{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.lgTabs{display:flex;gap:6px;flex-wrap:wrap}.lgTabs button{border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:8px 14px;font:600 14px var(--ui);cursor:pointer}.lgTabs button.on{background:var(--btn);border-color:var(--btn);color:#fff}
.lgDoc{text-align:left;max-height:62vh;overflow:auto;padding-right:6px;font-size:15px;line-height:1.6;color:var(--ink)}.lgDoc h3{font:600 17px var(--ui);margin:20px 0 6px}.lgDoc ul{padding-left:20px;margin:6px 0}.lgDoc li{margin:4px 0}.lgDoc a{color:var(--blue)}.lgMeta{font:600 12px var(--mono);color:var(--muted);margin:0 0 10px}.lgBox{border:1.5px solid var(--gold);background:color-mix(in srgb,var(--gold) 12%,var(--card));border-radius:14px;padding:12px 16px;margin:10px 0}.lgBox ul{margin:6px 0 0}.lgTable{width:100%;border-collapse:collapse;font-size:14px}.lgTable th,.lgTable td{border-bottom:1px solid var(--line);padding:8px 6px;text-align:left;vertical-align:top}
#cookieBar{position:fixed;right:16px;bottom:16px;z-index:9000;max-width:360px;display:flex;flex-direction:column;align-items:stretch;gap:10px;padding:14px 16px;border-radius:18px;background:var(--card);border:1px solid var(--line);box-shadow:0 20px 50px -20px rgba(13,47,122,.45)}#cookieBar p{margin:0;font-size:12.5px;line-height:1.45;color:var(--ink)}#cookieBar .btn{align-self:flex-end;min-height:40px!important;padding:0 20px}#cookieBar a{color:var(--blue);font-weight:600}#cookieBar .btn{flex:none;min-height:44px}@media(max-width:600px){#cookieBar{left:12px;right:12px;bottom:12px;max-width:none}}
footer .legal a{color:inherit;text-decoration:underline;text-underline-offset:2px}
.labRow{margin:14px 0 6px;padding:16px;border:1.5px solid color-mix(in srgb,var(--c) 40%,var(--line));border-radius:20px;background:color-mix(in srgb,var(--c) 7%,var(--card))}.labRowH{display:flex;gap:10px;align-items:center;margin-bottom:10px}.labRowH b{display:block;font-size:17px}.labRowH small{color:var(--muted);font-size:13px}.labChips{display:flex;gap:10px;flex-wrap:wrap}.labChip{border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:14px;padding:10px 14px;text-align:left;cursor:pointer;min-width:170px;font:inherit}.labChip:hover{border-color:var(--blue)}.labChip b{display:block;font-size:15px}.labChip small{color:var(--muted);font-size:12px}
#labView{position:fixed;inset:0;z-index:8000;background:var(--bg);overflow:auto;color:var(--ink)}#labView.hidden{display:none}.labTop{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:16px;flex-wrap:wrap;padding:12px 20px;background:var(--card);border-bottom:1px solid var(--line)}.labTop .x{position:static;font-size:28px;background:none;border:0;color:var(--ink);cursor:pointer;width:40px;height:40px}.labTop small{display:flex;gap:6px;align-items:center;font:600 11px var(--mono);letter-spacing:.06em;color:var(--muted)}.labTop b{font:400 24px/1.1 var(--serif)}
.labSteps{display:flex;gap:6px;list-style:none;margin:0 0 0 auto;padding:0;counter-reset:ls}.labSteps li{white-space:nowrap;counter-increment:ls;font:600 12px var(--ui);padding:6px 10px;border-radius:999px;border:1px solid var(--line);color:var(--muted)}.labSteps li::before{content:counter(ls) ". "}.labSteps li.on{background:var(--btn);color:#fff;border-color:var(--blue)}.labSteps li.done{color:var(--good);border-color:var(--good)}
.labBody{max-width:1100px;margin:0 auto;padding:22px 20px 60px}.labCard{max-width:680px;margin:10px auto;background:var(--card);border:1px solid var(--line);border-radius:24px;padding:26px}.labCard h2{margin:0 0 8px;font:600 22px/1.35 var(--ui)}.labCard h2.big{font:400 34px/1.1 var(--serif)}.labCard h3{margin:18px 0 6px;font:600 17px var(--ui)}.labOpts{display:grid;gap:10px;margin:12px 0}.labOpts .opt.sel{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 12%,var(--card))}.labQn{font:600 11px var(--mono);color:var(--muted)}.labCon{margin-top:16px;border-top:1px solid var(--line);padding-top:6px}
.labGrid{display:grid;grid-template-columns:1.6fr 1fr;gap:16px}.labSim{background:var(--card);border:1px solid var(--line);border-radius:22px;overflow:hidden;min-height:340px;position:relative}.labSim canvas{display:block;width:100%;height:340px}.labCtl{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:18px}.labCtl input[type=range]{width:100%;accent-color:var(--blue)}.labCtl select{width:100%;min-height:44px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);padding:0 10px;font:500 15px var(--ui)}
.labData{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:16px}.labTbl{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:12px;max-height:260px;overflow:auto}.labTbl table{width:100%;border-collapse:collapse;font:500 13px var(--mono)}.labTbl th{font:600 11px var(--ui);color:var(--muted);text-align:left;padding:6px;border-bottom:1px solid var(--line);position:sticky;top:-12px;background:var(--card)}.labTbl td{padding:6px;border-bottom:1px solid var(--line)}#labPlot{width:100%;height:260px;background:var(--card);border:1px solid var(--line);border-radius:22px}.labFoot{display:flex;justify-content:space-between;gap:10px;margin-top:16px;flex-wrap:wrap}
@media(max-width:820px){.labGrid,.labData{grid-template-columns:1fr}.labSteps{margin:0;width:100%}.labSim canvas{height:280px}.labSim{min-height:280px}}
.passage{background:var(--bg2);border:1px solid var(--line);border-radius:16px;padding:14px 16px;margin:0 0 12px;font:400 17px/1.6 var(--serif);color:var(--ink);text-align:left}.passage u{text-decoration-thickness:2px;text-underline-offset:3px}.satTblW{overflow:auto;margin:0 0 12px}.satTbl{border-collapse:collapse;font:500 14px var(--ui);min-width:100%}.satTbl th,.satTbl td{border:1px solid var(--line);padding:7px 10px;text-align:left}.satTbl th{background:var(--bg2);font-weight:700}
#satView{position:fixed;inset:0;z-index:8000;background:var(--bg);overflow:auto;color:var(--ink)}#satView.hidden{display:none}.satTop{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:10px 20px;background:var(--card);border-bottom:1px solid var(--line)}.satTop small{display:block;font:600 11px var(--mono);letter-spacing:.06em;color:var(--muted)}.satTop b{font:600 17px var(--ui)}.satTop .x{position:static;font-size:28px;background:none;border:0;color:var(--ink);cursor:pointer;width:40px;height:40px}.satTimer{display:flex;gap:8px;align-items:center;font:700 20px var(--mono)}.satTimer .link{font:600 12px var(--ui)}
.satBody{max-width:1180px;margin:0 auto;padding:22px 20px 90px}.satQ{display:grid;gap:22px}.satQ.two{grid-template-columns:1fr 1fr}.satL{border-right:1px solid var(--line);padding-right:22px}.satR h2{font:600 18px/1.45 var(--ui);margin:10px 0 14px}.satQh{display:flex;justify-content:space-between;align-items:center;gap:10px;border-bottom:2px dashed var(--line);padding-bottom:8px}.satQh b{background:var(--ink);color:var(--bg);border-radius:6px;padding:2px 9px;font:700 14px var(--mono)}.satFlag{background:none;border:0;color:var(--muted);font:600 13px var(--ui);cursor:pointer}.satFlag.on{color:var(--gold2)}
.satOpts{display:grid;gap:10px}.satOpt{display:flex;gap:12px;align-items:center;text-align:left;border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:14px;padding:12px 14px;font:500 15px/1.45 var(--ui);cursor:pointer}.satOpt span{flex:none;width:28px;height:28px;border-radius:50%;border:1.5px solid var(--ink);display:grid;place-items:center;font-weight:700;font-size:13px}.satOpt.sel{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 10%,var(--card))}.satOpt.sel span{background:var(--btn);border-color:var(--btn);color:#fff}
.satFoot{position:fixed;left:0;right:0;bottom:0;display:flex;gap:10px;align-items:center;padding:10px 20px;background:var(--card);border-top:1px solid var(--line)}.satGridP{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:8px;margin:12px 0}.satGridP button{height:44px;border-radius:10px;border:1.5px dashed var(--muted);background:var(--card);color:var(--ink);font:600 14px var(--mono);cursor:pointer;position:relative}.satGridP button.done{border-style:solid;background:var(--btn);border-color:var(--btn);color:#fff}.satGridP button.flag::after{content:'';position:absolute;top:-8px;right:-4px;color:var(--gold2);font-size:14px}.satGridP button.cur{outline:3px solid var(--gold);outline-offset:1px}
.satRes h3{margin:22px 0 8px}.satSecs{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:18px}.satSecs>div{border:1px solid var(--line);border-radius:16px;padding:14px}.satSecs small{display:block;margin-top:8px;color:var(--muted);font-size:12.5px}.satSecs small.ok{color:var(--good)}.satSecs .tr,.satRes .tr{display:block;height:10px;border-radius:99px;background:var(--bg2);overflow:hidden}.satSecs .tr i,.satRes .tr i{display:block;height:100%;background:linear-gradient(90deg,var(--blue),var(--gold))}
.satRv{border:1px solid var(--line);border-radius:14px;padding:10px 14px;margin:8px 0;background:var(--card)}.satRv summary{cursor:pointer;font-weight:600}.satRv.ok summary span{color:var(--good)}.satRv.no summary span{color:var(--bad)}
.satStats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:18px}.satStats>div{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px}.satStats small{color:var(--muted);font-size:12px}.satStats b{display:block;font:400 34px/1.1 var(--serif)}.satDrills{display:flex;flex-wrap:wrap;gap:10px}.satCard{align-items:center}.satTips ul{margin:0;padding-left:20px;display:grid;gap:8px;line-height:1.5}
@media(max-width:820px){.satQ.two{grid-template-columns:1fr}.satL{border-right:0;padding-right:0}.satSecs{grid-template-columns:1fr}.satStats{grid-template-columns:1fr 1fr}}
#labView~.modal,#satView~.modal,body:has(#labView:not(.hidden)) .modal,body:has(#satView:not(.hidden)) .modal{z-index:9500}body:has(#labView:not(.hidden)) #toasts,body:has(#satView:not(.hidden)) #toasts{z-index:9700}
.clsCard{margin-top:14px}.clsH{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px}.clsH b{display:block;font-size:18px}.clsH small{color:var(--muted)}.clsTblW{overflow:auto}.clsTbl{width:100%;border-collapse:collapse;font-size:14px}.clsTbl th,.clsTbl td{padding:8px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap}.clsTbl th{font-size:12px;color:var(--muted)}.clsTbl td.ok{color:var(--good);font-weight:700}.clsTbl td.late{color:var(--bad);font-weight:700}.wattNote.ai{border-color:var(--gold)}
.mcard i{color:color-mix(in srgb,var(--c) 62%,var(--ink))!important}
.cmpNote{margin:12px 0 0;font-size:12px;line-height:1.5;color:var(--muted);text-align:left}.askRow{display:flex;flex-wrap:wrap;gap:8px}.askRow .askW[disabled]{opacity:.7;cursor:default}.wattNote.steps{font:400 15px/1.5 var(--ui)}.wattNote.steps b{display:block;margin-bottom:6px;font:700 15px var(--ui)}.wattNote.steps ol{margin:0;padding-left:20px;display:grid;gap:4px}.wattNote.steps li{line-height:1.45}.wattNote .tip{margin:8px 0 0;display:flex;gap:6px;align-items:flex-start;font-weight:600}.courseBar .cbLab{flex:none;align-self:center;font:600 11px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);padding-right:4px}.courseBar small.cbp{display:block;font-size:11px;font-weight:500;opacity:.75;overflow:hidden;text-overflow:ellipsis}.courseBar button{min-height:52px}.secCard.sel{background:color-mix(in srgb,var(--c) 9%,var(--card))}
.secCard.secFinal{background:linear-gradient(135deg,#0d2f7a,#1f5fd6);color:#fff;border:0}.secCard.secFinal small,.secCard.secFinal em{color:#ffe08a}
.secPanel{display:flex;gap:18px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin:8px 0 6px;padding:20px 22px;border-radius:22px;border:1px solid var(--line);background:linear-gradient(135deg,color-mix(in srgb,var(--c) 10%,var(--card)),var(--card))}
.secPanel small{font:600 11px var(--mono);color:var(--muted)}.secPanel h2{font-size:clamp(30px,3.4vw,40px)}.secPanel p{margin:6px 0 0;color:var(--muted);max-width:44em}.secPanel .comb{font-size:13px}
.secPanel .acts{display:flex;gap:8px;flex-wrap:wrap}
.node .lvl{position:absolute;bottom:-24px;left:50%;transform:translateX(-50%);font:600 11px var(--mono);color:var(--muted);white-space:nowrap}
.path{gap:30px}
.codeb{margin:0;padding:16px 18px;border-radius:14px;background:#0b1838;color:#e8efff;font:500 15px/1.55 var(--mono);overflow-x:auto;white-space:pre}
.cert{position:relative;overflow:hidden;border-radius:18px;background:#fffdf6;color:#0a1838;padding:clamp(14px,3vw,26px);box-shadow:0 20px 50px -20px rgba(10,24,56,.4)}
.cert .wash{position:absolute;inset:0;opacity:.5;background-size:cover}
.certIn{position:relative;border:6px double #c98a10;outline:2px solid #1f5fd6;outline-offset:6px;border-radius:10px;padding:clamp(18px,4vw,40px) clamp(14px,3vw,30px);text-align:center}
.certTop{display:flex;align-items:center;justify-content:center;gap:10px;font:600 16px var(--ui);letter-spacing:.12em;color:#1f5fd6}.certTop svg{width:34px;height:34px}
.certK{display:block;font:600 13px var(--mono);letter-spacing:.1em;color:var(--gold2);margin-top:6px}
.certL{margin:10px 0 0;color:#53638b;font-size:15px}
.certName{font:italic 400 clamp(38px,6vw,60px)/1.05 var(--serif);color:#0a1838;margin:4px 0}
.certSubj{font:400 clamp(30px,5vw,46px)/1.05 var(--serif);color:var(--c);margin:2px 0}
.certScore{font:400 clamp(48px,8vw,72px)/1 var(--serif);color:var(--gold2);margin:4px 0}
.certFoot{display:grid;grid-template-columns:1fr auto 1fr;align-items:end;gap:12px;margin-top:16px}.certFoot b{display:block;font:600 14px var(--ui)}.certFoot small{color:#53638b;font-size:12px}
.certFoot>div:first-child{text-align:left}.certFoot>div:last-child{text-align:right}.certSeal{width:84px}
.certNote{font-size:11px;color:#53638b;margin:16px auto 0;max-width:48em;line-height:1.45}
#printCert{display:none}
@media print{body.printing>*{display:none!important}body.printing>#printCert{display:block!important}body.printing{background:#fff}#printCert .cert{box-shadow:none}}
#confetti{position:fixed;inset:0;pointer-events:none;z-index:140}


#wattFab{position:fixed;right:20px;bottom:20px;z-index:60;width:84px;height:84px;border-radius:50%;border:1px solid var(--line);background:radial-gradient(circle at 50% 40%,var(--goldsoft),var(--card));box-shadow:0 10px 30px rgba(242,182,50,.35);cursor:pointer;padding:6px}
#wattFab .dot{position:absolute;right:6px;top:6px;width:16px;height:16px;border-radius:50%;background:var(--bad);border:3px solid var(--bg);z-index:1}
@media(max-width:920px){#wattFab{bottom:84px;width:66px;height:66px;right:12px}}
#chat{position:fixed;right:20px;bottom:116px;z-index:61;width:min(400px,calc(100vw - 24px));height:min(600px,calc(100svh - 140px));display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);border-radius:26px;box-shadow:0 30px 80px rgba(0,0,0,.35);overflow:hidden;animation:pop .2s}
@media(max-width:920px){#chat{right:12px;bottom:160px;height:min(560px,calc(100svh - 180px))}}
.chHead{display:flex;align-items:center;gap:12px;padding:12px 14px;background:linear-gradient(135deg,var(--goldsoft),var(--card));border-bottom:1px solid var(--line)}
.chHead .ch{width:50px}
.chHead b{font:400 26px/1 var(--serif);display:block}
.chHead small{font:600 11px var(--mono);color:var(--muted)}
.chHead .x{margin-left:auto;width:44px;height:44px;border:0;background:none;font-size:26px;cursor:pointer;color:var(--muted)}
.msgs{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:10px}
.msg{max-width:86%;padding:10px 14px;border-radius:18px;font-size:14px;line-height:1.5;white-space:pre-line}
.msg.w{background:var(--bg2);border-bottom-left-radius:6px;align-self:flex-start}
.msg.u{background:var(--btn);color:#fff;border-bottom-right-radius:6px;align-self:flex-end}
.msg .act{margin-top:8px;display:flex;gap:6px;flex-wrap:wrap}
.msg .act button{min-height:36px;border-radius:10px;border:1px solid var(--line);background:var(--card);font-weight:600;font-size:12px;padding:0 10px;cursor:pointer}
.typing{display:flex;gap:4px;padding:14px}.typing i{width:8px;height:8px;border-radius:50%;background:var(--muted);animation:tp 1s infinite}.typing i:nth-child(2){animation-delay:.15s}.typing i:nth-child(3){animation-delay:.3s}
@keyframes tp{50%{transform:translateY(-5px);opacity:.4}}
.sugg{display:flex;gap:6px;overflow-x:auto;padding:0 12px 8px}
.sugg button{flex:none;min-height:36px;border-radius:99px;border:1px solid var(--line);background:var(--bg);font-weight:600;font-size:12px;padding:0 12px;cursor:pointer}
.chIn{display:flex;gap:8px;padding:10px 12px 14px;border-top:1px solid var(--line)}
.chIn input{flex:1;min-height:46px;border-radius:14px;border:1.5px solid var(--line);background:var(--bg);padding:0 14px;font-size:16px}
.chIn button{width:46px;height:46px;border-radius:14px;border:0;background:var(--btn);color:#fff;cursor:pointer;display:grid;place-items:center}
