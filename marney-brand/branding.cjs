'use strict';
// Response-only MARNEY branding. No protected app files, accounts or media are written.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const SEO=require('./seo.cjs');
const YOUTUBE=require('./youtube-referrer.cjs');
const TV_LAYOUT=require('./tv-layout.cjs');
const TV_LEARNING=require('./tv-learning.cjs');
const TERMINAL=require('./terminal-edition.cjs');
const TERMINAL_LIVE=require('./terminal-live.cjs');
const TV_HEDRA=require('./tv-hedra-audio.cjs');
const TV_HEYGEN_IMPORT=require('./tv-heygen-import.cjs');
const ABOUT=require('./about-refresh.cjs');
const ANALYSIS=require(fs.existsSync(path.join(__dirname,'analysis-upload.cjs'))?'./analysis-upload.cjs':'../warxau-fbs/analysis-upload.cjs');
const {createPublicPerformance}=require(fs.existsSync(path.join(__dirname,'performance-runtime.cjs'))?'./performance-runtime.cjs':'../warxau-fbs/performance-runtime.cjs');
const VERSION='marney-m-arrow-20261110-v1';
const APP='/persist/site-r1/MarketMarney-Railway-Staging/app';
const ROOT=path.join(__dirname,'marney-brand-assets');
const aliases=new Map([
 ['/assets/brand-logo.png','logo.png'],['/assets/brand-logo.webp','logo.webp'],
 ['/assets/brand-logo-dark.png','logo-dark.png'],['/assets/brand-logo-dark.webp','logo-dark.webp'],
 ['/assets/brand-wordmark.png','wordmark.png'],['/assets/brand-wordmark.webp','wordmark.webp'],
 ['/assets/brand-wordmark-dark.webp','wordmark-dark.webp'],
 ['/assets/brand-about-transparent.webp','about-logo.webp'],
 ['/assets/embedded-favicon.png','favicon.png'],['/favicon.png','favicon.png'],
 ['/favicon.ico','favicon.ico'],['/assets/apple-touch-icon.png','apple-touch-icon.png'],
 ['/apple-touch-icon.png','apple-touch-icon.png'],['/icons/icon-192.png','icon-192.png'],
 ['/icons/icon-512.png','icon-512.png'],['/icons/icon-maskable-192.png','icon-maskable-192.png'],
 ['/icons/icon-maskable-512.png','icon-maskable-512.png']
]);
const mime={'.png':'image/png','.webp':'image/webp','.ico':'image/x-icon','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'};
const CSS=`img[data-marney-brand="${VERSION}"]{object-fit:contain!important;object-position:center!important;border-radius:0!important;background:transparent!important;filter:none!important}
picture:has(>img[data-marney-brand="${VERSION}"]){overflow:visible}
.mm46-brand-logo:has(>img[data-marney-brand="${VERSION}"]){background:transparent!important;border-radius:0!important}
a.brand:has(>img[data-marney-brand="${VERSION}"][src*="brand-wordmark"])>b{display:none!important}
a.brand>img[data-marney-brand="${VERSION}"][src*="brand-wordmark"]{width:min(205px,52vw)!important;max-width:100%!important;height:auto!important;object-fit:contain!important}`;
const CLIENT=`(function(){'use strict';
const v=${JSON.stringify(VERSION)},paths=new Set(${JSON.stringify([...aliases.keys()])});
function isDarkSurface(){return location.pathname==='/about.html'||document.documentElement.dataset.mmTheme==='dark'||document.documentElement.dataset.theme==='dark';}
function apply(root){
 const selector='img,picture source,link[rel~="icon"],link[rel="apple-touch-icon"]',nodes=[];
 if(root.matches&&root.matches(selector))nodes.push(root);
 if(root.querySelectorAll)nodes.push(...root.querySelectorAll(selector));
 for(const el of nodes){const attr=el.tagName==='SOURCE'?'srcset':el.tagName==='LINK'?'href':'src',old=el.getAttribute(attr);if(!old)continue;
 let u;try{u=new URL(old,location.href);}catch{continue;}if(u.origin!==location.origin||!paths.has(u.pathname))continue;
 const originalPath=u.pathname;
 if(el.tagName==='IMG'&&['/assets/brand-logo.','/assets/brand-logo-dark.','/assets/brand-wordmark.','/assets/brand-wordmark-dark.'].some(prefix=>originalPath.startsWith(prefix))){
   const dark=isDarkSurface(),isWordmark=/brand-wordmark/.test(originalPath);
   u.pathname=isWordmark?(dark?'/assets/brand-wordmark-dark.webp':'/assets/brand-wordmark.webp'):(dark?'/assets/brand-logo-dark.webp':'/assets/brand-logo.webp');
 }
 if(u.pathname!==originalPath||u.searchParams.get('v')!==v){u.searchParams.set('v',v);el.setAttribute(attr,u.pathname+u.search+u.hash);}
 if(el.tagName==='IMG'&&el.dataset.marneyBrand!==v){el.dataset.marneyBrand=v;if(!el.alt||/logo/i.test(el.alt))el.alt='Logo MarketMarney';}
 }
}
function start(){apply(document);let queued=new Set(),scheduled=false;
 new MutationObserver(records=>{for(const r of records){if(r.type==='attributes')queued.add(r.target);else for(const n of r.addedNodes)if(n.nodeType===1)queued.add(n);}
 if(scheduled||!queued.size)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;const batch=queued;queued=new Set();for(const n of batch)if(n.isConnected)apply(n);});})
 .observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src','srcset','href']});
 new MutationObserver(()=>apply(document)).observe(document.documentElement,{attributes:true,attributeFilter:['data-mm-theme','data-theme']});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();})();`;
