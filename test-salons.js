const {webkit,devices}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const ROOT=process.env.ROOT;const w=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const web=http.createServer((q,s)=>{const p=path.join(ROOT,decodeURIComponent(q.url.split('?')[0])).replace(/\/$/,'/index.html');fs.readFile(p,(e,d)=>{if(e){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':{'.html':'text/html;charset=utf-8','.js':'text/javascript','.json':'application/json'}[path.extname(p)]||'application/octet-stream'});s.end(p.endsWith('index.html')?d.toString().replace(/\n}\s*<\/script>/,'\nObject.assign(window,{B,O,oHost,oJoin,oAct,bHost,bJoin,bAct});Object.defineProperty(window,"R",{get:()=>R});}\n</script>'):d)})}).listen(0,'127.0.0.1');
await w(200);const b=await webkit.launch();
const one=async(name,X,mode)=>{const T=(...a)=>console.log('RES ['+name+']',...a);const t0=Date.now();
 const phone=async n=>{const c=await b.newContext({...devices['iPhone 15'],locale:'fr-FR'}),p=await c.newPage();
  p.on('pageerror',e=>T(n,'PAGEERR',e.message));p.on('console',m=>{if(['error','warning'].includes(m.type()))T(n,'console',m.text().slice(0,250))});
  p.on('response',r=>{if(/googleapis/.test(r.url())&&!r.ok())T(n,'http',r.status(),r.url().replace(/\?.*/,'').slice(-60))});p.on('requestfailed',r=>T(n,'reqfail',r.url().slice(0,80),r.failure()?.errorText));
  await p.addInitScript(m=>{if(m=='none'){delete window.RTCPeerConnection;return}if(m=='relay'){const P=window.RTCPeerConnection;if(P)window.RTCPeerConnection=class extends P{constructor(c){super({...c,iceServers:[],iceTransportPolicy:'relay'})}}}},mode);
  await p.goto('http://127.0.0.1:'+web.address().port+'/');await w(500);return p};
 try{const h=await phone('hote'),g=await phone('invite');T('RTC',await h.evaluate(()=>typeof RTCPeerConnection));
 await h.evaluate(x=>{B.name='Hugo';x=='B'?bHost():oHost()},X);await h.waitForFunction(x=>window[x].status==(x=='B'?'wait':'ok'),X,{timeout:20000});const c=await h.evaluate(x=>window[x].code,X),t=Date.now();
 await g.evaluate(([x,c])=>{B.name='Romish';x=='B'?bJoin(c):oJoin(c)},[X,c]);
 for(let i=0;i<9;i++){await w(4000);const s=await g.evaluate(x=>[window[x].status,window[x].err,window[x].conn&&(window[x].conn.rel?'RELAIS':'DIRECT'),window[x].view?.phase||window[x].v?.phase].join('|'),X);T(((Date.now()-t)/1000).toFixed(0)+'s',s);if(s.startsWith('ok')||s.split('|')[1])break}
 await h.evaluate(x=>x=='B'?bAct({a:'start'}):oAct({a:'start'}),X);await w(4000);T('partie',await g.evaluate(x=>window[x].view?.phase||window[x].v?.phase,X));
 await h.evaluate(x=>document.querySelector(x=='B'?'[data-a=bLeave]':'[data-a=oLeave]')?.click()||0,X);await w(3000)}catch(e){T('EXC',e.message.slice(0,300))}};
await Promise.all([one('salon direct','O','direct'),one('salon relais','O','relay'),one('aveugle direct','B','direct'),one('aveugle relais','B','relay'),one('sans webrtc','B','none')]);process.exit()})()
