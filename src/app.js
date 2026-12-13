import {SOURCES,STEPS,SWITCHES,DEFAULT_SCENARIO,activeSteps,activeBranches,activeDocs,progress} from './data.js';

const STORAGE_KEY='alur-nikah:progress:v1';
const nodes={quick:document.querySelector('#quick-route'),all:document.querySelector('#all-route'),branches:document.querySelector('#branch-section'),docs:document.querySelector('#document-list'),sources:document.querySelector('#source-list'),controls:document.querySelector('#scenario-controls'),modal:document.querySelector('#detail-modal')};
const validScenario = s => {const next={...DEFAULT_SCENARIO};if(s&&typeof s==='object')for(const k of Object.keys(next)){if(k==='marital'){if(['first','divorced','widowed'].includes(s[k]))next[k]=s[k];}else if(typeof s[k]==='boolean')next[k]=s[k];}if(next.under19)next.under21=true;return next;};
function getSaved(){try{const raw=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null');if(raw?.version!==1)return null;const checks={};if(raw.checked&&typeof raw.checked==='object')for(const [k,v] of Object.entries(raw.checked)){if(/^[-a-z0-9]{1,45}$/.test(k)&&v===true)checks[k]=true;}return {tab:raw.tab==='praktis'?'praktis':'semua',filter:'all',scenario:validScenario(raw.scenario),checked:checks};}catch{return null;}}
const state=getSaved()||{tab:'semua',filter:'all',scenario:{...DEFAULT_SCENARIO},checked:{}};
function save(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify({version:1,tab:state.tab,scenario:state.scenario,checked:state.checked}));}catch{toast('Penyimpanan lokal tidak tersedia di peramban ini. Gunakan ekspor JSON.');}}
const icon=(name,cls='')=>`<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const scenario=()=>state.tab==='praktis'?DEFAULT_SCENARIO:state.scenario;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let toastTimer;
function toast(message){const t=document.querySelector('#toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3200);}

const PHASE_SLUGS={'Rencanakan':'plan','Persiapan':'prepare','Instansi asal':'origin','KUA tujuan':'register','Pelaksanaan':'ceremony','Setelah akad':'finish'};
// Native <details> makes every timeline stage keyboard-, touch-, and screen-reader-friendly.
// Expand/collapse is UI-only state; document checks continue to share localStorage v1.
const expandedSteps=new Set();
function stepHtml(step,index,sc,mode='all'){
  const docs=activeDocs(sc).filter(d=>d.step===step.id);
  const count=docs.filter(d=>state.checked[d.id]).length;
  const allDone=docs.length>0&&count===docs.length;
  const badge=step.optional?'Bila perlu':docs.length?`${count}/${docs.length} siap`:'Lihat persyaratan';
  const phase=PHASE_SLUGS[step.phase]||'prepare';
  const key=`${mode}:${step.id}`;
  const isOpen=expandedSteps.has(key);
  const inputList=step.input.map(item=>`<li>${esc(item)}</li>`).join('');
  const checks=docs.length?`<div class='step-checks'><div class='step-check-heading'><h4>Checklist tahap ini</h4><span>${count}/${docs.length} ditandai</span></div><p class='step-check-hint'>Centang bila berkas atau hasilnya sudah siap. Tersimpan otomatis di perangkat ini.</p><div class='step-check-list'>${docs.map(docHtml).join('')}</div></div>`:`<div class='step-checks step-no-check'><h4>Checklist tahap ini</h4><p>Belum ada item centang khusus untuk tahap ini. Gunakan daftar persiapan di sebelah kiri sebagai panduan.</p></div>`;
  return `<li class='journey-step phase-${phase} ${allDone?'is-done':''}'><span class='journey-node' aria-hidden='true'>${allDone?'✓':String(index+1).padStart(2,'0')}</span><details class='step-details' data-expand-step='${key}' data-step-number='${String(index+1).padStart(2,'0')}' ${isOpen?'open':''}><summary class='step-card ${step.optional?'locked':''}'><span class='step-icon'>${icon(step.icon)}</span><span class='step-copy'><span class='step-agency'>${icon('map')} <span>URUS DI: <strong>${esc(step.agency)}</strong></span></span><strong class='step-title'>${esc(step.title)}</strong><span class='step-summary'>${esc(step.summary)}</span></span><span class='step-action'><span class='card-pill ${allDone?'finished':''}'>${allDone?'✓ Selesai':esc(badge)}</span><span class='step-more'><span class='step-more-closed'>Buka rincian</span><span class='step-more-open'>Tutup rincian</span> ${icon('chevron')}</span></span></summary><div class='step-expand'><div class='step-expand-grid'><section class='step-requirements'><h4>${icon('id')} Bawa / siapkan</h4><ul class='step-input-list'>${inputList}</ul><p class='step-verify-note'>Daftar ini panduan awal. Cocokkan dokumen asli dan salinan yang diterima instansi setempat.</p></section>${checks}</div><div class='step-result'><span class='step-result-icon'>${icon('check')}</span><div><strong>Hasil yang perlu diperoleh</strong><p>${esc(step.output)}</p></div></div><div class='step-expand-actions'><span>${icon('shield')} Progres checklist tersimpan di browser, bukan dikirim ke server.</span><button type='button' class='step-detail-btn' data-step='${step.id}'>Penjelasan lengkap & sumber ${icon('chevron')}</button></div></div></details></li>`;
}
function renderQuick(){const sc=DEFAULT_SCENARIO;const list=activeSteps(sc);const stages=[...new Set(list.map(s=>s.phase))];let n=0;nodes.quick.innerHTML=stages.map(phase=>{const html=list.filter(s=>s.phase===phase).map(s=>stepHtml(s,n++,sc,'quick')).join('');return `<h3 class="stage-label"><span class="stage-counter">${String(stages.indexOf(phase)+1).padStart(2,'0')}</span> ${esc(phase)}</h3><ol class="quick-grid">${html}</ol>`;}).join('');}
function renderAll(){const sc=state.scenario;const list=activeSteps(sc);nodes.all.innerHTML=sc.abroad?'<li class="coverage-alert"><strong>Jalur luar negeri memerlukan alur terpisah.</strong><p>Dokumen, otoritas pencatatan, kedutaan, dan kewajiban pelaporan berbeda menurut negara. Kami tidak menampilkan langkah KUA domestik sebagai seolah-olah berlaku. Mulai dengan KBRI/KJRI dan referensi resmi di bawah.</p></li>':list.map((x,i)=>stepHtml(x,i,sc,'all')).join('');const branches=activeBranches(sc);if(sc.marital!=='first')branches.push({id:'marital',icon:'book',name:sc.marital==='divorced'?'Pernah menikah — cerai hidup':'Pernah menikah — cerai mati',action:sc.marital==='divorced'?'Siapkan akta cerai asli untuk verifikasi KUA.':'Siapkan akta kematian pasangan terdahulu.',detail:'Kematian orang tua calon pengantin adalah kondisi berbeda, bukan bukti status duda/janda.',sources:['k888']});if(sc.outside)branches.push({id:'outside',icon:'wallet',name:'Akad di luar kantor / jam kerja',action:'Konfirmasi kode billing resmi; tarif yang tercantum Rp600.000 bila memenuhi ketentuan.',detail:'Pembayaran bukan melalui rekening pribadi. Tanyakan pengecualian yang berlaku.',sources:['k888']});nodes.branches.innerHTML=`<h3 class="branch-title">Percabangan kondisi khusus</h3>`+(branches.length?`<div class="branch-grid">${branches.map(b=>`<article class="branch-card"><span class="step-icon">${icon(b.icon)}</span><div><h4>${esc(b.name)}</h4><p>${esc(b.action)}</p><small>${esc(b.detail)}</small><button class="text-link" type="button" data-branch="${b.id}">Lihat dasar aturan →</button></div></article>`).join('')}</div>`:'<p class="empty-branches">Tidak ada kondisi khusus tambahan yang dipilih. Prosedur dasar tetap perlu diverifikasi oleh KUA.</p>');}
function docHtml(doc){const checked=!!state.checked[doc.id];return `<label class="doc-row ${checked?'checked':''}"><input type="checkbox" data-doc="${esc(doc.id)}" ${checked?'checked':''}/><span><strong>${esc(doc.title)}</strong><small>${esc(doc.details||STEPS.find(s=>s.id===doc.step)?.agency||'')}</small></span><span class="doc-owner">${esc(doc.owner)}</span></label>`;}
function renderDocs(){const visible=activeDocs(scenario()).filter(d=>state.filter==='all'||(state.filter==='done'?state.checked[d.id]:!state.checked[d.id]));nodes.docs.innerHTML=visible.length?visible.map(docHtml).join(''):'<p class="doc-none">Tidak ada berkas pada filter ini.</p>';document.querySelectorAll('.filter').forEach(x=>{const active=x.dataset.filter===state.filter;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active));});}
function renderProgress(){const p=progress(scenario(),state.checked);document.querySelector('#progress-text').textContent=`${p.done} dari ${p.total} berkas selesai`;document.querySelector('#progress-note').textContent=!p.total?'Belum tersedia checklist terverifikasi untuk jalur ini.':p.done===p.total?'Checklist aktif sudah lengkap. Tetap lakukan verifikasi KUA.':`Masih ada ${p.total-p.done} item untuk ditinjau`;const val=p.total?Math.round(p.done/p.total*100):0;document.querySelector('#progress-fill').style.width=`${val}%`;document.querySelector('#progress-bar').setAttribute('aria-valuenow',String(val));}
// Keep checkbox focus, accordion state and micro-interactions intact.
// Rebuilding all cards on each check previously caused the panel to jump and interrupted motion.
function syncChecklistUi(changedId,checked){
  document.querySelectorAll('[data-doc]').forEach(input=>{
    if(input.dataset.doc!==changedId)return;
    input.checked=checked;
    const row=input.closest('.doc-row');
    if(!row)return;
    row.classList.toggle('checked',checked);
    if(!checked)row.classList.remove('just-checked');
    else{
      row.classList.add('just-checked');
      row.addEventListener('animationend',event=>{
        if(event.animationName==='check-tick')row.classList.remove('just-checked');
      },{once:true});
    }
  });
  document.querySelectorAll('.journey-step').forEach(item=>{
    const detail=item.querySelector('details[data-expand-step]');
    if(!detail)return;
    const [mode,stepId]=detail.dataset.expandStep.split(':');
    const sc=mode==='quick'?DEFAULT_SCENARIO:state.scenario;
    const docs=activeDocs(sc).filter(doc=>doc.step===stepId);
    const done=docs.filter(doc=>state.checked[doc.id]).length;
    const complete=docs.length>0&&done===docs.length;
    item.classList.toggle('is-done',complete);
    const node=item.querySelector('.journey-node');
    if(node)node.textContent=complete?'✓':detail.dataset.stepNumber;
    const pill=detail.querySelector('.card-pill');
    if(pill){
      pill.classList.toggle('finished',complete);
      const step=STEPS.find(item=>item.id===stepId);
      pill.textContent=complete?'✓ Selesai':step?.optional?'Bila perlu':docs.length?`${done}/${docs.length} siap`:'Lihat persyaratan';
    }
    const count=detail.querySelector('.step-check-heading > span');
    if(count)count.textContent=`${done}/${docs.length} ditandai`;
  });
  // Filtered global checklists may need items added/removed. The default view stays
  // mounted so keyboard focus and the checkmark animation are never interrupted.
  if(state.filter!=='all')renderDocs();
}
function renderSources(){nodes.sources.innerHTML=Object.entries(SOURCES).map(([k,s])=>`<a class="source-card" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"><span class="source-type">${esc(s.type)}</span><strong>${esc(s.title)}</strong><p>${esc(s.sections)}</p><span>Buka referensi ↗</span></a>`).join('');}
function renderControls(){nodes.controls.innerHTML=SWITCHES.map(item=>`<label class="scenario-option"><input type="checkbox" data-scenario="${item.id}" ${state.scenario[item.id]?'checked':''}/><span><strong>${esc(item.name)}</strong><small>${esc(item.detail)}</small></span></label>`).join('');document.querySelector('#marital-select').value=state.scenario.marital;}
function renderTabs(){const general=state.tab==='semua';document.querySelector('#panel-semua').hidden=!general;document.querySelector('#panel-praktis').hidden=general;document.querySelectorAll('[data-tab]').forEach(t=>{const active=t.dataset.tab===state.tab;t.classList.toggle('active',active);t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;});}
function render(){renderTabs();renderControls();renderQuick();renderAll();renderDocs();renderProgress();save();}
function sourceList(ids){return `<div class="modal-block modal-source"><h4>Dasar aturan & referensi</h4>${ids.map(id=>`<a target="_blank" rel="noopener noreferrer" href="${esc(SOURCES[id].url)}">${esc(SOURCES[id].title)} ↗</a>`).join('')}</div>`;}
function showStep(id){const step=STEPS.find(x=>x.id===id);if(!step)return;const sc=scenario();const docs=activeDocs(sc).filter(d=>d.step===id);document.querySelector('#modal-body').innerHTML=`<div class="modal-header"><span class="step-icon">${icon(step.icon)}</span><div><div class="modal-kicker">${esc(step.phase)} · ${esc(step.agency)}</div><h3 id="modal-title">${esc(step.title)}</h3></div></div><p class="modal-text">${esc(step.detail)}</p><div class="modal-block"><h4>Apa yang perlu dibawa / disiapkan?</h4><ul>${step.input.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div><div class="modal-block"><h4>Output tahap ini</h4><p class="modal-text" style="margin:0">${esc(step.output)}</p></div>${docs.length?`<div class="modal-block"><h4>Centang progres pada tahap ini</h4><div class="modal-docs">${docs.map(docHtml).join('')}</div></div>`:''}<div class="modal-alert">${esc(step.note)}</div>${sourceList(step.sources)}`;nodes.modal.showModal();}
function showBranch(id){const sc=state.scenario;const b=[...activeBranches(sc),...(sc.marital!=='first'?[{id:'marital',name:'Status perkawinan terdahulu',action:'Pastikan akta cerai/kematian pasangan sesuai data',detail:'Konsultasikan KUA',sources:['k888']}]:[]),...(sc.outside?[{id:'outside',name:'Lokasi/jam akad',action:'Tarif dan billing resmi',detail:'Konfirmasi KUA',sources:['k888']}]:[])].find(x=>x.id===id);if(!b)return;document.querySelector('#modal-body').innerHTML=`<div class="modal-header"><span class="step-icon">${icon(b.icon||'info')}</span><div><div class="modal-kicker">Kondisi khusus</div><h3 id="modal-title">${esc(b.name)}</h3></div></div><p class="modal-text">${esc(b.action)}</p><div class="modal-alert">${esc(b.detail)}</div>${sourceList(b.sources)}`;nodes.modal.showModal();}
function switchTab(tab){state.tab=tab;state.filter='all';render();document.querySelector('#jelajahi').scrollIntoView({behavior:'smooth',block:'start'});}
function exportState(){const payload={version:1,exportedAt:new Date().toISOString(),description:'Hanya pilihan kondisi dan status checklist, bukan dokumen identitas',scenario:state.scenario,checked:state.checked};const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download='alur-nikah-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);toast('Progres berhasil disiapkan untuk diunduh.');}
function importState(file){if(!file||file.size>100_000){toast('File JSON tidak valid atau terlalu besar.');return;}const reader=new FileReader();reader.onload=()=>{try{const p=JSON.parse(reader.result);if(p.version!==1||!p.checked||typeof p.checked!=='object')throw new Error('invalid');const allowed=new Set(activeDocs({...DEFAULT_SCENARIO,crossA:true,crossB:true,outside:true,proxy:true,late:true,under21:true,under19:true,marital:'divorced',foreign:true,service:true,guardian:true,rt:true,abroad:false}).map(d=>d.id).concat(['akta-mati-pasangan']));state.checked={};for(const [k,v]of Object.entries(p.checked))if(allowed.has(k)&&v===true)state.checked[k]=true;state.scenario=validScenario(p.scenario);render();toast('Progres berhasil diimpor.');}catch{toast('Gagal membaca file progres. Pastikan format JSON ekspor aplikasi.');}};reader.readAsText(file);}
// A checklist update re-renders the timeline; preserve the expanded stages in memory.
document.addEventListener('toggle',e=>{
  const detail=e.target;
  if(!(detail instanceof HTMLDetailsElement)||!detail.matches('[data-expand-step]'))return;
  if(detail.open)expandedSteps.add(detail.dataset.expandStep);
  else expandedSteps.delete(detail.dataset.expandStep);
},true);
document.addEventListener('click',e=>{const t=e.target.closest('[data-tab],[data-step],[data-branch],[data-filter]');if(!t)return;if(t.dataset.tab)switchTab(t.dataset.tab);if(t.dataset.step)showStep(t.dataset.step);if(t.dataset.branch)showBranch(t.dataset.branch);if(t.dataset.filter){state.filter=t.dataset.filter;renderDocs();}});
document.addEventListener('change',e=>{if(e.target.matches('[data-doc]')){const docId=e.target.dataset.doc;const isChecked=e.target.checked;state.checked[docId]=isChecked;save();renderProgress();syncChecklistUi(docId,isChecked);}if(e.target.matches('[data-scenario]')){state.scenario[e.target.dataset.scenario]=e.target.checked;if(state.scenario.under19)state.scenario.under21=true;render();}if(e.target.id==='marital-select'){state.scenario.marital=e.target.value;render();}});
document.querySelector('#modal-close').addEventListener('click',()=>nodes.modal.close());nodes.modal.addEventListener('click',e=>{if(e.target===nodes.modal)nodes.modal.close();});document.querySelector('#show-all').addEventListener('click',()=>switchTab('semua'));document.querySelector('#default-btn').addEventListener('click',()=>{state.scenario={...DEFAULT_SCENARIO};render();toast('Kondisi dikembalikan ke contoh awal.');});document.querySelector('#export-btn').addEventListener('click',exportState);document.querySelector('#import-btn').addEventListener('click',()=>document.querySelector('#import-file').click());document.querySelector('#import-file').addEventListener('change',e=>{importState(e.target.files?.[0]);e.target.value='';});document.querySelector('#reset-btn').addEventListener('click',()=>{if(confirm('Hapus semua centang dan kembalikan pilihan kondisi? Tindakan ini tidak bisa dibatalkan kecuali ada file ekspor.')){state.checked={};state.scenario={...DEFAULT_SCENARIO};render();toast('Semua progres lokal direset.');}});document.querySelector('#print-btn').addEventListener('click',()=>window.print());
renderSources();render();if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
