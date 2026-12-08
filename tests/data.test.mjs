import test from 'node:test';
import assert from 'node:assert/strict';
import {SOURCES,STEPS,DEFAULT_SCENARIO,activeDocs,activeSteps,activeBranches,progress} from '../src/data.js';
test('sumber resmi pada setiap tahapan harus terdefinisi',()=>{assert.ok(STEPS.length>=10);for(const s of STEPS){assert.ok(s.title&&s.output);for(const ref of s.sources)assert.ok(SOURCES[ref]);}});
test('jalur standar lintas kecamatan menghasilkan N10 hanya untuk calon terkait',()=>{const docs=activeDocs(DEFAULT_SCENARIO).map(d=>d.id);assert.ok(docs.includes('n10-a'));assert.ok(!docs.includes('n10-b'));assert.ok(activeSteps(DEFAULT_SCENARIO).some(x=>x.id==='n10'));});
test('jalur tanpa lintas kecamatan tidak menampilkan N10',()=>{const s={...DEFAULT_SCENARIO,crossA:false,crossB:false};assert.ok(!activeDocs(s).some(d=>d.id.startsWith('n10')));assert.ok(!activeSteps(s).some(x=>x.id==='n10'));});
test('jalur khusus menambah persyaratan relevan',()=>{const s={...DEFAULT_SCENARIO,proxy:true,late:true,under19:true,under21:true,foreign:true,marital:'widowed'};const ids=activeDocs(s).map(x=>x.id);for(const id of ['kuasa','disp-camat','disp-court','n5','wna','akta-mati-pasangan'])assert.ok(ids.includes(id));assert.ok(activeBranches(s).length>=5);});
test('progres mengikuti dokumen aktif saja',()=>{const base=progress(DEFAULT_SCENARIO,{});const p=progress(DEFAULT_SCENARIO,{'ktp-a':true,'ktp-b':true});assert.equal(p.done,2);assert.equal(p.total,base.total);});
test('tidak ada NIK atau nama pribadi di data publik',()=>{const contents=JSON.stringify({STEPS,SOURCES});assert.ok(!contents.includes('Faiz'));assert.ok(!contents.includes('Fathia'));assert.ok(!/\b\d{16}\b/.test(contents));});
