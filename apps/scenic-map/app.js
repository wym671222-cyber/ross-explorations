(() => {
'use strict';
const $=id=>document.getElementById(id);
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tiers={hardcore:['硬核','#d76559'],great:['很不错','#d69a40'],good:['还不错','#5e9bb6'],average:['一般','#969e9f'],negative:['否定','#6d7382'],unrated:['未评级','#aeb7b5']};
const STORAGE='ross-scenic-public-favorites-v1';
const VISITED_STORAGE='ross-scenic-public-visited-v1';
function readLocalSet(key){try{const value=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(value))return new Set(value.filter(id=>typeof id==='string'));}catch{}return new Set();}
function persistLocalSet(key,values){try{localStorage.setItem(key,JSON.stringify([...values]));}catch{}}
let favorites=readLocalSet(STORAGE),visited=readLocalSet(VISITED_STORAGE);
let payload=null,reviews=null,selected=null,page=0,favoritesOnly=false,scope='';
const searchIndex=new Map();
const idAliases=new Map();
const idSplits=new Map();
let splitLink=null;
const canonicalId=id=>idAliases.get(id)||id;
const regions=spot=>[...new Set([spot.province,...(Array.isArray(spot.provinces)?spot.provinces:[])].filter(value=>typeof value==='string'&&value))];
const regionLabel=spot=>regions(spot).join(' / ');
const PAGE_SIZE=18;
function renderIdentityNotice(){
  const groups=[];
  const choiceButtons=(legacy,kind)=>idSplits.get(legacy).map(id=>{const spot=payload.spots.find(s=>s.id===id);return `<button type="button" data-split-from="${escapeHTML(legacy)}" data-split-target="${escapeHTML(id)}" data-split-kind="${kind}">${escapeHTML(regionLabel(spot))} · ${escapeHTML(spot.name)} ↗</button>`;}).join('');
  if(splitLink&&idSplits.has(splitLink))groups.push(`<div class="identity-choice"><p>原链接中的「${escapeHTML(splitLink.split('|').slice(1).join('|'))}」包含不同地点，请选择具体景点：</p><div class="identity-options">${choiceButtons(splitLink,'view')}</div></div>`);
  for(const [legacy] of idSplits){
    for(const [kind,values,label] of [['favorite',favorites,'收藏'],['visited',visited,'已去过']]){
      if(!values.has(legacy))continue;
      groups.push(`<div class="identity-choice"><p>原${label}「${escapeHTML(legacy.split('|').slice(1).join('|'))}」的记录已保留，请确认归属：</p><div class="identity-options">${choiceButtons(legacy,kind)}</div></div>`);
    }
  }
  $('identity-notice').hidden=groups.length===0;
  $('identity-notice').innerHTML=groups.length?`<p class="identity-heading">同名地点已拆分</p>${groups.join('')}<p class="identity-help">仅将所选记录移到一个具体地点；其他地点的收藏和到访可分别设置。</p>`:'';
}
$('identity-notice').addEventListener('click',ev=>{
  const button=ev.target.closest('button[data-split-target]');if(!button)return;
  const {splitFrom:legacy,splitTarget:target,splitKind:kind}=button.dataset;
  if(!idSplits.get(legacy)?.includes(target))return;
  if(kind==='favorite'||kind==='visited'){
    const values=kind==='favorite'?favorites:visited;if(!values.has(legacy))return;
    values.delete(legacy);values.add(target);persistLocalSet(kind==='favorite'?STORAGE:VISITED_STORAGE,values);
  }else if(kind!=='view')return;
  select(target);
});
const theme=()=>{const dark=new Date().getHours()<6||new Date().getHours()>=18;document.body.classList.toggle('dark',dark);$('theme').textContent=dark?'LIGHT':'DARK';};theme();
$('theme').addEventListener('click',()=>{document.body.classList.toggle('dark');$('theme').textContent=document.body.classList.contains('dark')?'LIGHT':'DARK';});
function favoriteCount(){$('favorite-count').textContent=favorites.size;}
function filtered(){if(!payload)return[];const q=$('search').value.trim().toLocaleLowerCase();return payload.spots.filter(s=>(!scope||s.scope===scope)&&(!$('province').value||regions(s).includes($('province').value))&&(!$('tier').value||s.tier===$('tier').value)&&(!favoritesOnly||favorites.has(s.id))&&(!$('visit-status').value||($('visit-status').value==='visited'?visited.has(s.id):!visited.has(s.id)))&&(!q||(searchIndex.get(s.id)||'').includes(q)));}
function render(){const list=filtered();page=Math.max(0,Math.min(page,Math.max(0,Math.ceil(list.length/PAGE_SIZE)-1)));$('result-count').textContent=`找到 ${list.length.toLocaleString()} 个景点`;$('results').innerHTML=list.length?list.slice(page*PAGE_SIZE,(page+1)*PAGE_SIZE).map(s=>{const t=tiers[s.tier]||tiers.unrated;return `<button type="button" class="spot${selected?.id===s.id?' active':''}" data-id="${escapeHTML(s.id)}" aria-pressed="${selected?.id===s.id}"><span class="spot-main"><span class="spot-name">${escapeHTML(s.name)}${favorites.has(s.id)?'<span class="star">★</span>':''}${visited.has(s.id)?'<span class="visited-mark" title="已去过">✓<span class="sr-only"> 已去过</span></span>':''}</span><span class="spot-meta">${escapeHTML(regionLabel(s))} <span>·</span><i class="tier-dot" style="--tier:${t[1]}"></i>${t[0]}${s.conditional?' · 条件性':''}</span></span><span class="spot-arrow" aria-hidden="true">↗</span></button>`;}).join(''):'<p class="empty">没有找到景点。<br>换一个关键词，或调整筛选试试。</p>';$('previous').disabled=page===0;$('next').disabled=(page+1)*PAGE_SIZE>=list.length;$('page-info').textContent=list.length?`${page+1} / ${Math.ceil(list.length/PAGE_SIZE)}`:'0 / 0';favoriteCount();}
function embedURL(s) {
  if (!s || s.location?.unresolved || !Number.isFinite(s.lng) || !Number.isFinite(s.lat) ||
      Math.abs(s.lng) > 180 || Math.abs(s.lat) > 85 || (s.lng === 0 && s.lat === 0)) return null;
  // Retain the catalogue position for opening Amap. Prefer an original WGS84
  // reference over a round trip through converted domestic coordinates.
  const url = new URL('./map.html', location.href);
  const params = url.searchParams;
  params.set('lng', String(s.lng));
  params.set('lat', String(s.lat));
  params.set('name', s.name);
  params.set('zoom', s.location?.precision === 'area-centre' ? '10' : '12');
  params.set('maptype', 'satellite');
  params.set('crs', s.scope === 'overseas' || s.location?.coordinateSystem === 'WGS84' ? 'WGS84' : 'GCJ-02');
  const source = s.location?.sourceCoordinate;
  if (source?.coordinateSystem === 'WGS84' && Number.isFinite(source.lng) && Number.isFinite(source.lat)) {
    params.set('sourceLng', String(source.lng));
    params.set('sourceLat', String(source.lat));
  }
  return url.href;
}
function renderReviews(spot) {
  const entries=reviews?.spots?.[spot.id];
  $('review-count').textContent=entries?.length?`${entries.length} 条整理记录`:'';
  if(!reviews){$('scenic-reviews').innerHTML='<p class="review-empty">景区评价暂未载入，请刷新页面重试。</p>';return;}
  if(!entries?.length){$('scenic-reviews').innerHTML='<p class="review-empty">已整理的资料中暂未找到此景点的独立点评。</p>';return;}
  $('scenic-reviews').innerHTML=entries.map(entry=>`<article class="scenic-review"><div class="review-meta"><span>${escapeHTML(entry.author||'开元心旅行')}</span><time>${entry.dateKind==='website-page'?'官网页面 · ':entry.dateKind==='archive-recorded'?'存档记载 · ':''}${escapeHTML(entry.date)}</time>${entry.conditional?'<span class="review-condition">含季节或其他适用条件</span>':''}</div><dl><div><dt>作者结论</dt><dd>${escapeHTML(entry.authorConclusion||'该条笔记未单列结论')}</dd></div><div><dt>景区描述与关键信息</dt><dd>${escapeHTML(entry.keyInfo&&entry.keyInfo!=='—'?entry.keyInfo:'该条笔记未补充关键信息。')}</dd></div></dl>${entry.correctionNote?`<p class="review-correction">${escapeHTML(entry.correctionNote)}</p>`:''}${entry.sourceName||entry.sourceProvince?`<p class="review-source">原条目：${escapeHTML([entry.sourceProvince,entry.sourceName].filter(Boolean).join(' · '))}</p>`:''}<p class="review-source">整理自：${escapeHTML(entry.sourceTitle)}</p></article>`).join('');
}
function renderVisitState(){if(!selected)return;const isVisited=visited.has(selected.id);$('visited-current').setAttribute('aria-pressed',String(isVisited));$('visited-current').setAttribute('aria-label',`${isVisited?'标记为未去过':'标记为已去过'}：${selected.name}`);$('visited-current').title=isVisited?'已去过，点击改为未去过':'未去过，点击标记为已去过';}
let loadingTimer;
function loadSelectedMap(){
  const url=embedURL(selected);
  $('map-recenter').disabled=!url;
  $('map-recenter').setAttribute('aria-label',selected?`回到景区：${selected.name}`:'回到选中景区');
  $('map').title=selected?`景区地图：${selected.name}`:'景区位置地图';
  clearTimeout(loadingTimer);
  $('map-loading').hidden=false;
  $('map-spinner').hidden=!url;
  $('map-loading-label').textContent=url?'正在载入地图…':selected?'原文地点未能唯一定位；下方点评仍可阅读':'请先选择一个景区';
  if(url){
    // Reload only the map so returning to a point preserves the filters and reviews.
    $('map').src=url;
    loadingTimer=setTimeout(()=>{
      $('map-spinner').hidden=true;
      $('map-loading-label').textContent='地图加载较慢，可点「回到景区」重试。';
    },12000);
  }else $('map').removeAttribute('src');
}
$('map-recenter').addEventListener('click',()=>{if(selected&&embedURL(selected))loadSelectedMap();});
function select(id,{updateURL=true}={}){if(idSplits.has(id)){splitLink=id;selected=null;$('selected-name').textContent='请选择具体景点';$('selected-province').textContent='02 / 同名地点已拆分';$('selected-badges').innerHTML='';$('favorite-current').disabled=true;$('favorite-current').textContent='☆';$('favorite-current').setAttribute('aria-pressed','false');$('favorite-current').setAttribute('aria-label','请先选择具体景点再收藏');$('visited-current').disabled=true;$('visited-current').setAttribute('aria-pressed','false');$('visited-current').setAttribute('aria-label','请先选择具体景点再标记到访');$('review-count').textContent='';$('scenic-reviews').innerHTML='<p class="review-empty">选择上方具体地点后，直接查看对应的原有点评。</p>';$('location-note').textContent='原链接涉及不同景点，确认地点后再显示地图。';loadSelectedMap();renderIdentityNotice();render();return;}const s=payload.spots.find(x=>x.id===canonicalId(id));if(!s)return;selected=s;splitLink=null;$('favorite-current').disabled=false;$('visited-current').disabled=false;renderIdentityNotice();$('selected-name').textContent=s.name;$('selected-province').textContent=`02 / ${regionLabel(s)} · 地图定位`;const tier=tiers[s.tier]||tiers.unrated;$('selected-badges').innerHTML=`<span class="badge"><i class="tier-dot" style="--tier:${tier[1]}"></i>索引评级 · ${tier[0]}</span>${s.conditional?'<span class="badge">条件性评价</span>':''}${s.location?.unresolved?'<span class="badge">原文地点未能唯一定位</span>':s.location?'<span class="badge">'+escapeHTML(({entrance:'入口参考点','feature-centre':'景点位置参考','area-centre':'景区范围参考点','representative-point':'景区代表点'})[s.location.precision]||'位置参考点')+'</span>':s.approx?'<span class="badge">历史位置近似</span>':''}`;$('favorite-current').textContent=favorites.has(s.id)?'★':'☆';$('favorite-current').setAttribute('aria-pressed',String(favorites.has(s.id)));$('favorite-current').setAttribute('aria-label',`${favorites.has(s.id)?'取消收藏':'收藏'}${s.name}`);loadSelectedMap();$('location-note').textContent=s.location?.unresolved?`位置待确认：${s.location.notes||'原文没有提供唯一地点名称，暂不放置误导性坐标。'}`:s.location?`${s.location.matchedName||s.name} · ${s.location.notes||'按对应地理实体定位，供浏览参考。'}${s.location.precision==='entrance'?'':' 此点不代表售票或导航入口。'}`:'历史坐标供定位参考，出行时请以地图平台实际检索结果为准。';renderReviews(s);renderVisitState();if(updateURL){const u=new URL(location.href);u.hash='spot='+encodeURIComponent(s.id);history.replaceState(null,'',u);}render();}
$('map').addEventListener('load',()=>{clearTimeout(loadingTimer);if(selected&&embedURL(selected))$('map-loading').hidden=true;});
$('results').addEventListener('click',ev=>{const button=ev.target.closest('button[data-id]');if(button)select(button.dataset.id);});
for(const button of document.querySelectorAll('[data-scope]'))button.addEventListener('click',()=>{scope=button.dataset.scope;$('province').value='';page=0;for(const other of document.querySelectorAll('[data-scope]'))other.setAttribute('aria-pressed',String(other===button));render();});
for(const id of ['search','province','tier','visit-status'])$(id).addEventListener(id==='search'?'input':'change',()=>{page=0;render();});
$('favorites-only').addEventListener('click',()=>{favoritesOnly=!favoritesOnly;page=0;$('favorites-only').setAttribute('aria-pressed',String(favoritesOnly));render();});
$('favorite-current').addEventListener('click',()=>{if(!selected)return;if(favorites.has(selected.id))favorites.delete(selected.id);else favorites.add(selected.id);try{localStorage.setItem(STORAGE,JSON.stringify([...favorites]));}catch{}$('favorite-current').textContent=favorites.has(selected.id)?'★':'☆';$('favorite-current').setAttribute('aria-pressed',String(favorites.has(selected.id)));$('favorite-current').setAttribute('aria-label',`${favorites.has(selected.id)?'取消收藏':'收藏'}${selected.name}`);render();});
$('visited-current').addEventListener('click',()=>{if(!selected)return;if(visited.has(selected.id))visited.delete(selected.id);else visited.add(selected.id);persistLocalSet(VISITED_STORAGE,visited);renderVisitState();render();});
$('previous').addEventListener('click',()=>{page--;render();$('results').scrollTop=0;});$('next').addEventListener('click',()=>{page++;render();$('results').scrollTop=0;});
window.addEventListener('hashchange',()=>{try{const id=decodeURIComponent(location.hash.replace(/^#spot=/,''));if(payload)select(id,{updateURL:false});}catch{}});
const loadJSON=url=>fetch(url,{credentials:'omit'}).then(r=>{if(!r.ok)throw new Error('data unavailable');return r.json();});
Promise.all([loadJSON('./data.json'),loadJSON('./reviews.json').catch(()=>null)]).then(([d,r])=>{payload=d;reviews=r;for(const s of d.spots){const context=(r?.spots?.[s.id]||[]).map(x=>`${x.authorConclusion||''} ${x.keyInfo||''}`).join(' ');searchIndex.set(s.id,[s.name,...regions(s),s.location?.matchedName,...(s.aliases||[]),context].filter(Boolean).join(' ').toLocaleLowerCase());}const allowed=new Set(d.spots.map(x=>x.id));for(const [legacy,canonical] of Object.entries(d.idAliases||{})){if(allowed.has(canonical)&&!allowed.has(legacy))idAliases.set(legacy,canonical);}for(const [legacy,targets] of Object.entries(d.idSplits||{})){if(!allowed.has(legacy)&&!idAliases.has(legacy)&&Array.isArray(targets)&&targets.length>1&&new Set(targets).size===targets.length&&targets.every(id=>allowed.has(id)))idSplits.set(legacy,targets);}const migrate=values=>new Set([...values].map(canonicalId).filter(id=>allowed.has(id)||idSplits.has(id)));favorites=migrate(favorites);visited=migrate(visited);persistLocalSet(STORAGE,favorites);persistLocalSet(VISITED_STORAGE,visited);const provinces=[...new Set(d.spots.flatMap(regions))].sort((a,b)=>a.localeCompare(b,'zh-CN'));for(const p of provinces){const o=document.createElement('option');o.value=p;o.textContent=p;$('province').append(o);}$('total-count').textContent=`${d.spots.length.toLocaleString()} 个目的地`;$('coverage-summary').textContent=`国内 ${d.meta.domesticCount.toLocaleString()} · 海外 ${d.meta.overseasCount.toLocaleString()} · ${Object.keys(d.meta.overseasCountries).length} 个国家` ;const rank={hardcore:0,great:1,good:2,average:3,unrated:4,negative:5};payload.spots.sort((a,b)=>(rank[a.tier]??4)-(rank[b.tier]??4)||a.name.localeCompare(b.name,'zh-CN'));let id;try{id=decodeURIComponent(location.hash.replace(/^#spot=/,''));}catch{}if(idSplits.has(id))select(id,{updateURL:false});else{const initial=payload.spots.find(s=>s.id===canonicalId(id))||payload.spots.find(s=>s.name==='九寨沟')||payload.spots[0];select(initial.id,{updateURL:false});}}).catch(()=>{$('results').innerHTML='<p class="empty">景区索引暂时未能载入，请刷新重试。</p>';$('result-count').textContent='索引载入失败';$('map-loading').hidden=true;});
})();
