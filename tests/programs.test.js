/* The pre-built program library (programs-db.js): every program expands into a working week, every exercise has a real set log,
   the picker filters by focus, and a program can be chosen and trained from Today. */
module.exports = { name: 'Program library', tests: {
  async 'every program is a full week, its exercises exist in the library, and block ids are unique'(page, a){
    const r = await page.evaluate(() => {
      const bad = [], ids = new Set(), dup = [];
      for (const k of Object.keys(PROGRAMS)){
        const w = WEEKS[k]; if (!w || w.length !== 7) bad.push(k + ': not 7 days');
        for (const d of new Set(w)) for (const b of d.blocks){ if (ids.has(b.id) && !w.some(x => x !== d && x.id === d.id)) dup.push(b.id); }
        for (const d of w) for (const b of d.blocks) ids.add(b.id);
      }
      for (const [bid, names] of Object.entries(BLOCKLIB)) for (const n of names) if (!EXBYID[exSlug(n)]) bad.push(bid + ': ' + n);
      return { n: Object.keys(PROGRAMS).length, bad, dup: [...new Set(dup)].length,
        perBlockIds: Object.values(WEEKS).flat().flatMap(d => d.blocks.map(b => d.id + '|' + b.id)) };
    });
    a.ok(r.n >= 30, `at least 30 programs, got ${r.n}`);
    a.deepEqual(r.bad, []);
    const owner = {}; for (const s of r.perBlockIds){ const [d, b] = s.split('|'); if (owner[b] && owner[b] !== d) a.fail(`block ${b} is in both ${owner[b]} and ${d}`); owner[b] = d; }
  },

  async 'every day of every program draws on Today without an error'(page, a){
    const ks = await page.evaluate(() => Object.keys(PROGRAMS));
    for (const k of ks) for (let i = 0; i < 7; i++){
      await page.evaluate(([k, i]) => { S.profile.program = k; WEEK = WEEKS[k]; S.meta.start = dkey(-60);
        viewOff = (i - dowIdx(T) + 7) % 7; view = 'today'; openBlock = 'train'; render(); }, [k, i]);
    }
    a.ok(true);
  },

  async 'the Settings picker filters by focus and switches the program'(page, a){
    await page.evaluate(() => { view = 'plan'; render(); });
    await page.click('[data-act=progf][data-v=muscle]');
    const shown = await page.$$eval('[data-act=setprog]', bs => bs.map(b => b.dataset.v));
    a.ok(shown.includes('ppl6') && shown.includes('marathon'), 'muscle programs are listed');
    a.ok(!shown.includes('standard') && !shown.includes('kb3'), 'other focuses are hidden');
    await page.click('[data-act=setprog][data-v=ppl6]');
    a.equal(await page.evaluate(() => S.profile.program), 'ppl6');
    a.ok(await page.evaluate(() => WEEK === WEEKS.ppl6), 'WEEK follows the choice');
    const t = await page.evaluate(() => document.getElementById('app').textContent);
    a.match(t, /Why it works:/); a.match(t, /Hard · 6 days a week/);
    await page.click('[data-act=progf][data-v=all]');
    a.ok((await page.$$('[data-act=setprog]')).length >= 30, 'ALL shows every program');
  },

  async 'a program exercise logs through the normal set log and counts as part of the planned block'(page, a){
    await page.evaluate(() => { S.profile.program = 'five5'; WEEK = WEEKS.five5; S.swap[VD()] = 'five5_A'; S.meta.start = dkey(-60);
      view = 'today'; openBlock = 'train'; openBlock2 = 'five5_A_0'; render(); });
    const t = await page.evaluate(() => document.getElementById('app').textContent);
    a.match(t, /Barbell Back Squat — 5 x 5/);
    a.match(t, /All 25 reps done/, 'the program progression rule is shown');
    await page.click('[data-act=w-blkadd][data-v=barbell-back-squat]');
    const cw = await page.evaluate(() => S.cust[VD()]);
    a.ok(cw.items.includes('barbell-back-squat') && cw.blk.includes('barbell-back-squat'), 'held in the day\'s workout on behalf of the block');
  },

  async 'a dense session costs more calories than a plain one of the same length (met override)'(page, a){
    const r = await page.evaluate(() => { S.log.push({ date: T, weight: 80 });
      const cost = id => { S.swap[T] = id; const x = dayActivity(T).items.find(i => i.l === ALLDAYS[id].title); return x && x.kcal / x.min; };
      return { marathon: cost('marathon_C'), ppl: cost('ppl6_P'), rest: cost('rest') }; });
    a.ok(r.marathon > r.ppl, `2-hour session at MET 6 (${r.marathon}) costs more per minute than MET 5 (${r.ppl})`);
    a.ok(r.rest < r.ppl, 'a rest day costs less per minute than lifting');
  },

  async 'first-run setup offers the same picker'(page, a){
    await page.evaluate(() => { S.meta.onboarded = false; obStep = 3; obD = null; render(); });
    await page.click('[data-act=ob-progf][data-v=home]');
    const shown = await page.$$eval('[data-act=ob-set][data-v=program]', bs => bs.map(b => b.dataset.v2));
    a.ok(shown.includes('cali3') && shown.includes('hotel') && !shown.includes('ppl6'));
    await page.click('[data-act=ob-set][data-v=program][data-v2=cali3]');
    a.equal(await page.evaluate(() => obD.program), 'cali3');
  },

  async 'tapping a block opens its set log straight away, no LOG tap'(page, a){
    await page.evaluate(() => { S.swap[VD()] = 'five5_A'; S.meta.start = dkey(-60); view = 'today'; openBlock = 'train'; openBlock2 = null; render(); });
    await page.click('[data-act=drill][data-v=five5_A_0]');
    a.ok(await page.$('[data-act=w-log][data-v=barbell-back-squat]'), 'the squat set log is open');
    a.ok(!(await page.$('[data-act=w-blkadd][data-v=barbell-back-squat]')), 'no LOG button in the way');
    a.equal(await page.evaluate(() => extraTrain(VD())), 0, 'opening it logs nothing');
  },

  async 'Be the Bat: off the scale (6 of 5), two sessions a day, fight rounds rest 1 min, distances are not rep targets'(page, a){
    const r = await page.evaluate(() => { S.swap[VD()] = 'bat_M';
      return { i: PROGRAMS.bat.i, days: progDays('bat'), g: PROGRAMS.bat.g, bag: ALLDAYS.bat_M.blocks.find(b => /Heavy Bag Rounds/.test(b.l)).steps[0],
        sled: blockTarget('sled-push', VD()), squat: blockTarget('barbell-back-squat', VD()), pm: ALLDAYS.bat_M.blocks.some(b => /^PM: Striking class/.test(b.l)) }; });
    a.deepEqual(r, { i: 6, days: 6, g: 'combat', bag: '1 min between rounds, like a fight.', sled: null, squat: { lo: 5, hi: 5, sec: false }, pm: true });
    await page.evaluate(() => { progF = 'combat'; view = 'plan'; render(); });
    a.equal(await page.$$eval('[data-act=setprog][data-v=bat] .idots i.over', x => x.length), 1, 'a sixth, off-scale dot');
    a.match(await page.evaluate(() => document.getElementById('app').textContent), /Beyond extreme · 6 days a week/);
  },

  async 'a one-exercise block shows its set log with no second title or checkbox, and the block ticks when its sets are done'(page, a){
    await page.evaluate(() => { S.swap[VD()] = 'five5_A'; S.meta.start = dkey(-60); view = 'today'; openBlock = 'train'; openBlock2 = null; cwOpen = null; render(); });
    await page.click('[data-act=drill][data-v=five5_A_0]');
    a.equal(await page.$$eval('.subblocks .xhead', x => x.length), 0, 'no repeated header inside the block');
    a.ok(await page.$('.subblocks .xbody'), 'the set log is open');
    for (let i = 1; i <= 5; i++){                                               // 5 x 5: ticked on the fifth working set, not the first
      await page.fill('[data-dr="barbell-back-squat|w"]', '135'); await page.fill('[data-dr="barbell-back-squat|r"]', '5');
      await page.click('[data-act=w-log][data-v=barbell-back-squat]');
      a.equal(await page.evaluate(() => !!S.days[VD()].blocks.five5_A_0), i === 5, `after set ${i}`);
    }
    await page.evaluate(() => { S.swap[VD()] = 'd3'; openBlock2 = 'd3g'; render(); });         // a circuit block keeps a header per exercise
    await page.click('[data-act=drill][data-v=d3g]'); await page.click('[data-act=drill][data-v=d3g]');
    a.ok((await page.$$eval('.subblocks .xhead', x => x.length)) >= 3, 'multi-exercise blocks keep their headers');
  },

  async 'opening a block below an open one keeps the tapped row where it was on screen'(page, a){
    await page.evaluate(() => { S.swap[VD()] = 'golden6_S'; S.meta.start = dkey(-60); S.ui.seen = Object.fromEntries(Object.keys(TOUR).map(k => [k, 1]));
      view = 'today'; openBlock = 'train'; openBlock2 = null; render(); });
    await page.click('[data-act=drill][data-v=golden6_S_0]');                  // a tall set log opens above the next block
    const sel = '[data-act=drill][data-v=golden6_S_2]';
    await page.evaluate(sel => document.querySelector(sel).scrollIntoView({ block: 'center' }), sel);
    const before = await page.$eval(sel, el => Math.round(el.getBoundingClientRect().top));
    await page.click(sel);                                                     // closes the one above, opens this one
    const after = await page.$eval(sel, el => Math.round(el.getBoundingClientRect().top));
    a.ok(Math.abs(after - before) <= 2, `the row stayed put: ${before} -> ${after}`);
  },
}};
