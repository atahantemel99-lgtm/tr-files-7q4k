// Diller sayfasında Türkçe sesi değiştirir/ekler: swapA({url,name,sha8}) ; sonuç window.LA
window.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),16);window.cancelAnimationFrame=clearTimeout;
window.swapA=async J=>{const L=[];window.LA={log:L,done:false};const sl=ms=>new Promise(r=>setTimeout(r,ms));const tx=e=>(e&&e.textContent||'').replace(/\s+/g,' ').trim();
const seen=e=>e&&e.getBoundingClientRect().height>0;const until=async(f,w,n=100,ms=400)=>{for(let i=0;i<n;i++){const v=f();if(v)return v;await sl(ms)}throw 'timeout '+w};
const btn=t=>[...document.querySelectorAll('ytcp-button')].filter(b=>tx(b)===t&&seen(b)&&!b.hasAttribute('disabled')&&b.getAttribute('aria-disabled')!=='true').pop();
const row=()=>[...document.querySelectorAll('ytgn-video-translation-row')].find(r=>/^Türkçe/.test(tx(r)));
const more=()=>[...document.querySelectorAll('#language-details-more-options-button-audio')].find(seen);
const add=()=>[...document.querySelectorAll('#language-details-text-button-audio')].find(seen);
const open=async()=>{const r=await until(row,'row');await sl(1500);(r.querySelector('td')||r).click();await until(()=>more()||add(),'dialog');await sl(2500)};
const closed=()=>!more()&&!add();
try{const b=await(await fetch(J.url)).blob();const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',await b.arrayBuffer()))].slice(0,4).map(x=>x.toString(16).padStart(2,'0')).join('');if(h!==J.sha8)throw 'hash '+h;L.push('file ok');
await open();
if(more()){more().click();const s=await until(()=>[...document.querySelectorAll('tp-yt-paper-item')].find(x=>seen(x)&&tx(x)==='Sil'),'Sil');await sl(500);s.click();(await until(()=>btn('Onayla'),'Onayla')).click();await until(add,'after delete');await sl(800);(await until(()=>btn('Güncelle'),'save1')).click();await until(closed,'close1');await sl(6000);L.push('old removed '+tx(row()));await open();if(more())throw 'still old'}
add().click();const inp=await until(()=>document.querySelector('input#audio-file-loader'),'input');await sl(800);const dt=new DataTransfer();dt.items.add(new File([b],J.name,{type:'audio/mp4'}));inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));
const y=await until(()=>document.body.textContent.includes(J.name)&&btn('Yayınla'),'Yayınla');await sl(1000);y.click();await until(more,'audio row');await sl(1000);(await until(()=>btn('Güncelle'),'save2')).click();await until(closed,'close2');
await until(()=>row()&&/İşleniyor|Yayınlandı.*Yayınlandı/.test(tx(row())),'final',60,500);L.push(tx(row()));window.LA.ok=true}catch(e){L.push('ERR '+e)}window.LA.done=true};
