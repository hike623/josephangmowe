var S={}; /* site details, filled from data/content.json */
function $(s,c){return (c||document).querySelector(s)}
function $$(s,c){return [].slice.call((c||document).querySelectorAll(s))}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function fmt(d,o){try{return d?new Date(d+'T00:00:00').toLocaleDateString('en-GB',o||{day:'numeric',month:'long',year:'numeric'}):''}catch(e){return d||''}}
function url(u){return /^https?:\/\//i.test(u||'')?u:''}
document.getElementById('y').textContent=new Date().getFullYear();

function applySite(){
 $$('[data-cfg]').forEach(function(e){var v=S[e.dataset.cfg];if(v){e.textContent=v;e.classList.remove('tbd')}});
 var ph=$('[data-cfg=phone]');if(S.phone&&ph)ph.innerHTML='<a href="tel:'+esc(String(S.phone).replace(/[^\d+]/g,''))+'">'+esc(S.phone)+'</a>';
 var em=$('[data-cfg=email]');if(S.email&&em)em.innerHTML='<a href="mailto:'+esc(S.email)+'">'+esc(S.email)+'</a>';
 var cp=$('#cp');if(S.accountNumber&&cp){cp.hidden=false;cp.onclick=function(){try{navigator.clipboard.writeText(S.accountNumber);cp.textContent='Copied'}catch(e){}}}
 var so=[['facebook','Facebook'],['instagram','Instagram'],['youtube','YouTube']].filter(function(x){return url(S[x[0]])}).map(function(x){return '<a href="'+esc(S[x[0]])+'" target="_blank" rel="noopener">'+x[1]+'</a>'});
 if(so.length){var el=$('#socials');el.innerHTML=so.join(' &nbsp;&middot;&nbsp; ');el.classList.remove('tbd')}
}
function card(a){return '<article class="card">'+(a.pinned?'<span class="chip">Pinned</span>':'')+(a.date?'<p class="tbd" style="margin:0 0 6px">'+esc(fmt(a.date))+'</p>':'')+'<h3>'+esc(a.title)+'</h3>'+(a.text?'<p>'+esc(a.text)+'</p>':'')+'</article>'}
function render(c){
 S=c.site||{};applySite();extras(c);extras2(c);
 var p=c.pages||{};
 if(p.vicarMessage&&$('#vmsg')){var v=$('#vmsg');v.textContent=p.vicarMessage;v.classList.remove('tbd');v.style.cssText='margin:14px auto 0;max-width:36ch;font-style:italic'}
 var b=c.building||{};
 if(typeof b.percent==='number'){$('#pg').hidden=false;$('#pgb').style.width=b.percent+'%';$('#pgt').textContent=b.percent+'% complete'}
 if(b.stages&&b.stages.length){$('#stepBox').innerHTML=b.stages.map(function(s){return '<li class="'+(s.status==='done'?'done':s.status==='now'?'now':'')+'">'+(s.status==='now'?'<span class="chip">In progress</span>':'')+'<h3>'+esc(s.title)+'</h3><p>'+esc(s.text)+'</p></li>'}).join('')}
 if(c.photos&&c.photos.length){$('#galBox').innerHTML=c.photos.map(function(f){return '<a class="g" href="'+esc(f.src)+'" data-cap="'+esc(f.caption)+'"><img src="'+esc(f.src)+'" alt="'+esc(f.caption)+'" loading="lazy">'+(f.caption?'<span>'+esc(f.caption)+'</span>':'')+'</a>'}).join('')}
 var today=new Date().toISOString().slice(0,10);
 var ev=(c.events||[]).filter(function(e){return !e.date||e.date>=today}).sort(function(a,b){return (a.date||'9').localeCompare(b.date||'9')});
 if(ev.length){$('#evBox').innerHTML=ev.map(function(e){var d=e.date?new Date(e.date+'T00:00:00'):null;return '<div class="ev"><div class="d">'+(d?d.getDate():'&middot;')+'<small>'+(d?d.toLocaleDateString('en-GB',{month:'short'}).toUpperCase():'SOON')+'</small></div><div><b>'+esc(e.title)+'</b>'+esc([e.time,e.place].filter(Boolean).join(' · '))+(e.details?'<br><span class="tbd" style="font-style:normal">'+esc(e.details)+'</span>':'')+'</div></div>'}).join('')}
 var an=(c.announcements||[]).slice().sort(function(a,b){return (b.pinned?1:0)-(a.pinned?1:0)||(b.date||'').localeCompare(a.date||'')});
 if(an.length){$('#annBox').innerHTML=an.map(card).join('');$('#homeAnn').innerHTML=an.slice(0,3).map(card).join('');$('#homeNews').hidden=false}
 var se=(c.sermons||[]).slice().sort(function(a,b){return (b.date||'').localeCompare(a.date||'')});
 if(se.length){$('#sermonBox').innerHTML=se.map(function(s){return '<article class="card"><h3>'+esc(s.title)+'</h3><p class="tbd" style="margin:0 0 8px">'+esc([s.preacher,fmt(s.date)].filter(Boolean).join(' · '))+'</p>'+(s.notes?'<p>'+esc(s.notes)+'</p>':'')+(url(s.link)?'<a class="btn m" style="margin-top:12px" href="'+esc(s.link)+'" target="_blank" rel="noopener">Listen or watch</a>':'')+'</article>'}).join('')}
}

function icn(t){t=(t||'').toLowerCase();var n=/choir|music|praise/.test(t)?'music':/school|study|bible|teach|reader/.test(t)?'book':/women|mother|care|welfare/.test(t)?'heart':/prayer|evangel/.test(t)?'hands':/usher|welcome/.test(t)?'pin':/build/.test(t)?'church':/youth|men|fellow|brigade/.test(t)?'people':'cross';return '<svg class="ic"><use href="#i-'+n+'"/></svg>'}
function extras(c){
 if(c.ministries&&c.ministries.length){$('#minBox').innerHTML=c.ministries.map(function(m){var meta=[m.leader?'Leader: '+m.leader:'',m.meets?'Meets: '+m.meets:''].filter(Boolean).join(' · ');return '<div class="card"><div class="bub">'+icn(m.title)+'</div><h3>'+esc(m.title)+'</h3><p>'+esc(m.text)+'</p>'+(meta?'<p style="margin-top:10px;color:var(--maroon);font-weight:700;font-size:.88rem">'+esc(meta)+'</p>':'')+'</div>'}).join('');var tb=$('#p-ministries p.tbd');if(tb)tb.hidden=true}
 var dir=$('#dirBtn'),wa=$('#waBtn'),mb=$('#mapBox');
 if(S.address){$('#findTxt').textContent='We meet at: '+S.address;dir.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(S.address);dir.hidden=false}
 if(S.whatsapp){wa.href='https://wa.me/'+String(S.whatsapp).replace(/\D/g,'');wa.hidden=false}
 var m=String(S.mapEmbed||'').match(/src="([^"]+)"/),u=m?m[1]:String(S.mapEmbed||'').trim();
 if(/^https:\/\/(www\.google\.com|maps\.google\.com)\/maps/.test(u)){mb.innerHTML='<iframe src="'+esc(u)+'" title="Map showing where to find St. Joseph Anglican Church" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';mb.hidden=false}
}