function versionURL(s){return s.replace(/((?:(?:\.\/|\/)?(?:assets\/(?:brand-(?:logo|wordmark)(?:-dark)?\.(?:png|webp)|brand-about-transparent\.webp|embedded-favicon\.png|apple-touch-icon\.png)|icons\/icon-(?:maskable-)?(?:192|512)\.png|favicon\.(?:png|ico)|manifest\.webmanifest)))(?:\?v=[A-Za-z0-9._-]+)?/g,'$1?v='+VERSION);}
function enhance(html){
 if(typeof html!=='string'||!/<html\b/i.test(html)||!/<\/html\s*>/i.test(html))return html;
 if(html.includes('data-marney-brand-release="'+VERSION+'"'))return html;
 let out=versionURL(html);
 out=out.replace(/(<a\b[^>]*class=["'][^"']*\bbrand\b[^"']*["'][^>]*>\s*)<img\b[^>]*src=["']data:image\/[^"']+["'][^>]*>/gi,'$1<img src="/assets/brand-wordmark.webp?v='+VERSION+'" width="200" height="43" alt="Logo MarketMarney" data-marney-brand="'+VERSION+'">');
 out=out.replace(/<link\b(?=[^>]*\brel=["'](?:shortcut\s+)?icon["'])(?=[^>]*\bhref=["']data:image\/)[^>]*>/gi,'<link rel="icon" type="image/png" href="/favicon.png?v='+VERSION+'">');
 const inject='<link rel="stylesheet" href="/assets/marney-brand.css?v='+VERSION+'" data-marney-brand-release="'+VERSION+'"><script defer src="/assets/marney-brand.js?v='+VERSION+'"></script>';
 if(/<\/head\s*>/i.test(out))return out.replace(/<\/head\s*>/i,inject+'</head>');
 return out.replace(/(<(?:body|main|header|div)\b)/i,inject+'$1');
}
// Remove the public news navigation entries at the HTML source, including the
// shared desktop/mobile SPA menu. Article routes and in-content links stay intact.
function removeNewsNavigation(html,pathname){
 if(typeof html!=='string')return html;
 if(pathname==='/'||pathname==='/index.html'){
  return html.replace(/(\bconst\s+navs\s*=\s*\[)([\s\S]*?)(\]\s*;)/,(_,start,items,end)=>
   start+items.replace(/\[\s*(['"])Berita\1\s*,\s*(['"])▤\2\s*\]\s*,\s*/,'')+end);
 }
 const removeLinks=block=>block.replace(/<a\b(?=[^>]*\bhref=(['"])(?:\.\/|\/)index\.html#berita\1)[^>]*>[\s\S]*?<\/a>/gi,'');
 if(pathname==='/about.html'){
  return html.replace(/<nav\b(?=[^>]*\bclass=['"][^'"]*\bma-nav\b[^'"]*['"])[^>]*>[\s\S]*?<\/nav>/gi,removeLinks);
 }
 if(pathname==='/beranda-trader.html'){
  return html.replace(/<nav\b(?=[^>]*\bclass=['"][^'"]*\bsh-topnav\b[^'"]*['"])[^>]*>[\s\S]*?<\/nav>/gi,removeLinks)
   .replace(/<section\b(?=[^>]*\bclass=['"][^'"]*\bsh-sidecard\b[^'"]*['"])[^>]*>[\s\S]*?<\/section>/gi,removeLinks);
 }
 return html;
}
function createBranding({assetRoot=ROOT,appRoot=APP}={}){
 const performance=createPublicPerformance({appRoot});
 const terminalLive=TERMINAL_LIVE.createTerminalLive();
 void TV_HEDRA.prepare();
 const assets=new Map();for(const [url,file]of aliases)assets.set(url,[fs.readFileSync(path.join(assetRoot,file)),mime[path.extname(file)]]);
 assets.set('/assets/marney-brand.css',[Buffer.from(CSS),mime['.css']]);assets.set('/assets/marney-brand.js',[Buffer.from(CLIENT),mime['.js']]);
 for(const [url,a] of ANALYSIS.assets())assets.set(url,[a.body,a.mime]);
 for(const [url,a] of ABOUT.assets())assets.set(url,[a.body,a.mime]);
 for(const [url,a] of YOUTUBE.assets())assets.set(url,[a.body,a.mime]);
 for(const [url,a] of TV_LAYOUT.assets())assets.set(url,[a.body,a.mime]);
 for(const [url,a] of TV_LEARNING.assets())assets.set(url,[a.body,a.mime]);
 for(const [url,a] of TERMINAL.assets())assets.set(url,[a.body,a.mime]);
 function handle(req,res){
  if(terminalLive.handle(req,res))return true;
  if(TV_HEDRA.send(req,res))return true;
  const p=String(req.url||'').split('?')[0];
  if(p==='/robots.txt'&&SEO.isPublicHost(req.headers.host))return SEO.sendRobots(req,res);
  if(p==='/ads.txt'&&SEO.isPublicHost(req.headers.host))return SEO.sendAdsTxt(req,res);
  if(TV_HEYGEN_IMPORT.handleMedia(req,res))return true;
  // Temporary consented Hedra audio bridge used only for producing the final MP4.
  // The presigned URL is a Railway secret, never committed to source.
  if(p==='/media/mm-hedra-broker-source-324cbc93.mp3'){
   if(req.method!=='GET'){res.writeHead(405,{'Allow':'GET'});res.end();return true;}
   const signed=process.env.MM_HEDRA_BROKER_AUDIO_SIGNED_URL||'';
   if(!signed.startsWith('https://hedra-api-audio-6923ef8dbda63b10.s3.amazonaws.com/web-app-v2/audio/28fb0efe-c22e-4694-afa5-dac3c89d1ae1/324cbc93-2885-4d91-86ff-bd22497e4cae.mp3?')){
    res.writeHead(503,{'content-type':'text/plain'});res.end('Audio source unavailable');return true;
   }
   (async()=>{
    try{
     const upstream=await fetch(signed,{redirect:'error',signal:AbortSignal.timeout(30000)});
     if(upstream.status!==200||!upstream.body)throw Error('source_not_ready');
     const h={'content-type':'audio/mpeg','cache-control':'private, no-store','x-content-type-options':'nosniff'};
     const len=upstream.headers.get('content-length');if(len&&/^\\d+$/.test(len)&&Number(len)<25000000)h['content-length']=len;
     res.writeHead(200,h);
     require('node:stream').Readable.fromWeb(upstream.body).pipe(res);
    }catch(err){console.error('MM_HEDRA_AUDIO_BRIDGE',String(err.message).slice(0,60));if(!res.headersSent){res.writeHead(502);res.end('Audio unavailable');}else res.destroy();}
   })();return true;
  }
  if(performance.handle(req,res))return true;
  let asset=assets.get(p);
  if(!asset&&(p==='/manifest.webmanifest'||p==='/sw.js')){
   let raw=fs.readFileSync(path.join(appRoot,p.slice(1)),'utf8');
   if(p==='/manifest.webmanifest'){
    const doc=JSON.parse(raw);for(const icon of doc.icons||[])if(icon.src)icon.src=versionURL(icon.src);
    asset=[Buffer.from(JSON.stringify(doc,null,2)),'application/manifest+json; charset=utf-8'];
   }else{
    raw=raw.replace(/const CACHE\s*=\s*(['"])[^'"]+\1/,"const CACHE='marketmarney-offline-"+VERSION+"'");
    const extra=['/assets/brand-logo.webp','/assets/marney-brand.css','/assets/marney-brand.js'].map(u=>u+'?v='+VERSION);
    raw=raw.replace(/const CORE\s*=\s*\[([^\]]*)\]/,(_,list)=>'const CORE=['+list+','+extra.map(JSON.stringify).join(',')+']');
    asset=[Buffer.from(raw),mime['.js']];
   }
  }
  if(!asset)return false;
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{'Allow':'GET, HEAD','Cache-Control':'no-store'});res.end();return true;}
  const tag='"'+crypto.createHash('sha256').update(asset[0]).digest('hex')+'"';
  const h={'Content-Type':asset[1],'Cache-Control':'public, max-age=0, must-revalidate','X-Content-Type-Options':'nosniff','ETag':tag,'X-Marney-Brand':VERSION};
  if(p==='/sw.js')h['Service-Worker-Allowed']='/';
  if(req.headers['if-none-match']===tag){res.writeHead(304,h);res.end();return true;}
  h['Content-Length']=asset[0].length;res.writeHead(200,h);res.end(req.method==='HEAD'?undefined:asset[0]);return true;
 }
 function wrap(req,res){
  if(TV_HEYGEN_IMPORT.wrapCatalog(req,res))return;
  const p=String(req.url||'').split('?')[0];
  const seoEnabled=SEO.isPublicPage(req,p);
  if(req.method!=='GET'||/^\/(?:api|auth|_railway|media|uploads)(?:\/|$)/.test(p)||!(p==='/'||p.endsWith('.html')||seoEnabled))return;
  req.headers['accept-encoding']='identity';
  const original={writeHead:res.writeHead,write:res.write,end:res.end};let queuedHead=false,pass=false,size=0;const chunks=[],MAX=6*1024*1024;
  function restore(){Object.assign(res,original);}
  function ok(){return !res.headersSent&&res.statusCode===200&&!res.getHeader('content-encoding')&&(!res.getHeader('content-type')||/^text\/html\b/i.test(String(res.getHeader('content-type'))));}
  function head(){if(queuedHead&&!res.headersSent){queuedHead=false;original.writeHead.call(res,res.statusCode);}}
  function flush(){head();for(const b of chunks)original.write.call(res,b);chunks.length=0;}
  res.writeHead=function(status,message,headers){
   if(pass||status!==200){pass=true;flush();restore();return original.writeHead.apply(this,arguments);}
   const h=typeof message==='string'?headers:message;
   if(Array.isArray(h)){for(let i=0;i<h.length;i+=2)this.setHeader(h[i],h[i+1]);}else if(h)for(const [k,v]of Object.entries(h))this.setHeader(k,v);
   this.statusCode=status;if(typeof message==='string')this.statusMessage=message;queuedHead=true;return this;
  };
  res.write=function(chunk,encoding,callback){
   if(typeof encoding==='function'){callback=encoding;encoding=undefined;}
   const b=Buffer.isBuffer(chunk)?chunk:Buffer.from(chunk,encoding||'utf8');
   if(pass||!ok()||size+b.length>MAX){pass=true;flush();restore();return original.write.call(this,b,callback);}
   chunks.push(b);size+=b.length;if(typeof callback==='function')process.nextTick(callback);return true;
  };
  res.end=function(chunk,encoding,callback){
   if(typeof chunk==='function'){callback=chunk;chunk=undefined;}else if(typeof encoding==='function'){callback=encoding;encoding=undefined;}
   if(pass){restore();return original.end.call(this,chunk,encoding,callback);}
   if(chunk!=null){const b=Buffer.isBuffer(chunk)?chunk:Buffer.from(chunk,encoding||'utf8');chunks.push(b);size+=b.length;}
   if(!ok()||size>MAX){flush();restore();return original.end.call(this,callback);}
   const data=Buffer.concat(chunks,size),raw=data.toString('utf8'),changed=enhance(raw),out=changed===raw?data:Buffer.from(changed);
   const withAnalysis=ANALYSIS.injectHtml(out.toString('utf8'),p);
   const aboutHtml=ABOUT.injectHtml(removeNewsNavigation(withAnalysis,p),p);
   const videoHtml=YOUTUBE.injectHtml(aboutHtml,p);
   const tvHtml=TV_LAYOUT.injectHtml(videoHtml,p);
   const learningHtml=TV_LEARNING.injectHtml(tvHtml,p);
   const terminalHtml=TERMINAL.injectHtml(learningHtml,p);
   const analysisOut=terminalHtml===out.toString('utf8')?out:Buffer.from(terminalHtml);
   const seoHtml=SEO.patchHtml(analysisOut.toString('utf8'),p,seoEnabled),final=seoHtml===analysisOut.toString('utf8')?analysisOut:Buffer.from(seoHtml);
   if(seoEnabled)SEO.clearBlockingHeader(this);
   // Only the public SPA HTML requires an identifying Referer for YouTube embeds.
   if(YOUTUBE.isVideoHostPage(p))this.setHeader('Referrer-Policy',YOUTUBE.POLICY);
   if(final!==data){this.removeHeader('etag');this.removeHeader('content-md5');this.removeHeader('transfer-encoding');this.setHeader('content-length',final.length);this.setHeader('X-Marney-Brand',VERSION);}
   chunks.length=0;head();restore();return original.end.call(this,final,callback);
  };
 }
 return {handle,wrap,version:VERSION,optimizeHome:performance.rewriteHomeAssets};
}
module.exports={createBranding,enhance,removeNewsNavigation,versionURL,VERSION,aliases,CLIENT,CSS};

