import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const app=readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
const css=readFileSync(new URL('../style.css',import.meta.url),'utf8');
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');

test('micro interactions respect reduced motion',()=>{
  assert.match(css, /@media\s*\(prefers-reduced-motion:reduce\)/);
  assert.match(css, /@keyframes icon-ack/);
  assert.match(css, /@keyframes check-tick/);
  assert.match(css, /\.hero-journey-path\{animation:route-walk 14s linear infinite\}/);
  assert.match(css, /@keyframes hero-stage-float/);
  assert.match(css, /\.hero-journey-path,\.hero-art>svg \.hero-stage\{animation:none!important/);
});
test('checkboxes update mounted accordions without rerendering them',()=>{
  assert.match(app, /function syncChecklistUi\(/);
  assert.match(app, /save\(\);renderProgress\(\);syncChecklistUi\(docId,isChecked\)/);
  assert.doesNotMatch(app, /renderProgress\(\);renderDocs\(\);renderQuick\(\);renderAll\(\)/);
  assert.match(app, /alur-nikah:progress:v1/);
});
test('static cache version is bumped for motion release',()=>{
  assert.match(sw, /alur-nikah-v5-hero-motion/);
});
