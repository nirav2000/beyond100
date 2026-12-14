import test from 'node:test';
import assert from 'node:assert/strict';
import {TECHNIQUES,makeQuestion,seeded} from '../engine.mjs';
import {thinkingMeaning,factorMeaning,measurementMeaning,countingMeaning,meaningHTML,pairMeaning,handshakeMeaning} from '../meaning.mjs';
test('all twenty techniques have meaningful generated explanations',()=>{for(const t of TECHNIQUES)for(let level=1;level<=3;level++)for(let seed=1;seed<=20;seed++){const v=thinkingMeaning(makeQuestion({technique:t.id,level,rng:seeded(seed)}));for(const k of ['equation','quantities','operation','result'])assert.ok(typeof v[k]==='string'&&v[k].length&&!/undefined|NaN/.test(v[k]),t.id+' '+k);assert.match(meaningHTML(v),/What do the numbers represent/);}});
test('worked meanings specify the result',()=>{assert.match(pairMeaning.quantities,/FOR EACH captain/);assert.match(handshakeMeaning.result,/36 unique handshakes/);assert.match(countingMeaning(4,1,[3,2,1,1],6).result,/6 complete orders/);assert.match(factorMeaning(36,4).result,/4 and 9/);for(const [id,unit] of [['perimeter','cm'],['area','cm²'],['edge','cm'],['surface','cm²'],['volume','cm³']])assert.ok(measurementMeaning(id,4,3,2).result.includes(unit));});