function para(t){return String(t).split(/\n\s*\n/).map(function(x){return '<p>'+esc(x.trim())+'</p>'}).join('')}
function extras2(c){
 var p=c.pages||{};
 var ph=$('[data-cfg=phone]');if(S.phone&&ph)ph.innerHTML=String(S.phone).split(/\s*[,;\/]\s*/).filter(Boolean).map(function(n){return '<a href="tel:'+esc(n.replace(/[^\d+]/g,''))+'">'+esc(n)+'</a>'}).join(' &middot; ');
 $$('[data-copy]').forEach(function(b){var v=S[b.dataset.copy];if(v){b.hidden=false;b.onclick=function(){try{navigator.clipboard.writeText(v);b.textContent='Copied'}catch(e){}}}});
 var fb=$('#fbLink'),fn=$('#fbNote');if(fb&&url(S.facebook)){fb.href=S.facebook;fb.hidden=false;if(fn)fn.hidden=true}
 var so=[];if(url(S.facebook))so.push('<a href="'+esc(S.facebook)+'" target="_blank" rel="noopener">Facebook'+(S.facebookName?': '+esc(S.facebookName):'')+'</a>');else if(S.facebookName)so.push('Facebook: '+esc(S.facebookName));
 [['instagram','Instagram'],['youtube','YouTube']].forEach(function(x){if(url(S[x[0]]))so.push('<a href="'+esc(S[x[0]])+'" target="_blank" rel="noopener">'+x[1]+'</a>')});
 var el=$('#socials');if(el&&so.length){el.innerHTML=so.join(' &middot; ');el.classList.remove('tbd')}
 if(p.founded)$$('[data-founded]').forEach(function(e){e.textContent=p.founded});
 var vm=$('#vmsg');if(vm&&p.vicarMessage){vm.hidden=false}
 if(p.vicarProfile&&$('#vicarBio'))$('#vicarBio').innerHTML=para(p.vicarProfile);
 if($('#vicarQuals')){var q=String(p.vicarQualifications||'').split('\n').map(function(t){return t.trim()}).filter(Boolean);$('#vicarQuals').innerHTML=q.map(function(t){return '<li>'+esc(t)+'</li>'}).join('');$('#qualsHead').hidden=!q.length}
 if(p.started&&$('#startedBox'))$('#startedBox').innerHTML=para(p.started);
 if(c.history&&c.history.length&&$('#historyBox'))$('#historyBox').innerHTML=c.history.map(function(i){return '<div class="tl"><span class="when">'+esc(i.when)+'</span><h3>'+esc(i.title)+'</h3><p>'+esc(i.text)+'</p>'+(i.more?'<details><summary>Names and details</summary><p>'+esc(i.more)+'</p></details>':'')+'</div>'}).join('');
 if(c.ministries&&c.ministries.length&&$('#homeMin'))$('#homeMin').innerHTML=c.ministries.slice(2,6).map(function(m){return '<div class="card"><div class="bub">'+icn(m.title)+'</div><h3>'+esc(m.title)+'</h3><p>'+esc(m.text)+'</p>'+(m.leader?'<p style="margin-top:10px;color:var(--maroon);font-weight:700;font-size:.88rem">'+esc(m.leader)+'</p>':'')+'</div>'}).join('');
}
fetch('data/content.json?v='+Date.now()).then(function(r){return r.ok?r.json():Promise.reject()}).then(render).catch(function(){var s=document.getElementById('seed');if(s){try{render(JSON.parse(s.textContent))}catch(e){}}});

