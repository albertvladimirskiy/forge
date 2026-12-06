const { BENCH, SQUAT, LB, workout, logSet, sets, text } = require('./lib');

const hint = (page, id, list) => page.evaluate(([id, list]) => { S.cust[dkey(-1)] = { ...newCW('with'), items: [id], sets: { [id]: list } };
  const h = nextWeightHint(id, VD()); return h && { mode: h.mode, lb: Math.round(h.w * 2.20462 * 100) / 100, text: h.text }; }, [id, list]);

module.exports = { name: 'Bodyweight trend and next-weight hint', tests: {
  async 'targets use the 7-day average; a weekly weigher is unchanged'(page, a){
    a.deepEqual(await page.evaluate(() => [trendWeight(), nutrition(T)]), [null, null]);
    const kcalFor = kg => page.evaluate(kg => { const p = S.profile, bmr = 10 * kg + 6.25 * (+p.height) - 5 * (+p.age || 22) + (p.sex === 'm' ? 5 : -161); return Math.round((bmr * (+p.activity || 1.3) + dayActivity(T).kcal) / 10) * 10; }, kg);   // this test is about the weight used; training cost has its own tests (energy.test.js)
    await page.evaluate(() => { S.profile.goal = 'recomp'; S.log = [{ date: dkey(-20), weight: 80 }, { date: dkey(-2), weight: 82 }]; });
    a.deepEqual(await page.evaluate(() => { const t = trendWeight(); return [t.smoothed, t.kg]; }), [false, 82]);
    a.equal(await page.evaluate(() => nutrition(T).kcal), await kcalFor(82));
    await page.evaluate(() => { S.log = [80, 80.4, 79.8, 80.2, 80, 80.1, 82.6].map((w, i) => ({ date: dkey(-6 + i), weight: w })); });
    const t = await page.evaluate(() => trendWeight());
    a.equal(t.smoothed, true); a.equal(t.n, 7); a.ok(Math.abs(t.kg - 80.4429) < 0.001); a.equal(t.raw, 82.6);
    a.equal(await page.evaluate(() => nutrition(T).kcal), await kcalFor(t.kg), 'targets should follow the average, not the salty spike');
    await page.evaluate(() => { S.log = [{ date: dkey(-30), weight: 70 }, { date: dkey(-1), weight: 80 }, { date: T, weight: 82 }]; });
    a.equal(await page.evaluate(() => trendWeight().kg), 81, 'a 30-day-old weigh-in leaked into the window');
    a.deepEqual(await page.evaluate(() => { S.log = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => ({ date: dkey(-8 + i), weight: 80 + i })); _memo = null; return weightTrend().map(p => +p.trend.toFixed(2)); }),
      [80, 80.1, 80.29, 80.56, 80.9, 81.31, 81.78, 82.3, 82.87], 'the chart line is the smoothed trend: each day it moves 10% of the way to the reading');
  },

  async 'weight chart shows the dashed average and the note; other charts and single weigh-ins do not'(page, a){
    await page.evaluate(() => { S.log = [0, 1, 2, 3, 4, 5, 6].map(i => ({ date: dkey(-6 + i), weight: 80 + i % 3, squat: 100 + i })); view = 'build'; buildSub = 'log'; chartKey = 'weight'; render(); });
    a.equal(await page.evaluate(() => !!document.querySelector('.spark path[stroke-dasharray]')), true);
    a.match(await page.evaluate(() => document.getElementById('app').textContent), /7-day average .* from 7 weigh-ins/);
    await page.evaluate(() => { chartKey = 'squat'; render(); });
    a.equal(await page.evaluate(() => !!document.querySelector('.spark path[stroke-dasharray]')), false);
    await page.evaluate(() => { S.log = [{ date: T, weight: 80 }]; buildSub = 'fuel'; render(); });
    a.doesNotMatch(await page.evaluate(() => document.getElementById('app').textContent), /7-day average/);
    await page.evaluate(() => { S.log = [0, 1, 2].map(i => ({ date: dkey(-i), weight: 80 + i })); render(); });
    a.match(await page.evaluate(() => document.getElementById('app').textContent), /Based on your 7-day average weight/);
  },

  async 'no hint without history, for timed exercises, or when only warm-ups were logged'(page, a){
    a.equal(await page.evaluate(id => nextWeightHint(id, VD()), BENCH), null);
    a.equal(await page.evaluate(() => nextWeightHint('plank', VD())), null);
    a.equal(await hint(page, BENCH, [{ w: LB(45), r: 10, wu: 1 }]), null);
  },

  async 'go up / repeat rules'(page, a){
    const w = lb => LB(lb);
    let h = await hint(page, BENCH, [{ w: w(135), r: 8 }, { w: w(135), r: 8 }, { w: w(135), r: 8 }]);
    a.deepEqual([h.mode, h.lb], ['up', 140]);
    h = await hint(page, BENCH, [{ w: w(135), r: 8 }, { w: w(135), r: 7 }, { w: w(135), r: 6 }]);
    a.deepEqual([h.mode, h.lb], ['repeat', 135]);
    h = await hint(page, BENCH, [{ w: w(185), r: 5 }, { w: w(185), r: 5 }, { w: w(185), r: 5 }]);
    a.equal(h.mode, 'repeat'); a.match(h.text, /Log RPE on heavy sets/);
    h = await hint(page, BENCH, [{ w: w(185), r: 5, rpe: 7.5 }, { w: w(185), r: 5, rpe: 8 }, { w: w(185), r: 5, rpe: 8 }]);
    a.deepEqual([h.mode, h.lb], ['up', 190]);
    h = await hint(page, BENCH, [{ w: w(135), r: 8, rpe: 8 }, { w: w(135), r: 8, rpe: 9 }, { w: w(135), r: 8, rpe: 9.5 }]);
    a.equal(h.mode, 'repeat'); a.match(h.text, /RPE 9\.5/);
    h = await hint(page, BENCH, [{ w: w(135), r: 8, rpe: 9 }, { w: w(135), r: 8, rpe: 9 }]);
    a.equal(h.mode, 'repeat');
    h = await hint(page, BENCH, [{ w: w(135), r: 10 }]);
    a.equal(h.mode, 'repeat', 'one unrated set is too little to go on');
    h = await hint(page, BENCH, [{ w: w(135), r: 8, rpe: 7 }]);
    a.deepEqual([h.mode, h.lb], ['up', 140]);
    h = await hint(page, BENCH, [{ w: w(45), r: 10, wu: 1 }, { w: w(135), r: 8 }, { w: w(135), r: 8 }]);
    a.deepEqual([h.mode, h.lb], ['up', 140]);
    h = await hint(page, BENCH, [{ w: w(95), r: 12 }, { w: w(115), r: 10 }, { w: w(135), r: 8 }, { w: w(135), r: 8 }]);
    a.deepEqual([h.mode, h.lb], ['up', 140]);
    h = await hint(page, SQUAT, [{ w: w(225), r: 8 }, { w: w(225), r: 8 }]);
    a.deepEqual([h.mode, h.lb], ['up', 235], 'lower-body barbell lifts jump 10 lb');
    await page.evaluate(() => { S.profile.unit = 'metric'; });
    h = await hint(page, BENCH, [{ w: 100, r: 8 }, { w: 100, r: 8 }]);
    a.match(h.text, /102\.5 kg today/);
  },

  async 'TODAY line renders, the boxes start at the suggestion, hard sets get no USE button'(page, a){
    await page.evaluate(([id, kg]) => { S.cust[dkey(-1)] = { ...newCW('with'), items: [id], sets: { [id]: [{ w: kg, r: 8 }, { w: kg, r: 8 }, { w: kg, r: 8 }] } }; }, [BENCH, LB(135)]);
    await workout(page, [BENCH]);
    a.match(await text(page, '.benchn'), /TODAY · 3 sets at 135 lb, all 8\+ reps, no drop-off\. Up to 140 lb today\. USE 140 lb/);
    a.equal(await page.evaluate(id => document.querySelector(`[data-dr="${id}|w"]`).value, BENCH), '140', 'the weight goes up by itself');
    await page.click('[data-act=w-usenext]');
    a.equal(await page.evaluate(id => document.querySelector(`[data-dr="${id}|w"]`).value, BENCH), '140');
    await page.click(`[data-act=w-log][data-v="${BENCH}"]`);
    a.equal(Math.round((await sets(page, BENCH))[0].w * 2.20462), 140);
    await page.evaluate(([id, kg]) => { S.cust[dkey(-1)].sets[id] = [{ w: kg, r: 8, rpe: 9.5 }]; render(); }, [BENCH, LB(135)]);
    a.equal(await page.evaluate(() => !!document.querySelector('[data-act=w-usenext]')), false);
  },

  async 'program targets: double progression, and a back-off after two short sessions'(page, a){
    const w = lb => LB(lb), DB = 'incline-dumbbell-bench-press';
    await page.evaluate(() => { S.swap[VD()] = 'ppl3_P'; });   // Push day: incline DB press 3 x 8-10
    a.deepEqual(await page.evaluate(id => blockTarget(id, VD()), DB), { lo: 8, hi: 10, sec: false });
    let h = await hint(page, DB, [{ w: w(50), r: 10 }, { w: w(50), r: 10 }, { w: w(50), r: 10 }]);
    a.deepEqual([h.mode, h.lb], ['up', 55]); a.match(h.text, /55 lb × 8 today/);
    h = await hint(page, DB, [{ w: w(50), r: 10 }, { w: w(50), r: 9 }, { w: w(50), r: 8 }]);
    a.deepEqual([h.mode, h.lb], ['repeat', 50]); a.match(h.text, /aim for 9 on every set/);
    a.equal(await page.evaluate(id => prefill(id, VD()).r, DB), '9', 'the rep box starts at the new target');
    h = await hint(page, DB, [{ w: w(60), r: 8 }, { w: w(60), r: 7 }]);
    a.equal(h.mode, 'repeat', 'one short session is not enough to back off');
    await page.evaluate(([id, kg]) => { S.cust[dkey(-8)] = { ...newCW('with'), items: [id], sets: { [id]: [{ w: kg, r: 7 }, { w: kg, r: 7 }] } }; }, [DB, w(60)]);
    h = await hint(page, DB, [{ w: w(60), r: 8 }, { w: w(60), r: 7 }]);
    a.deepEqual([h.mode, h.lb], ['down', 55], '10% off 60 lb, to the nearest 5 lb');
  },

  async 'bodyweight reps and timed holds get a target too, and fill the boxes'(page, a){
    const r = await page.evaluate(() => {
      S.cust[dkey(-1)] = { ...newCW('with'), items: ['push-up', 'plank'], sets: { 'push-up': [{ r: 12 }, { r: 10 }], plank: [{ t: 40 }, { t: 45 }] } };
      return { pu: nextWeightHint('push-up', VD()).r, pf: prefill('push-up', VD()).r, pl: nextWeightHint('plank', VD()).t, ps: prefill('plank', VD()).ts }; });
    a.deepEqual(r, { pu: 11, pf: '11', pl: 50, ps: '50' });
  },

  async 'a different rep range carries the strength over: 185 x 5 becomes about 170 x 8 on an 8-10 plan'(page, a){
    await page.evaluate(() => { S.swap[VD()] = 'ul4_L'; });                    // Lower: back squat 4 x 6-8
    let h = await hint(page, SQUAT, [{ w: LB(185), r: 5 }, { w: LB(185), r: 5 }, { w: LB(185), r: 5 }, { w: LB(185), r: 5 }]);
    a.equal(h.mode, 'repeat', '5 reps on a 6-8 plan is one short: same weight, more reps');
    await page.evaluate(() => { S.swap[VD()] = 'ppl3_L'; });                   // Legs: back squat 4 x 6-8 too; use a custom 8-10 below
    await page.evaluate(() => { ALLDAYS.ppl3_L.blocks.find(b => (BLOCKLIB[b.id] || [])[0] === 'Barbell Back Squat').l = 'Barbell Back Squat — 4 x 8-10'; });
    h = await hint(page, SQUAT, [{ w: LB(185), r: 5 }, { w: LB(185), r: 5 }, { w: LB(185), r: 5 }, { w: LB(185), r: 5 }]);
    a.deepEqual([h.mode, h.lb], ['down', 170]); a.match(h.text, /185 lb × 5 last time is about 170 lb × 8 for this plan's 8-10 range/);
    a.equal(await page.evaluate(id => prefill(id, VD()).r, SQUAT), '8');
    h = await hint(page, SQUAT, [{ w: LB(95), r: 15 }, { w: LB(95), r: 15 }]);
    a.equal(h.mode, 'up'); a.ok(h.lb > 100, 'lots of reps at a light weight jumps more than one step: ' + h.lb);
  },
} };