var pf=$('#pf');
if(pf)pf.addEventListener('submit',function(e){e.preventDefault();
 var msg='Prayer request from '+($('#pn').value||'a visitor')+': '+$('#pr').value,out=$('#fmsg');
 if(S.whatsapp){window.open('https://wa.me/'+String(S.whatsapp).replace(/\D/g,'')+'?text='+encodeURIComponent(msg),'_blank')}
 else if(S.email){location.href='mailto:'+S.email+'?subject='+encodeURIComponent('Prayer request')+'&body='+encodeURIComponent(msg)}
 else{out.textContent='The prayer line is not set up yet. Please check back soon.'}});
document.querySelectorAll('.page-head').forEach(function(x){x.insertAdjacentHTML('beforeend','<svg class="rw" viewBox="0 0 200 200" aria-hidden="true"><use href="#rose"/></svg>')});
var pages=[].slice.call(document.querySelectorAll('.page')),t=document.getElementById('tg'),m=document.getElementById('m');
function route(){
 var id=location.hash.slice(1)||'home';if(!document.getElementById('p-'+id))id='home';
 pages.forEach(function(p){p.hidden=p.id!=='p-'+id});
 document.title=(id==='home'?'':document.getElementById('p-'+id).dataset.t+' | ')+'St. Joseph Anglican Church, Mowe';
 [].forEach.call(m.querySelectorAll('a'),function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+id&&!a.classList.contains('give'));if(a.getAttribute('href')==='#'+id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 m.classList.remove('open');t.setAttribute('aria-expanded','false');window.scrollTo(0,0)}
t.addEventListener('click',function(){var o=m.classList.toggle('open');t.setAttribute('aria-expanded',o)});
window.addEventListener('hashchange',route);route();


/* Photo lightbox */
(function(){
 var lb=document.getElementById('lb'),im=document.getElementById('lbi'),cap=document.getElementById('lbc'),list=[],i=0,last=null;
 function show(n){i=(n+list.length)%list.length;im.src=list[i].href;im.alt=list[i].dataset.cap||'';cap.textContent=list[i].dataset.cap||''}
 function open(a){var g=a.closest('.gallery');list=[].slice.call(g.querySelectorAll('.g'));last=a;show(list.indexOf(a));lb.hidden=false;document.body.style.overflow='hidden';lb.querySelector('.lb-x').focus()}
 function close(){lb.hidden=true;document.body.style.overflow='';if(last)last.focus()}
 document.addEventListener('click',function(e){var a=e.target.closest('.g');if(a){e.preventDefault();open(a)}});
 lb.querySelector('.lb-x').onclick=close;lb.querySelector('.lb-p').onclick=function(){show(i-1)};lb.querySelector('.lb-n').onclick=function(){show(i+1)};
 lb.addEventListener('click',function(e){if(e.target===lb)close()});
 document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
})();
