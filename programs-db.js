/* FORGE program library — pre-built weekly programs beyond the three combat ones in index.html.
   index.html expands each entry into a normal 7-day week (WEEKS / PROGRAMS), so Today, the timeline, calories,
   swaps and the log treat them exactly like the built-in programs.

   Entry:  k id (never change it: saved data points at it) · n name · g focus (PROG_FOCUS in index.html) · i intensity 1-5 · wk the week, Mon..Sun,
           one letter per day naming a key of `days`, '-' for a rest day · d what it is · why the evidence behind it ·
           prog how to progress (shown on every loggable exercise) · rest (optional) replaces the
           rest time worked out from the reps.
   Day:    t title · type (strength | engine | recover; sets the calorie MET and colour) · dur minutes · aim · met (optional
           MET override for unusually dense sessions) · x exercises.
   Exercise string:  'Library name|sets x reps|cue|rest (optional, replaces the worked-out rest)'.  The name must exist in exercises-db.js so the block gets a
           real set log (weight x reps, history, rest timer, PRs). A leading ~ makes a plain checkbox block instead (finishers,
           rounds, intervals that are not one exercise).
   Block ids are `${k}_${day}_${index}`, so append exercises rather than reordering them, or past ticks move to a different block. */
const PROGLIB = [

/* ============================================================ BEGINNER + BUSY == */
{k:'found3', n:'Full Body Foundations', g:'start', i:1, wk:'A-B-A--',
 d:'Three short full-body sessions on machines and dumbbells. The safest place to start: learn the movements, build the habit, no barbell skill needed.',
 why:'ACSM guidelines for novices: 2-3 full-body days a week, 1-3 sets of 8-12 reps at a moderate load. Beginners gain strength fast on very little volume.',
 prog:'Double progression: when every set reaches the top of the rep range with good form, add the smallest weight step next session.',
 days:{
  A:{t:'Full Body A', type:'strength', dur:45, aim:'One push, one pull, one squat, one hinge, one core. Leave 2-3 reps in the tank on every set.', x:[
   'Leg Press|3 x 10-12|Feet shoulder-width, lower until the knees reach about 90 degrees. Never lock the knees hard.',
   'Seated Machine Chest Press|3 x 10-12|Handles at mid-chest, shoulder blades back against the pad.',
   'Lat Pulldown|3 x 10-12|Pull the bar to the top of the chest, elbows down and back.',
   'Dumbbell Romanian Deadlift|2 x 10|Soft knees, push the hips back, dumbbells slide down the thighs. Flat back.',
   'Plank|3 x 30s|Squeeze glutes and brace. Hips in line with the shoulders.']},
  B:{t:'Full Body B', type:'strength', dur:45, aim:'Same pattern, different tools. Write down the weights so next time has a target.', x:[
   'Goblet Squat|3 x 10|Dumbbell held at the chest, sit between the heels, chest tall.',
   'Dumbbell Shoulder Press|3 x 10|Seated with back support. Press up, not forward.',
   'Seated Cable Row|3 x 10-12|Sit tall, pull the handle to the belly button, squeeze the shoulder blades.',
   'Glute Bridge|3 x 12|Drive through the heels, squeeze 1 s at the top.',
   'Bird Dog|2 x 8/side|Opposite arm and leg, move slowly, keep the hips level.']}}},

{k:'five5', n:'Beginner 5x5 Linear', g:'start', i:2, wk:'A-B-A--',
 d:'The classic barbell starter: squat every session, alternate bench/row and press/deadlift, add weight every time. Workouts A and B alternate, so week 2 starts with B.',
 why:'Linear progression works because novices can recover and adapt session to session. Heavy loads (around 80% 1RM) drive the largest strength gains (Schoenfeld 2017 load meta-analysis).',
 prog:'All 25 reps done -> add 5 lb (2.5 kg) next session; deadlift adds 10 lb. Miss reps three sessions in a row -> drop 10% and climb again.',
 days:{
  A:{t:'5x5 — Workout A', type:'strength', dur:55, aim:'Squat, bench, row. Rest 3 minutes between heavy sets; it is not lazy, it is how the reps get done.', x:[
   'Barbell Back Squat|5 x 5|Brace, sit between the heels, hip crease below the knee.',
   'Barbell Bench Press|5 x 5|Shoulder blades pinned, bar to the lower chest, feet planted.',
   'Barbell Row|5 x 5|Hinge to about 45 degrees, pull to the lower ribs, no heaving.']},
  B:{t:'5x5 — Workout B', type:'strength', dur:55, aim:'Squat, press, deadlift. One heavy set of five on the deadlift is plenty at this stage.', x:[
   'Barbell Back Squat|5 x 5|Same weight as last session plus one step, if all reps were made.',
   'Barbell Overhead Press|5 x 5|Glutes tight, ribs down, push the head through at the top.',
   'Barbell Deadlift|1 x 5|Bar over mid-foot, flat back, push the floor away. Reset each rep.']}}},

{k:'mini2', n:'Minimalist 2-Day', g:'start', i:1, wk:'-A--B--',
 d:'Two 40-minute full-body sessions a week for people who are busy, travelling, or coming back after time off. Big compound lifts only.',
 why:'Training each muscle twice a week is enough to keep making progress when sets are hard (Schoenfeld 2016 frequency meta-analysis); most strength gains come from the first few hard sets.',
 prog:'Add one rep per set each week until the top of the range, then add weight and drop back to the bottom.',
 days:{
  A:{t:'Minimal A', type:'strength', dur:40, aim:'Three big lifts, hard sets, out the door.', x:[
   'Barbell Back Squat|3 x 6-8|Any squat you can do well counts: back, front, goblet or leg press.',
   'Barbell Bench Press|3 x 6-8|Or dumbbells. Last set close to failure.',
   'Lat Pulldown|3 x 8-10|Or pull-ups if you can do 6 or more.',
   'Hanging Knee Raise|2 x 10|Slow on the way down.']},
  B:{t:'Minimal B', type:'strength', dur:40, aim:'Hinge, press, row. Two days done is a successful week.', x:[
   'Barbell Romanian Deadlift|3 x 8|Hips back, flat back, stop when the hamstrings are stretched.',
   'Dumbbell Shoulder Press|3 x 8-10|Seated or standing.',
   'Single-Arm Dumbbell Row|3 x 10/side|Brace on a bench, pull the elbow to the hip.',
   'Dumbbell Walking Lunge|2 x 10/leg|Upright torso, back knee kisses the floor.']}}},

{k:'gentle', n:'Joint-Friendly Strength', g:'start', i:1, wk:'A-B-A-W',
 d:'Low-impact strength on machines plus walking. Built for older lifters, people coming back from injury, or anyone whose joints complain about barbells and jumping.',
 why:'WHO 2020 guidelines: 150-300 minutes of moderate activity plus 2+ days of muscle strengthening a week, with balance work for older adults. Machines let you train hard with less skill and joint stress.',
 prog:'Add weight only when every rep is pain-free and the last rep is still slow and controlled.',
 days:{
  A:{t:'Machine Strength A', type:'strength', dur:45, aim:'Slow, controlled reps: 2 seconds up, 3 seconds down. Pain stays under 3/10.', x:[
   'Leg Press|3 x 12|Range you can control without pain. Feet higher on the plate if knees complain.',
   'Seated Machine Chest Press|3 x 12|Stop short of where the shoulder pinches.',
   'Seated Cable Row|3 x 12|Tall spine, squeeze the shoulder blades.',
   'Leg Extension|2 x 15|Light, full squeeze at the top.',
   'Side Plank|2 x 20s/side|From the knees if needed.']},
  B:{t:'Machine Strength B', type:'strength', dur:45, aim:'Hips, back and balance. Hold onto a rail for balance work at first.', x:[
   'Lat Pulldown|3 x 12|Chest up, pull to the collarbone.',
   'Seated Leg Curl|3 x 12|Slow lowering.',
   'Dumbbell Step-Up|3 x 10/leg|Low box, push through the whole front foot.',
   'Seated Machine Shoulder Press|2 x 12|Only if overhead is comfortable; otherwise skip it.',
   '~Balance — 5 min|single-leg stand|Stand on one leg 30 s each side, near a wall. Progress to eyes closed or on a cushion.']},
  W:{t:'Long Walk', type:'engine', dur:45, met:4, aim:'Brisk walking: you can talk in sentences but not sing.', x:[
   'Walk|40 min|Brisk, conversational pace. Same route each week so you can see it get easier.',
   '~Mobility — 5 min|easy stretches|Calf stretch, hip flexor stretch and gentle twists, 30 s each.']}}},

{k:'walklift', n:'Walk + Lift Fat Loss', g:'start', i:2, wk:'AW-BW-W',
 d:'Two full-body strength days to keep muscle while dieting, plus three brisk walks. Easy to recover from, easy to stick to, and that is what makes fat loss work.',
 why:'Resistance training preserves lean mass in a calorie deficit; walking adds energy expenditure with very little fatigue. HIIT and steady cardio produce similar fat loss (Wewege 2017 meta-analysis), so pick what you will actually do.',
 prog:'Keep the weights on the bar while dieting. Holding strength in a deficit is a win; adding reps is a bonus.',
 days:{
  A:{t:'Strength A', type:'strength', dur:45, aim:'Heavy-ish compound work to tell your body to keep its muscle.', x:[
   'Goblet Squat|3 x 8-10|Go heavier than feels polite.',
   'Dumbbell Bench Press|3 x 8-10|Control the lowering.',
   'Lat Pulldown|3 x 10|Full stretch at the top.',
   'Dumbbell Romanian Deadlift|3 x 10|Hamstrings, not lower back.',
   "Farmer's Walk|3 x 30m|Heavy dumbbells, tall posture."]},
  B:{t:'Strength B', type:'strength', dur:45, aim:'Same idea, different lifts.', x:[
   'Leg Press|3 x 10|Full range you own.',
   'Dumbbell Shoulder Press|3 x 10|Seated, back supported.',
   'Seated Cable Row|3 x 10|Pause at the belly.',
   'Dumbbell Reverse Lunge|2 x 10/leg|Step back, drop straight down.',
   'Plank|3 x 40s|Brace like taking a punch.']},
  W:{t:'Brisk Walk', type:'engine', dur:45, met:4, aim:'Steps are the most underrated fat-loss tool there is.', x:[
   'Walk|40-45 min|Brisk pace, incline if on a treadmill. Podcasts are allowed.']}}},

/* ============================================================== BUILD MUSCLE == */
{k:'ul4', n:'Upper / Lower 4-Day', g:'muscle', i:3, wk:'UL-UL--',
 d:'The most versatile intermediate split: two upper and two lower days. Each muscle twice a week with a heavier and a lighter day.',
 why:'Twice-weekly frequency beats once-weekly for hypertrophy (Schoenfeld 2016); 10+ hard sets per muscle per week sits in the productive range (Schoenfeld 2017 dose-response).',
 prog:'Double progression: hit the top of the range on all sets, then add weight. Every 5th week, halve the sets (deload).',
 days:{
  U:{t:'Upper', type:'strength', dur:60, aim:'Horizontal and vertical push and pull, then arms. Rest 2 min on compounds, 60-90 s on the rest.', x:[
   'Barbell Bench Press|4 x 6-8|Heaviest lift of the day.',
   'Barbell Row|4 x 6-8|Match the bench in sets.',
   'Dumbbell Shoulder Press|3 x 8-10|Seated.',
   'Lat Pulldown|3 x 10-12|Full stretch.',
   'EZ-Bar Curl|3 x 10-12|Elbows pinned.',
   'Rope Pushdown|3 x 10-12|Spread the rope at the bottom.']},
  L:{t:'Lower', type:'strength', dur:60, aim:'Squat pattern, hinge pattern, single-leg, calves and core.', x:[
   'Barbell Back Squat|4 x 6-8|Two reps in reserve.',
   'Barbell Romanian Deadlift|3 x 8-10|Bar stays on the legs.',
   'Leg Press|3 x 10-12|Feet mid-plate.',
   'Lying Leg Curl|3 x 10-12|Slow lowering.',
   'Barbell Standing Calf Raise|4 x 10-15|Full stretch, pause at the top.',
   'Hanging Leg Raise|3 x 10|No swinging.']}}},

{k:'ppl3', n:'Push Pull Legs 3-Day', g:'muscle', i:3, wk:'P-L-U--',
 d:'Push, pull and legs once each per week. Simple, effective, and leaves four days free. Good for intermediates with a busy schedule.',
 why:'Each session gives a muscle plenty of volume; at 3 days the frequency is once a week, so sets are kept high (10+ per muscle) to compensate (Schoenfeld 2017).',
 prog:'Double progression on every exercise. Log RPE on the last set: below 8 means go heavier next time.',
 days:{
  P:{t:'Push', type:'strength', dur:65, aim:'Chest, shoulders, triceps.', x:[
   'Barbell Bench Press|4 x 6-8|Main lift.',
   'Incline Dumbbell Bench Press|3 x 8-10|30-degree bench.',
   'Dumbbell Shoulder Press|3 x 8-10|Seated.',
   'Dumbbell Lateral Raise|4 x 12-15|Lead with the elbows.',
   'Cable Crossover|3 x 12|Squeeze the hands together.',
   'Rope Pushdown|3 x 10-12|Elbows by the ribs.']},
  U:{t:'Pull', type:'strength', dur:65, aim:'Back, rear delts, biceps.', x:[
   'Barbell Deadlift|3 x 5|Heavy, crisp reps, full reset each rep.',
   'Pull-Up|4 x 6-10|Add weight past 10 clean reps.',
   'Seated Cable Row|3 x 10|Pause at the belly.',
   'Cable Face Pull|3 x 15|Pull to the forehead, thumbs back.',
   'Barbell Curl|3 x 8-10|No swinging.',
   'Dumbbell Hammer Curl|3 x 10-12|Neutral grip.']},
  L:{t:'Legs', type:'strength', dur:65, aim:'Quads, hamstrings, glutes, calves.', x:[
   'Barbell Back Squat|4 x 6-8|Main lift.',
   'Barbell Romanian Deadlift|3 x 8-10|Stretch the hamstrings.',
   'Leg Press|3 x 10-12|Deep but controlled.',
   'Lying Leg Curl|3 x 10-12|Pause at the top.',
   'Leg Extension|3 x 12-15|Squeeze 1 s.',
   'Barbell Standing Calf Raise|4 x 12|Full range.']}}},

{k:'fbh3', n:'Full Body Hypertrophy 3x', g:'muscle', i:3, wk:'A-B-C--',
 d:'Three different full-body sessions a week. Every muscle trained three times, with a heavy, a moderate and a pump day.',
 why:'Spreading weekly volume over more sessions keeps each session productive and fatigue lower; hypertrophy happens across a wide rep range when sets are close to failure (Schoenfeld 2017 load meta-analysis).',
 prog:'Heavy day: add weight when all reps are made. Moderate and pump days: add reps first, then weight.',
 days:{
  A:{t:'Full Body — Heavy', type:'strength', dur:60, aim:'Low reps, long rests (3 min). Strength drives future growth.', x:[
   'Barbell Back Squat|4 x 5|Two reps in reserve.',
   'Barbell Bench Press|4 x 5|Pause on the chest.',
   'Barbell Row|4 x 6|Flat back.',
   'Barbell Standing Calf Raise|3 x 10|Pause at the bottom.']},
  B:{t:'Full Body — Moderate', type:'strength', dur:60, aim:'8-12 reps, 2 min rest.', x:[
   'Barbell Romanian Deadlift|3 x 8|Hips back.',
   'Incline Dumbbell Bench Press|3 x 10|Slow lowering.',
   'Lat Pulldown|3 x 10|Full stretch.',
   'Dumbbell Bulgarian Split Squat|3 x 10/leg|Weak leg first.',
   'Dumbbell Lateral Raise|3 x 15|Strict.']},
  C:{t:'Full Body — Pump', type:'strength', dur:55, aim:'12-20 reps, short rests (60 s). Chase the burn, keep the form.', x:[
   'Leg Press|3 x 15|Constant tension, no lockout.',
   'Seated Machine Chest Press|3 x 15|Squeeze at the top.',
   'Seated Cable Row|3 x 15|Pause.',
   'Lying Leg Curl|3 x 15|Slow.',
   'EZ-Bar Curl|2 x 15|Superset with pushdowns.',
   'Rope Pushdown|2 x 15|Superset partner.']}}},

{k:'ppl6', n:'Push Pull Legs 6-Day', g:'muscle', i:4, wk:'PULPUL-',
 d:'The popular high-frequency split: push, pull, legs, twice a week. A lot of training. Best once you have a year or more under the bar and sleep well.',
 why:'Twice-weekly frequency with 15-20 hard sets per muscle per week, the upper end of the dose-response curve (Schoenfeld 2017). The first half of the week is heavier, the second lighter.',
 prog:'Heavy days (Mon-Wed): add weight when all reps are made. Volume days (Thu-Sat): add reps. Deload every 6th week.',
 days:{
  P:{t:'Push', type:'strength', dur:75, aim:'Chest, shoulders, triceps. Big press first, then volume.', x:[
   'Barbell Bench Press|5 x 5|Heavy. Rest 3 min.',
   'Barbell Overhead Press|3 x 8|Strict.',
   'Incline Dumbbell Bench Press|3 x 10|30 degrees.',
   'Dumbbell Lateral Raise|4 x 15|Last set to failure.',
   'Cable Crossover|3 x 12|Squeeze.',
   'Rope Pushdown|3 x 12|Superset with overhead extensions.',
   'Dumbbell Overhead Triceps Extension|3 x 12|Long head stretch.']},
  U:{t:'Pull', type:'strength', dur:75, aim:'Back width and thickness, rear delts, biceps.', x:[
   'Barbell Row|5 x 5|Heavy, controlled.',
   'Pull-Up|4 x 8|Weighted if you can.',
   'Seated Cable Row|3 x 10|Pause.',
   'Lat Pulldown|3 x 12|Full stretch.',
   'Cable Face Pull|4 x 15|Thumbs back.',
   'Barbell Curl|3 x 10|Strict.',
   'Dumbbell Hammer Curl|3 x 12|Neutral.']},
  L:{t:'Legs', type:'strength', dur:75, aim:'Squat heavy, then volume for every part of the leg.', x:[
   'Barbell Back Squat|5 x 5|Heavy.',
   'Barbell Romanian Deadlift|3 x 8|Stretch.',
   'Leg Press|3 x 12|Deep.',
   'Lying Leg Curl|3 x 12|Pause.',
   'Leg Extension|3 x 15|Squeeze.',
   'Barbell Standing Calf Raise|5 x 12|Full stretch.',
   'Hanging Leg Raise|3 x 12|No swing.']}}},

{k:'phul', n:'Power + Hypertrophy Upper/Lower', g:'muscle', i:4, wk:'UL-HQ--',
 d:'Four days: a heavy upper and lower day early in the week for strength, then two higher-rep days for size. Strength and muscle in one plan.',
 why:'Combines heavy loading (best for maximal strength) with moderate-load volume (efficient for hypertrophy); both rep ranges grow muscle when sets are hard (Schoenfeld 2017).',
 prog:'Power days: add weight when all sets of 3-5 are made. Hypertrophy days: double progression in 8-12.',
 days:{
  U:{t:'Upper Power', type:'strength', dur:75, aim:'Heavy pressing and rowing. Rest 3 min on the first two.', x:[
   'Barbell Bench Press|4 x 3-5|Heavy.',
   'Barbell Row|4 x 3-5|Heavy.',
   'Dumbbell Shoulder Press|3 x 6-8|Seated.',
   'Weighted Pull-Up|3 x 6-8|Add load past 8 bodyweight reps.',
   'Barbell Curl|3 x 6-8|Strict.',
   'Barbell Skull Crusher|3 x 6-8|Elbows still.']},
  L:{t:'Lower Power', type:'strength', dur:75, aim:'Heavy squat and deadlift.', x:[
   'Barbell Back Squat|4 x 3-5|Heavy.',
   'Barbell Deadlift|3 x 3-5|Reset every rep.',
   'Leg Press|3 x 10-15|Moderate.',
   'Lying Leg Curl|3 x 6-10|Heavy.',
   'Barbell Standing Calf Raise|4 x 6-10|Heavy, paused.']},
  H:{t:'Upper Hypertrophy', type:'strength', dur:75, aim:'Pump work, 60-90 s rests.', x:[
   'Incline Barbell Bench Press|4 x 8-12|Controlled.',
   'Cable Crossover|3 x 8-12|Squeeze.',
   'Seated Cable Row|4 x 8-12|Pause.',
   'Single-Arm Dumbbell Row|3 x 8-12|Stretch at the bottom.',
   'Dumbbell Lateral Raise|3 x 10-12|Strict.',
   'Dumbbell Incline Curl|3 x 8-12|Stretch.',
   'Rope Pushdown|3 x 8-12|Superset with curls.']},
  Q:{t:'Lower Hypertrophy', type:'strength', dur:75, aim:'Volume for quads, hamstrings, glutes, calves.', x:[
   'Barbell Front Squat|4 x 8-12|Upright torso.',
   'Dumbbell Walking Lunge|3 x 10/leg|Long steps for glutes.',
   'Leg Extension|3 x 10-15|Squeeze.',
   'Seated Leg Curl|3 x 10-15|Slow.',
   'Barbell Seated Calf Raise|4 x 10-15|Burn.']}}},

{k:'bro5', n:'Classic Bro Split', g:'muscle', i:4, wk:'CBSLA--',
 d:'One muscle group a day, five days a week: chest, back, shoulders, legs, arms. Huge volume per session and the gym classic. Weekends free.',
 why:'Once-a-week frequency is less efficient per set than twice a week (Schoenfeld 2016), so this runs very high volume per session to compensate. Weekly volume is what matters most.',
 prog:'Double progression. The last set of each exercise goes to (or one rep short of) failure.',
 days:{
  C:{t:'Chest', type:'strength', dur:70, aim:'Every angle: flat, incline, fly.', x:[
   'Barbell Bench Press|4 x 6-8|Heavy.',
   'Incline Dumbbell Bench Press|4 x 8-10|30 degrees.',
   'Decline Dumbbell Bench Press|3 x 10|Lower chest.',
   'Cable Crossover|3 x 12-15|Squeeze 1 s.',
   'Dip|3 x max|Lean forward for chest.']},
  B:{t:'Back', type:'strength', dur:70, aim:'Width and thickness.', x:[
   'Barbell Deadlift|4 x 5|Heavy.',
   'Pull-Up|4 x 8-10|Full hang.',
   'Barbell Row|4 x 8|Flat back.',
   'Seated Cable Row|3 x 10-12|Pause.',
   'Lat Pulldown|3 x 12|Stretch.',
   'Barbell Shrug|3 x 12|Hold the top.']},
  S:{t:'Shoulders', type:'strength', dur:65, aim:'Delts from all three heads.', x:[
   'Barbell Overhead Press|4 x 6-8|Strict.',
   'Dumbbell Arnold Shoulder Press|3 x 10|Rotate through.',
   'Dumbbell Lateral Raise|5 x 12-15|Drop set on the last.',
   'Dumbbell Rear Delt Raise|4 x 15|Chest supported.',
   'Cable Face Pull|3 x 15|Thumbs back.']},
  L:{t:'Legs', type:'strength', dur:75, aim:'The hardest day of the week. Do not skip it.', x:[
   'Barbell Back Squat|4 x 6-8|Heavy.',
   'Leg Press|4 x 10-12|Deep.',
   'Barbell Romanian Deadlift|3 x 10|Stretch.',
   'Leg Extension|3 x 15|Squeeze.',
   'Lying Leg Curl|3 x 12|Slow.',
   'Barbell Standing Calf Raise|5 x 15|Full stretch.']},
  A:{t:'Arms', type:'strength', dur:55, aim:'Biceps and triceps, supersetted.', x:[
   'Barbell Curl|4 x 8-10|Superset with close-grip bench.',
   'Smith Machine Close-Grip Bench Press|4 x 8-10|Elbows tucked.',
   'Dumbbell Incline Curl|3 x 10-12|Stretch.',
   'EZ-Bar Skull Crusher|3 x 10-12|Elbows still.',
   'Dumbbell Hammer Curl|3 x 12|Neutral.',
   'Rope Pushdown|3 x 15|Spread at the bottom.']}}},

{k:'glute4', n:'Glute + Lower Focus', g:'muscle', i:3, wk:'GU-GU--',
 d:'Two glute-and-leg days plus two lighter upper-body days. For anyone whose main goal is stronger, bigger glutes and legs without neglecting the upper body.',
 why:'Hip thrusts load the glutes hardest at full hip extension, squats and lunges load them in a stretch; training both positions covers the whole muscle (EMG and training studies, e.g. Contreras 2015).',
 prog:'Hip thrust and squat: add weight when all reps are made. Accessories: add reps first.',
 days:{
  G:{t:'Glutes + Legs', type:'strength', dur:60, aim:'Heavy thrusts, a squat or lunge pattern, then hamstrings and abductors.', x:[
   'Barbell Hip Thrust|4 x 8-10|Chin tucked, ribs down, squeeze 2 s at the top.',
   'Barbell Back Squat|3 x 8|Or goblet squat. Sit deep.',
   'Dumbbell Bulgarian Split Squat|3 x 10/leg|Lean slightly forward for more glute.',
   'Barbell Romanian Deadlift|3 x 10|Push the hips back.',
   'Cable Kickback|3 x 12/leg|Squeeze, no back arch.',
   'Side Plank Hip Abduction|3 x 12/side|Top leg up and slightly back.']},
  U:{t:'Upper + Core', type:'strength', dur:45, aim:'Enough upper work to look and feel balanced.', x:[
   'Lat Pulldown|3 x 10|Chest up.',
   'Dumbbell Shoulder Press|3 x 10|Seated.',
   'Seated Cable Row|3 x 12|Pause.',
   'Push-Up|3 x max|From the knees is fine.',
   'Dead Bug Glute|3 x 10/side|Lower back pinned down.']}}},

{k:'golden6', n:'Golden Era 6-Day', g:'muscle', i:5, wk:'CSLCSL-',
 d:'Old-school bodybuilding: chest and back together, shoulders and arms, legs, each twice a week. Long, high-volume sessions with antagonist supersets. Very demanding.',
 why:'Pairing opposing muscles (chest/back) in supersets saves time with no loss in performance; twice-weekly frequency at 20+ sets per muscle is at the top end of what research supports and needs excellent recovery.',
 prog:'Add reps first, then weight. If performance drops two sessions in a row, take a lighter week.',
 days:{
  C:{t:'Chest + Back', type:'strength', dur:90, aim:'Superset each chest exercise with a back exercise. 60-90 s between supersets.', x:[
   'Barbell Bench Press|5 x 6-10|Superset with pull-ups.',
   'Pull-Up|5 x max|Wide grip.',
   'Incline Barbell Bench Press|4 x 8-10|Superset with rows.',
   'Barbell Row|4 x 8-10|Flat back.',
   'Dumbbell Fly|3 x 12|Deep stretch.',
   'Seated Cable Row|3 x 12|Pause.',
   'Dumbbell Pullover|3 x 12|Ribs down.']},
  S:{t:'Shoulders + Arms', type:'strength', dur:85, aim:'Delts, then biceps and triceps supersetted.', x:[
   'Barbell Overhead Press|4 x 8|Strict.',
   'Dumbbell Lateral Raise|4 x 12|Strict.',
   'Dumbbell Rear Delt Raise|4 x 12|Chest supported.',
   'Barbell Curl|4 x 8-10|Superset with skull crushers.',
   'EZ-Bar Skull Crusher|4 x 8-10|Elbows still.',
   'Dumbbell Incline Curl|3 x 10|Stretch.',
   'Rope Pushdown|3 x 12|Squeeze.']},
  L:{t:'Legs', type:'strength', dur:90, aim:'Squat, then everything else.', x:[
   'Barbell Back Squat|5 x 8-10|Deep.',
   'Leg Press|4 x 12|Deep.',
   'Barbell Stiff-Leg Deadlift|4 x 10|Stretch.',
   'Leg Extension|4 x 12|Squeeze.',
   'Lying Leg Curl|4 x 12|Slow.',
   'Barbell Standing Calf Raise|5 x 15|Full range.',
   'Hanging Leg Raise|4 x 15|No swing.']}}},

{k:'marathon', n:'Iron Marathon (2-hour sessions)', g:'muscle', i:5, wk:'CBLSA--',
 d:'The two-hour, leave-nothing-behind sessions fitness models made famous: one body part a day, drop sets, supersets, a cardio finisher, five days straight. For experienced lifters who want to suffer. Not a beginner plan.',
 why:'Volume this high (25-30 sets per body part per session) is beyond what most studies show adds extra muscle, so treat it as a mental and work-capacity challenge. Eat at maintenance or above, sleep 8 hours, and run it 4-6 weeks at a time.',
 prog:'Beat the logbook on at least one exercise every session. Every 5th week, cut the sets in half.',
 days:{
  C:{t:'Chest Marathon', type:'strength', dur:120, met:6, aim:'Five chest movements, the last set of each a drop set, then 20 minutes of cardio.', x:[
   'Barbell Bench Press|5 x 12/10/8/6/15|Pyramid up, then strip the weight for a 15-rep back-off.',
   'Incline Dumbbell Bench Press|4 x 10|Drop set on the last.',
   'Decline Dumbbell Bench Press|4 x 10|Drop set on the last.',
   'Dumbbell Fly|4 x 12|Superset with push-ups.',
   'Push-Up|4 x max|Right after the flies.',
   'Cable Crossover|4 x 15|Squeeze 2 s.',
   'Dip|3 x max|Chest lean.',
   'Hanging Leg Raise|4 x 15|Abs every day.',
   '~Cardio finisher|20 min|Stair climber or incline walk at a hard but steady pace.']},
  B:{t:'Back Marathon', type:'strength', dur:120, met:6, aim:'Width, thickness, traps. Grip goes first: straps are allowed after the deadlifts.', x:[
   'Barbell Deadlift|5 x 10/8/6/4/4|Pyramid to two heavy sets.',
   'Pull-Up|5 x max|Wide grip.',
   'Barbell Row|4 x 10|Drop set on the last.',
   'Lat Pulldown|4 x 12|Superset with straight-arm pulldowns.',
   'Seated Cable Row|4 x 12|Pause.',
   'Barbell Shrug|4 x 15|Hold the top.',
   'Back Extension|3 x 15|Squeeze the glutes.',
   'Cable Crunch|4 x 15|Round the spine.',
   '~Cardio finisher|20 min|Rower or bike, steady and hard.']},
  L:{t:'Leg Marathon', type:'strength', dur:120, met:6.5, aim:'The session people quit. Pace yourself and finish it.', x:[
   'Barbell Back Squat|6 x 15/12/10/8/6/20|Pyramid up, finish with a light 20-rep set.',
   'Leg Press|5 x 15|Drop set on the last.',
   'Dumbbell Walking Lunge|4 x 20 steps|Heavy dumbbells.',
   'Leg Extension|4 x 15|Superset with leg curls.',
   'Lying Leg Curl|4 x 15|Right after extensions.',
   'Barbell Romanian Deadlift|4 x 10|Stretch.',
   'Barbell Standing Calf Raise|6 x 20|Full range.',
   '~Cardio finisher|15 min|Walk it off on an incline. Legs will shake.']},
  S:{t:'Shoulder Marathon', type:'strength', dur:110, met:6, aim:'Heavy press then endless raises.', x:[
   'Barbell Overhead Press|5 x 10/8/6/6/12|Strict.',
   'Dumbbell Arnold Shoulder Press|4 x 10|Rotate through.',
   'Dumbbell Lateral Raise|5 x 15|Drop set on the last two.',
   'Cable Lateral Raise|4 x 12/side|Constant tension.',
   'Dumbbell Rear Delt Raise|4 x 15|Chest supported.',
   'Cable Face Pull|4 x 15|Thumbs back.',
   'Barbell Upright Row|3 x 12|Wide grip, to chest height.',
   'Plank|4 x 60s|Brace.',
   '~Cardio finisher|20 min|Intervals on the bike: 30 s hard, 60 s easy.']},
  A:{t:'Arm Marathon', type:'strength', dur:110, met:6, aim:'Giant sets: biceps and triceps back to back, minimal rest.', x:[
   'Barbell Curl|5 x 10|Superset with close-grip bench.',
   'Smith Machine Close-Grip Bench Press|5 x 10|Elbows tucked.',
   'Dumbbell Incline Curl|4 x 12|Superset with skull crushers.',
   'EZ-Bar Skull Crusher|4 x 12|Elbows still.',
   'Barbell Preacher Curl|4 x 12|Drop set on the last.',
   'Rope Pushdown|4 x 15|Drop set on the last.',
   'Dumbbell Hammer Curl|3 x 15|Neutral.',
   'Dip|3 x max|Upright for triceps.',
   '~Cardio finisher|20 min|Jump rope intervals or stair climber.']}}},

{k:'gvt', rest:'Rest 60-90 s between sets, the same weight all ten.', n:'German Volume Training (10x10)', g:'muscle', i:5, wk:'CL-AS--',
 d:'Ten sets of ten on one main lift per body part, same weight, 60-90 s rest. Brutal, simple, and a famous shock phase. Run 4-6 weeks, then switch to something lighter.',
 why:'Honest note: Amirthalingam 2017 found 10 sets was no better than 5 sets for growth, and recovery is harder. It is a valid high-volume block and a test of grit, not a magic number.',
 prog:'Start at about 60% of your 1RM. When all 100 reps are done, add 5 lb (2.5 kg) next time.',
 days:{
  C:{t:'Chest + Back 10x10', type:'strength', dur:75, aim:'Superset the two main lifts: bench then row, 90 s rest, ten rounds.', x:[
   'Barbell Bench Press|10 x 10|Same weight every set. Tempo 4 s down.',
   'Barbell Row|10 x 10|Superset partner.',
   'Incline Dumbbell Bench Press|3 x 10-12|Accessory.',
   'Single-Arm Dumbbell Row|3 x 10-12|Accessory.']},
  L:{t:'Legs + Abs 10x10', type:'strength', dur:75, aim:'Squat 10x10 and leg curls 10x10, then calves.', x:[
   'Barbell Back Squat|10 x 10|Same weight every set. Rest 90 s.',
   'Lying Leg Curl|10 x 10|Superset partner.',
   'Barbell Standing Calf Raise|3 x 15-20|Full range.',
   'Hanging Leg Raise|3 x 15|No swing.']},
  A:{t:'Arms + Shoulders 10x10', type:'strength', dur:70, aim:'Dips and curls 10x10, then delts.', x:[
   'Dip|10 x 10|Add weight once bodyweight is easy.',
   'Barbell Curl|10 x 10|Superset partner.',
   'Dumbbell Lateral Raise|3 x 12|Strict.',
   'Dumbbell Rear Delt Raise|3 x 12|Chest supported.']},
  S:{t:'Shoulders + Legs 10x10', type:'strength', dur:75, aim:'Second leg exposure, lighter: deadlift variation and press.', x:[
   'Barbell Romanian Deadlift|10 x 10|Light, strict.',
   'Barbell Overhead Press|10 x 10|Superset partner.',
   'Leg Extension|3 x 15|Squeeze.',
   'Cable Face Pull|3 x 15|Thumbs back.']}}},

{k:'hit3', rest:'Move straight to the next exercise; rest only as long as it takes to set up.', n:'High-Intensity Training (one all-out set)', g:'muscle', i:4, wk:'A-B-A--',
 d:'One or two sets per exercise taken to true failure, slow reps, then go home. Very short sessions, very intense effort. For people with little time who can push hard.',
 why:'Honest note: multiple sets produce more growth than single sets on average (Krieger 2010), but one hard set still captures a large share of the gains. Effort is everything here.',
 prog:'Each set goes to the point where another rep is impossible. When you beat the top of the range, add 5-10%.',
 days:{
  A:{t:'HIT — A', type:'strength', dur:40, aim:'Slow reps (3 s up, 3 s down), one set each to failure, minimal rest between exercises.', x:[
   'Leg Press|1 x 8-12|To failure.',
   'Lying Leg Curl|1 x 8-12|To failure.',
   'Dumbbell Pullover|1 x 8-12|Stretch.',
   'Lat Pulldown|1 x 8-12|Underhand.',
   'Seated Machine Chest Press|1 x 8-12|To failure.',
   'Dumbbell Lateral Raise|1 x 10-15|To failure.']},
  B:{t:'HIT — B', type:'strength', dur:40, aim:'Same rules, different movements.', x:[
   'Barbell Back Squat|1 x 8-12|Use safeties. To failure only with pins set.',
   'Barbell Stiff-Leg Deadlift|1 x 8-12|Controlled.',
   'Seated Cable Row|1 x 8-12|To failure.',
   'Dip|1 x max|Slow.',
   'Barbell Curl|1 x 8-12|To failure.',
   'Barbell Standing Calf Raise|1 x 12-20|Pause at the stretch.']}}},

/* ========================================================= STRENGTH + POWER == */
{k:'tex3', n:'Volume / Recovery / Intensity', g:'strength', i:4, wk:'V-R-I--',
 d:'A classic intermediate strength week: high volume Monday, a light recovery day Wednesday, a heavy single top set Friday. Aim for a new 5-rep record most Fridays.',
 why:'Intermediates need more stress than one session can give, spread across a week. Heavy, low-rep sets build maximal strength best (Schoenfeld 2017); the light day keeps the skill without adding fatigue.',
 prog:'Friday: beat last week\'s top set of 5 by 5 lb. Monday volume uses about 90% of that top set.',
 days:{
  V:{t:'Volume Day', type:'strength', dur:75, aim:'5 x 5 at about 90% of Friday\'s top weight. Hard but no grinders.', x:[
   'Barbell Back Squat|5 x 5|90% of Friday\'s 5RM.',
   'Barbell Bench Press|5 x 5|Alternate with press week to week if you like.',
   'Barbell Deadlift|1 x 5|One work set.',
   'Chin-Up|3 x max|Bodyweight.']},
  R:{t:'Recovery Day', type:'strength', dur:50, aim:'Light. Move the bar fast and leave fresher than you came.', x:[
   'Barbell Back Squat|2 x 5|80% of Monday\'s weight.',
   'Barbell Overhead Press|3 x 5|Moderate.',
   'Back Extension|3 x 10|Glutes.',
   'Ab Wheel Rollout|3 x 10|Ribs down.']},
  I:{t:'Intensity Day', type:'strength', dur:70, aim:'Work up to one heavy set of 5. That set is the whole point.', x:[
   'Barbell Back Squat|1 x 5|New 5-rep record.',
   'Barbell Bench Press|1 x 5|New 5-rep record.',
   'Barbell Power Clean|5 x 3|Fast and crisp.',
   'Weighted Pull-Up|3 x 5|Heavy.']}}},

{k:'pl4', n:'Powerlifting Base', g:'strength', i:4, wk:'SB-DO--',
 d:'Four days built around the squat, bench and deadlift with percentage-style work and targeted accessories. Prepares you for a meet or just a big total.',
 why:'Specificity: practising the competition lifts with heavy loads builds the strength and the skill. Bench twice a week because upper body responds well to frequency.',
 prog:'Add 5 lb a week to the main lifts while all reps are made at RPE 8 or below. Every 4th week, lighten to 70%.',
 days:{
  S:{t:'Squat Day', type:'strength', dur:90, aim:'Heavy squat, then back-off work and accessories.', x:[
   'Barbell Back Squat|5 x 3|About 85%. RPE 8.',
   'Barbell Back Squat|3 x 6|Back-off at about 70%.',
   'Barbell Paused Back Squat|3 x 3|Light. Pause 2 s in the hole.',
   'Lying Leg Curl|3 x 10|Hamstring balance.',
   'Ab Wheel Rollout|3 x 10|Brace.']},
  B:{t:'Bench Day (heavy)', type:'strength', dur:80, aim:'Competition-style pause bench heavy, then build the back and triceps.', x:[
   'Barbell Bench Press|5 x 3|Paused, about 85%.',
   'Smith Machine Close-Grip Bench Press|3 x 6|Triceps.',
   'Barbell Row|4 x 8|Upper back for a stable bench.',
   'Cable Face Pull|3 x 15|Shoulder health.',
   'Rope Pushdown|3 x 12|Lockout.']},
  D:{t:'Deadlift Day', type:'strength', dur:90, aim:'Heavy pulls, then posterior chain.', x:[
   'Barbell Deadlift|5 x 3|About 85%. Reset every rep.',
   'Barbell Deadlift to Knee|3 x 3|Pause below the knee. Light.',
   'Barbell Good Morning|3 x 8|Light, strict.',
   'Back Extension|3 x 12|Glutes.',
   'Hanging Leg Raise|3 x 10|No swing.']},
  O:{t:'Bench Day (volume)', type:'strength', dur:75, aim:'More bench practice at lighter weight, plus overhead work.', x:[
   'Barbell Bench Press|4 x 8|About 70%.',
   'Barbell Overhead Press|3 x 6|Strict.',
   'Pull-Up|4 x 8|Weighted if possible.',
   'Dumbbell Lateral Raise|3 x 15|Strict.',
   'EZ-Bar Skull Crusher|3 x 10|Elbows still.']}}},

{k:'conj4', n:'Max Effort Conjugate', g:'strength', i:5, wk:'MD-UE--',
 d:'The legendary powerlifting-gym system: one max-effort day and one speed day each for lower and upper body. Work up to a 1-3 rep max on a rotating lift every week. Very hard, very effective.',
 why:'Rotating the max-effort exercise each week lets you train near-maximally year round without stalling on one lift; the dynamic (speed) days train rate of force development at 50-60%.',
 prog:'Max effort: rotate the main variation every 1-3 weeks and try to beat your previous best on it. Speed days: add band or chain tension rather than weight.',
 days:{
  M:{t:'Max Effort Lower', type:'strength', dur:90, aim:'Work up to a 1-3 rep max on a squat or deadlift variation (rotate weekly: box squat, good morning, deficit pull...).', x:[
   'Barbell Box Squat|work up to 1-3RM|Rotate this lift every 1-3 weeks.',
   'Barbell Good Morning|3 x 6-8|Heavy but strict.',
   'Reverse Hyperextension|4 x 12|Decompress the spine.',
   'Glute Ham Raise|4 x 8|Or Nordic negatives.',
   'Cable Crunch|4 x 15|Heavy abs.']},
  D:{t:'Dynamic Upper', type:'strength', dur:75, aim:'Speed bench: 9 sets of 3 at about 50%, as fast as possible. 45 s rest.', x:[
   'Barbell Bench Press|9 x 3|50%, explosive. Change grip every 3 sets.',
   'Barbell Floor Press|3 x 6|Triceps, lockout.',
   'Barbell Row|5 x 8|Heavy.',
   'Rope Pushdown|4 x 15|Pump.',
   'Cable Face Pull|4 x 15|Shoulder health.']},
  U:{t:'Max Effort Upper', type:'strength', dur:90, aim:'Work up to a 1-3 rep max on a bench variation (rotate: floor press, close grip, board, incline).', x:[
   'Barbell Floor Press|work up to 1-3RM|Rotate this lift every 1-3 weeks.',
   'Dumbbell Bench Press|3 x 10|Heavy.',
   'Weighted Pull-Up|4 x 6|Heavy.',
   'EZ-Bar Skull Crusher|4 x 10|Triceps carry the bench.',
   'Dumbbell Rear Delt Raise|4 x 15|Upper back.']},
  E:{t:'Dynamic Lower', type:'strength', dur:80, aim:'Speed box squats 10-12 sets of 2 at about 55%, then speed pulls.', x:[
   'Barbell Box Squat|10 x 2|55%, explosive, 45 s rest.',
   'Barbell Deadlift|8 x 1|60-70%, fast off the floor.',
   'Barbell Hip Thrust|3 x 10|Glutes.',
   'Kettlebell Swing|4 x 15|Hip snap.',
   'Hanging Leg Raise|4 x 12|No swing.']}}},

{k:'oly4', n:'Olympic Lifting Intro', g:'strength', i:4, wk:'AB-AC--',
 d:'Learn the power clean, snatch and jerk with the strength work that supports them. Explosive, technical and fun. A coach or video review of your lifts helps a lot.',
 why:'Weightlifting derivatives improve jump and sprint performance in athletes, often more than traditional strength training alone (Hackett 2016 review). Technique comes before load.',
 prog:'Add weight only when every rep looks identical on video. Strength lifts: add 5 lb when all reps are made.',
 days:{
  A:{t:'Clean + Squat', type:'strength', dur:75, aim:'Clean technique first, while fresh, then front squats.', x:[
   'Barbell Hang Power Clean|5 x 3|From above the knee. Jump and shrug, fast elbows.',
   'Barbell Power Clean|5 x 2|From the floor.',
   'Barbell Front Squat|5 x 3|Upright, elbows high.',
   'Barbell Clean Pull|3 x 3|Heavier than your clean.']},
  B:{t:'Snatch + Press', type:'strength', dur:70, aim:'Wide-grip pull to overhead in one motion.', x:[
   'Barbell Hang Power Snatch|6 x 2|Light. Bar close, punch overhead.',
   'Barbell Overhead Squat|4 x 3|Light, mobility and position.',
   'Barbell Push Press|4 x 3|Dip and drive.',
   'Pull-Up|3 x 8|Strict.']},
  C:{t:'Jerk + Pull', type:'strength', dur:75, aim:'Overhead power and heavy pulls.', x:[
   'Barbell Push Jerk|5 x 2|Dip, drive, punch under.',
   'Barbell Back Squat|4 x 5|Strength base.',
   'Barbell Snatch Pull|4 x 3|Fast extension.',
   'Back Extension|3 x 12|Back strength.']}}},

/* =================================================== FAT LOSS + CONDITIONING == */
{k:'circuit3', rest:'No rest between stations; 2 min after each full round.', n:'Strength Circuits', g:'lean', i:3, wk:'A-B-C--',
 d:'Full-body circuits: move from one exercise to the next with little rest, three rounds. Builds strength and burns a lot of calories in 45 minutes.',
 why:'Circuit resistance training raises heart rate and energy cost far above traditional rest-heavy lifting while still building strength; good for time-limited fat loss.',
 prog:'Go through the circuit 3 times. Next session, add a round, a rep per station, or a little weight.',
 days:{
  A:{t:'Circuit A', type:'strength', dur:45, met:6, aim:'40 s work, 20 s transition, 3 rounds, 2 min rest between rounds.', x:[
   'Goblet Squat|3 x 12|Station 1.',
   'Push-Up|3 x 12|Station 2.',
   'Single-Arm Dumbbell Row|3 x 10/side|Station 3.',
   'Dumbbell Reverse Lunge|3 x 10/leg|Station 4.',
   'Mountain Climber|3 x 30s|Station 5.',
   'Plank|3 x 30s|Station 6.']},
  B:{t:'Circuit B', type:'strength', dur:45, met:6, aim:'Same structure.', x:[
   'Kettlebell Swing|3 x 15|Station 1.',
   'Dumbbell Shoulder Press|3 x 10|Station 2.',
   'Lat Pulldown|3 x 12|Station 3.',
   'Dumbbell Step-Up|3 x 10/leg|Station 4.',
   'Burpee|3 x 10|Station 5.',
   'Dead Bug|3 x 10/side|Station 6.']},
  C:{t:'Circuit C', type:'strength', dur:45, met:6, aim:'Same structure, more legs.', x:[
   'Dumbbell Thruster|3 x 12|Station 1.',
   'Inverted Row|3 x 10|Station 2.',
   'Dumbbell Romanian Deadlift|3 x 12|Station 3.',
   'Jump Squat|3 x 12|Station 4.',
   'Medicine Ball Slam|3 x 12|Station 5.',
   'Side Plank|3 x 20s/side|Station 6.']}}},

{k:'hiit5', n:'HIIT Shred', g:'lean', i:4, wk:'HSHSH--',
 d:'Five short, very hard days: three interval sessions and two strength sessions. Maximum results per minute, but intense. Not for the first month of training.',
 why:'HIIT produces fat loss similar to longer steady cardio in less time (Wewege 2017 meta-analysis); keeping two strength days protects muscle in a deficit.',
 prog:'Intervals: add one round per week up to 10, then make the work harder. Strength: hold or beat your weights.',
 days:{
  H:{t:'HIIT Intervals', type:'engine', dur:35, aim:'Warm up well. Work intervals are all-out; rest intervals are truly easy.', x:[
   'Sprint Intervals Run|8 x 30s|30 s sprint, 90 s walk. Bike or rower works too.',
   'Burpee|4 x 10|After the sprints. Steady pace.',
   'Mountain Climber|4 x 30s|Fast.',
   '~Cooldown|5 min|Easy walk until breathing is normal.']},
  S:{t:'Strength (dieting)', type:'strength', dur:50, aim:'Heavy, low volume. Keep the muscle while the fat goes.', x:[
   'Barbell Back Squat|3 x 6|Heavy.',
   'Barbell Bench Press|3 x 6|Heavy.',
   'Barbell Row|3 x 8|Strict.',
   'Barbell Romanian Deadlift|2 x 8|Stretch.',
   'Hanging Leg Raise|3 x 10|No swing.']}}},

{k:'metcon4', n:'Functional Fitness / Metcon', g:'lean', i:4, wk:'AB-CD--',
 d:'Strength piece plus a short, hard workout of the day: barbells, kettlebells, gymnastics and cardio mixed. Varied, competitive, and conditioning-heavy.',
 why:'Mixed-modal high-intensity training improves both aerobic capacity and strength in trained and untrained people. Scale the movements so form never breaks.',
 prog:'Strength piece: add weight weekly. Metcon: log your time or rounds and try to beat it next time it comes round.',
 days:{
  A:{t:'Squat + Metcon', type:'engine', dur:60, aim:'Strength first, then a 12-minute AMRAP (as many rounds as possible).', x:[
   'Barbell Back Squat|5 x 5|Strength piece.',
   '~AMRAP 12 min|rounds|10 kettlebell swings, 10 push-ups, 10 air squats, 200 m run. Log the rounds.']},
  B:{t:'Press + Metcon', type:'engine', dur:55, aim:'Strength, then a "for time" chipper.', x:[
   'Barbell Push Press|5 x 3|Strength piece.',
   '~For time|chipper|50 wall balls, 40 box jumps, 30 kettlebell swings, 20 burpees, 10 pull-ups. Log the time.']},
  C:{t:'Deadlift + Metcon', type:'engine', dur:60, aim:'Strength, then an EMOM (every minute on the minute).', x:[
   'Barbell Deadlift|5 x 3|Strength piece.',
   '~EMOM 16 min|alternate|Odd minutes: 12 calories row. Even minutes: 10 dumbbell thrusters.']},
  D:{t:'Clean + Metcon', type:'engine', dur:60, aim:'Skill, then intervals.', x:[
   'Barbell Hang Power Clean|5 x 3|Strength piece.',
   '~5 rounds|for time|400 m run, 15 burpees, 10 pull-ups. Rest 1 min between rounds. Log the total.']}}},

{k:'kb3', n:'Kettlebell Conditioning', g:'lean', i:3, wk:'A-B-C--',
 d:'Three 40-minute sessions with one or two kettlebells: swings, get-ups, cleans, presses and squats. Strength and conditioning in one tool. Works at home or in the gym.',
 why:'Kettlebell swing training improved both maximal and explosive strength in a six-week trial (Lake & Lauder 2012) and keeps heart rate high throughout.',
 prog:'Add reps until the top of the range, then move up a bell size (usually 4 kg).',
 days:{
  A:{t:'Swing + Get-Up', type:'strength', dur:40, met:6, aim:'The two foundational kettlebell lifts.', x:[
   'Kettlebell Swing|10 x 10|Hip snap, bell floats to chest height. Rest as needed.',
   'Kettlebell Turkish Get-Up|5 x 1/side|Slow, eyes on the bell.',
   'Kettlebell Goblet Squat|3 x 10|Deep.']},
  B:{t:'Clean + Press', type:'strength', dur:40, met:6, aim:'Ladders: 1-2-3 reps, rest, repeat.', x:[
   'Kettlebell Clean and Press|5 x 5/side|Soft catch at the rack.',
   'Single-Arm Kettlebell Row|4 x 10/side|Brace on a bench.',
   'Kettlebell Rack Reverse Lunge|3 x 10/leg|Rack position.',
   'Plank|3 x 45s|Brace.']},
  C:{t:'Kettlebell Complex', type:'engine', dur:35, met:7, aim:'Five rounds without setting the bell down.', x:[
   '~Complex x 5 rounds|5 each|5 swings, 5 cleans, 5 presses, 5 goblet squats, 5 rows per side. Rest 90 s.',
   'Kettlebell Snatch|5 x 5/side|Fast hips.',
   "Farmer's Walk|4 x 40m|Heavy bells."]}}},

{k:'twoaday', n:'Two-a-Days', g:'lean', i:5, wk:'ABABAB-',
 d:'Six days, two sessions a day: fasted-style cardio in the morning, weights in the evening. Two hours of training daily. The cutting regimen of competitive physique athletes. Run it in short blocks only.',
 why:'Splitting cardio and lifting by 6+ hours reduces the interference effect on strength and muscle (Wilson 2012 concurrent training meta-analysis). Total volume is extreme: watch sleep, mood and performance for signs of overreaching.',
 prog:'Keep weights the same while cutting; add cardio minutes only if weight loss stalls for two weeks.',
 days:{
  A:{t:'AM Cardio + PM Push/Legs', type:'strength', dur:120, met:5.5, aim:'Morning: 40 min steady cardio. Evening: chest, shoulders, triceps, quads.', x:[
   '~AM: Cardio — 40 min|steady|Incline walk, bike or stair climber at a pace you can just hold a conversation.',
   'Barbell Bench Press|4 x 8|PM session.',
   'Incline Dumbbell Bench Press|3 x 10|Slow lowering.',
   'Dumbbell Lateral Raise|4 x 15|Strict.',
   'Barbell Back Squat|4 x 8|Heavy for the day.',
   'Leg Extension|3 x 15|Squeeze.',
   'Rope Pushdown|3 x 15|Squeeze.',
   '~PM: Abs + 10 min intervals|finisher|Hanging leg raise 3 x 15, then 10 min bike intervals: 30 s hard, 30 s easy.']},
  B:{t:'AM Cardio + PM Pull/Hams', type:'strength', dur:120, met:5.5, aim:'Morning: 40 min steady cardio. Evening: back, biceps, hamstrings.', x:[
   '~AM: Cardio — 40 min|steady|Same as yesterday. Different machine if joints need it.',
   'Pull-Up|4 x max|Full hang.',
   'Barbell Row|4 x 8|Strict.',
   'Seated Cable Row|3 x 12|Pause.',
   'Barbell Romanian Deadlift|4 x 10|Stretch.',
   'Lying Leg Curl|3 x 12|Slow.',
   'Barbell Curl|3 x 12|Strict.',
   '~PM: Abs + 10 min intervals|finisher|Cable crunch 3 x 15, then 10 min rower: 30 s hard, 30 s easy.']}}},

/* ========================================================= ATHLETIC + HYBRID == */
{k:'ath4', n:'Athletic Performance', g:'athlete', i:3, wk:'AB-CD--',
 d:'Train like a field-sport athlete: jumps, sprints, throws and strength. Two lower, two upper days, every session starts explosive. Faster, springier and stronger.',
 why:'Plyometric training reliably improves vertical jump (Markovic 2007 meta-analysis); combining it with heavy strength work gives larger gains in power than either alone.',
 prog:'Power work: quality over quantity, stop when speed drops. Strength: add 5 lb when all reps are made.',
 days:{
  A:{t:'Lower — Power', type:'strength', dur:65, aim:'Jumps first, then heavy legs.', x:[
   'Box Jump|5 x 3|Max intent, step down.',
   'Broad Jump|4 x 3|Stick the landing.',
   'Barbell Back Squat|4 x 4|Heavy, fast up.',
   'Dumbbell Bulgarian Split Squat|3 x 6/leg|Heavy.',
   'Nordic Hamstring Curl|3 x 5|Slow lowering. Best hamstring injury insurance there is.']},
  B:{t:'Upper — Power', type:'strength', dur:60, aim:'Throws, then press and pull.', x:[
   'Medicine Ball Chest Pass|5 x 5|Throw against a wall, max speed.',
   'Barbell Push Press|4 x 4|Leg drive.',
   'Weighted Pull-Up|4 x 5|Heavy.',
   'Dumbbell Bench Press|3 x 8|Moderate.',
   'Single-Arm Dumbbell Row|3 x 10/side|Strict.']},
  C:{t:'Speed + Lower', type:'engine', dur:65, aim:'Sprints when fresh, then posterior chain.', x:[
   'Sprint|6 x 30m|Full recovery walk-back. Fast, relaxed.',
   'Barbell Hang Power Clean|4 x 3|Explosive.',
   'Barbell Romanian Deadlift|3 x 8|Stretch.',
   'Dumbbell Lateral Lunge|3 x 8/side|Change of direction strength.',
   'Pallof Press|3 x 10/side|Anti-rotation.']},
  D:{t:'Upper + Conditioning', type:'strength', dur:60, aim:'Volume upper and a short conditioning piece.', x:[
   'Medicine Ball Rotational Throw|4 x 5/side|Rotate from the hips.',
   'Incline Dumbbell Bench Press|3 x 10|Controlled.',
   'Seated Cable Row|3 x 10|Pause.',
   'Dumbbell Shoulder Press|3 x 10|Seated.',
   '~Shuttle runs|6 x 25m there and back|Rest 45 s. Change direction hard.']}}},

{k:'hybrid5', n:'Run + Lift Hybrid', g:'athlete', i:3, wk:'LE-LIL-',
 d:'Three strength days and two runs (easy and intervals) for people who want to be strong and have an engine. Good base for a 10K or a hybrid race.',
 why:'Concurrent training can blunt strength gains slightly when running volume is high; keeping runs short and separate from leg days limits it (Wilson 2012). Most running should be easy.',
 prog:'Lifts: double progression. Runs: add 5 minutes to the easy run or one interval per week.',
 days:{
  L:{t:'Strength', type:'strength', dur:60, aim:'Full body, compound lifts.', x:[
   'Barbell Back Squat|4 x 5|Heavy.',
   'Barbell Bench Press|4 x 5|Heavy.',
   'Pull-Up|4 x 6-8|Full hang.',
   'Barbell Romanian Deadlift|3 x 8|Stretch.',
   'Plank|3 x 45s|Brace.']},
  E:{t:'Easy Run', type:'engine', dur:40, aim:'Easy means easy. Most of your running should feel like this.', x:[
   'Easy Run|30 min|Conversational pace. You should be able to talk the whole way.',
   '~Strides|4 x 20 s|Relaxed fast running to finish, full walk-back rest.']},
  I:{t:'Interval Run', type:'engine', dur:45, aim:'The one hard run of the week.', x:[
   '~Warm-up jog|10 min|Easy, then 3 strides.',
   'Interval Run|6 x 400m|Hard but even pace on every rep, 90 s walk between.',
   '~Cooldown jog|5-10 min|Easy.']}}},

{k:'hybrid6', n:'Hybrid Athlete', g:'athlete', i:4, wk:'LEUTLG-',
 d:'Six days alternating lifting and running: upper, lower, easy run, tempo run, long run. Strong and fit at the same time. Demanding: built for people who already lift and run.',
 why:'Polarised endurance training (about 80% easy, 20% hard) is the best-supported approach for runners; strength work 2-3 times a week improves running economy (Blagrove 2018 review).',
 prog:'Run volume up no more than 10% a week. Lifts: hold heavy weights, add reps when fresh.',
 days:{
  L:{t:'Lower Strength', type:'strength', dur:60, aim:'Heavy legs, low volume, so running legs recover.', x:[
   'Barbell Back Squat|4 x 4|Heavy.',
   'Barbell Deadlift|3 x 3|Heavy.',
   'Dumbbell Step-Up|3 x 8/leg|Running-specific.',
   'Barbell Standing Calf Raise|3 x 12|Achilles health.',
   'Copenhagen Plank|3 x 20s/side|Groin strength.']},
  U:{t:'Upper Strength', type:'strength', dur:60, aim:'Press, pull and core.', x:[
   'Barbell Bench Press|4 x 6|Heavy.',
   'Weighted Pull-Up|4 x 6|Heavy.',
   'Barbell Overhead Press|3 x 8|Strict.',
   'Barbell Row|3 x 8|Strict.',
   'Hanging Leg Raise|3 x 12|No swing.']},
  E:{t:'Easy Run', type:'engine', dur:50, aim:'Fully conversational. Easy days make the hard days possible.', x:[
   'Easy Run|35-45 min|Conversational pace.']},
  T:{t:'Tempo Run', type:'engine', dur:50, aim:'Comfortably hard: you could say a few words, not sentences.', x:[
   '~Warm-up jog|10 min|Easy.',
   'Tempo Run|25 min|Steady, comfortably hard.',
   '~Cooldown jog|10 min|Easy.']},
  G:{t:'Long Run', type:'engine', dur:90, aim:'The longest run of the week, at easy pace.', x:[
   'Long Run|60-90 min|Easy pace. Take water and carbs past 75 minutes.']}}},

{k:'tactical', n:'Tactical Readiness', g:'athlete', i:4, wk:'SISTS-K',
 d:'Fitness for military, police and fire tests: runs, rucks, push-ups, pull-ups, carries and heavy lifts. Built to pass a physical test and handle real work.',
 why:'Tactical fitness tests reward a mix of strength, muscular endurance and aerobic capacity. Loaded marching ability depends on both leg strength and aerobic fitness.',
 prog:'Strength: add 5 lb a week. Push-ups/pull-ups: add one rep per set per week. Ruck: add 1 km or 2 kg every two weeks.',
 days:{
  S:{t:'Strength + Calisthenics', type:'strength', dur:60, aim:'Heavy barbell work, then high-rep bodyweight.', x:[
   'Barbell Deadlift|4 x 5|Heavy.',
   'Barbell Back Squat|3 x 5|Heavy.',
   'Pull-Up|5 x max|Strict, dead hang.',
   'Push-Up|5 x max|Chest to fist.',
   "Farmer's Walk|4 x 50m|Heavy."]},
  I:{t:'Intervals', type:'engine', dur:45, aim:'Speed for the timed run.', x:[
   'Interval Run|6 x 400m|Hard, 90 s rest.',
   'Burpee|3 x 15|Finisher.']},
  T:{t:'Test-Distance Run', type:'engine', dur:40, aim:'Practise the test: same distance, beat your time.', x:[
   '~Warm-up jog|10 min|Easy, then 3 strides.',
   'Run|2.4 km / 1.5 mile|Timed, as fast as you can hold. Log the time.',
   'Push-Up|2 x max|Test-style: strict, chest to fist.']},
  K:{t:'Ruck', type:'engine', dur:75, met:6.5, aim:'Loaded march, steady pace.', x:[
   'Ruck March|6-10 km|15-20 kg pack, brisk walk, no running. Good boots, check feet after.']}}},

/* ========================================================== HOME / NO GYM == */
{k:'homedb3', n:'Home Dumbbell Full Body', g:'home', i:2, wk:'A-B-A--',
 d:'A pair of dumbbells and a bench or sturdy chair is all you need. Three full-body sessions that build real muscle at home.',
 why:'Lighter loads build as much muscle as heavy ones when sets are taken close to failure (Schoenfeld 2017), which is exactly how home training works: more reps per set.',
 prog:'Add reps until the top of the range; then slow the tempo, add a pause, or get heavier dumbbells.',
 days:{
  A:{t:'Home A', type:'strength', dur:40, aim:'Take every set within 1-2 reps of failure.', x:[
   'Goblet Squat|3 x 12-15|Slow lowering.',
   'Dumbbell Floor Press|3 x 10-15|Or bench press if you have a bench.',
   'Single-Arm Dumbbell Row|3 x 10-12/side|Brace on a chair.',
   'Dumbbell Romanian Deadlift|3 x 12|Stretch.',
   'Dumbbell Lateral Raise|3 x 15|Strict.',
   'Dead Bug|3 x 10/side|Slow.']},
  B:{t:'Home B', type:'strength', dur:40, aim:'Single-leg work makes light dumbbells feel heavy.', x:[
   'Dumbbell Bulgarian Split Squat|3 x 10/leg|Rear foot on a couch.',
   'Dumbbell Shoulder Press|3 x 10-12|Seated on a chair.',
   'Push-Up|3 x max|Feet elevated when easy.',
   'Dumbbell Hip Thrust|3 x 15|Shoulders on the couch.',
   'Dumbbell Hammer Curl|3 x 12|Neutral grip.',
   'Plank|3 x 45s|Brace.']}}},

{k:'cali3', n:'Calisthenics Basics', g:'home', i:2, wk:'A-B-A--',
 d:'No equipment except something to hang from (a pull-up bar, a playground, a sturdy table for rows). Learn the bodyweight basics and build towards harder versions.',
 why:'Push-ups to failure produced strength and muscle gains similar to bench press at a matched effort (Kikuchi & Nakazato 2017). Progress by making the movement harder, not heavier.',
 prog:'When you hit the top of the range on all sets, move to the harder version: knee push-up -> push-up -> decline -> archer.',
 days:{
  A:{t:'Push + Legs', type:'strength', dur:40, aim:'Every set to 1-2 reps short of failure.', x:[
   'Push-Up|4 x 8-20|From the knees until 8 full reps are possible.',
   'Pike Push-Up|3 x 6-12|Hips high, head between the hands.',
   'Bodyweight Squat|3 x 20|Slow, 3 s down.',
   'Reverse Lunge|3 x 12/leg|Upright.',
   'Bench Dip|3 x 10-15|On a chair.',
   'Hollow Body Hold|3 x 20-30s|Lower back pressed down.']},
  B:{t:'Pull + Core', type:'strength', dur:40, aim:'Pulling is the weak point of most home training. Do not skip it.', x:[
   'Pull-Up|4 x max|Use negatives (jump up, lower 5 s) if you cannot do 3.',
   'Inverted Row|4 x 8-15|Under a sturdy table or bar.',
   'Chin-Up|3 x max|Underhand.',
   'Glute Bridge|3 x 15|Single-leg when easy.',
   'Superman|3 x 12|Squeeze the back.',
   'Side Plank|3 x 30s/side|Straight line.']}}},

{k:'calipro', n:'Calisthenics Advanced', g:'home', i:4, wk:'PLS-PLS',
 d:'Advanced bodyweight strength: muscle-ups, handstand push-ups, pistol squats and weighted dips. For people who already have 10+ pull-ups and 30+ push-ups.',
 why:'Bodyweight training builds strength and muscle as long as the movement is hard enough to keep sets in the 5-15 range; leverage changes do the job of added weight.',
 prog:'Work in the 5-10 rep range. When easy, move to a harder progression or add a weight vest.',
 days:{
  P:{t:'Push', type:'strength', dur:60, aim:'Vertical and horizontal pressing.', x:[
   'Handstand Push-Up|5 x 3-8|Against a wall. Pike push-ups if not there yet.',
   'Weighted Dip|4 x 6-10|Belt or backpack.',
   'Archer Push-Up|3 x 6/side|Shift the weight fully.',
   'Diamond Push-Up|3 x max|Triceps.',
   'Wall Handstand Hold|3 x 30-60s|Body straight.']},
  L:{t:'Pull', type:'strength', dur:60, aim:'Muscle-up skill and heavy pulling.', x:[
   'Muscle-Up|5 x 2-5|Or high pull-ups to the chest.',
   'Weighted Pull-Up|4 x 5-8|Heavy.',
   'Feet-Elevated Inverted Row|3 x 10|Pause at the top.',
   'L-Sit Pull-Up|3 x 5|Legs straight out.',
   'Hanging Leg Raise|4 x 10|Toes to the bar if possible.']},
  S:{t:'Legs + Core', type:'strength', dur:55, aim:'Single-leg strength and a strong midline.', x:[
   'Pistol Squat|4 x 5/leg|Hold a doorframe at first.',
   'Nordic Hamstring Curl|4 x 5|Slow lowering.',
   'Jump Squat|4 x 8|Max height.',
   'Single-Leg Calf Raise|3 x 15/leg|On a step.',
   'L-Sit|4 x 15-30s|On parallettes or chairs.']}}},

{k:'hotel', rest:'No rest between stations; 1 min after each round.', n:'Travel / Hotel Room', g:'home', i:2, wk:'A-B-A-B',
 d:'Twenty-five-minute bodyweight sessions you can do in a hotel room, dorm or living room. No equipment, quiet enough for neighbours below. Keeps you moving while life is busy.',
 why:'Short bouts of vigorous bodyweight exercise improve fitness measurably even at low weekly volume; consistency matters more than session length.',
 prog:'Beat your reps, or finish the circuit faster than last time.',
 days:{
  A:{t:'Room Circuit A', type:'strength', dur:25, met:5.5, aim:'4 rounds, 45 s each station, 15 s to switch.', x:[
   'Push-Up|4 x 45s|Any version.',
   'Bodyweight Squat|4 x 45s|Slow.',
   'Reverse Lunge|4 x 45s|Alternate legs.',
   'Plank|4 x 45s|Brace.',
   'Glute Bridge|4 x 45s|Squeeze.']},
  B:{t:'Room Circuit B', type:'strength', dur:25, met:5.5, aim:'4 rounds, 40 s on, 20 s off.', x:[
   'Pike Push-Up|4 x 40s|Shoulders.',
   'Bulgarian Split Squat|4 x 40s|Rear foot on the bed.',
   'Bench Dip|4 x 40s|On a chair.',
   'Mountain Climber|4 x 40s|Fast.',
   'Superman|4 x 40s|Squeeze the back.']}}},

/* ================================================================ BE THE BAT == */
/* Built from: E. Paul Zehr, Becoming Batman (2008) and his Scientific American interview — a few arts trained deeply, not 127;
   agility, gymnastics, parkour; years of training; accumulated injury and concussion as the real limit. The film preparations:
   Bale's Keysi Fighting Method (close-range, multiple attackers), Affleck's heavy lifting and farmer walks, Pattinson's BJJ, boxing
   and 3-6 mile runs. Two sessions a day: AM physical, PM fighting. */
{k:'bat', n:'Be the Bat', g:'combat', i:6, wk:'MTWHFAS',
 d:'Two sessions a day, six days a week: strength, power, gymnastics, grip, running and rucking in the morning; boxing, Muay Thai, BJJ, judo/wrestling and multiple-attacker sparring at night. Sunday is the cave: swim, mobility, film review. Off the scale on purpose. Only for people with at least a year of both lifting and fighting behind them — start with Forge Fighter if not.',
 why:'Neuroscientist E. Paul Zehr (Becoming Batman) argues a real Batman would master 3-5 martial arts deeply rather than 127, needs agility, gymnastics and parkour on top of strength, and that what ends the career is accumulated injury and concussion, not any single fight. So this plan trains striking, BJJ and judo/wrestling plus close-range multiple-attacker work (the Keysi method used in Batman Begins), heavy strongman lifting and farmer walks (Affleck), runs of 3-6 miles (Pattinson), neck work every week, hard sparring only once a week, and a lighter fourth week.',
 prog:'Lifts follow your TODAY suggestion. Fighting: technique over ego, hard sparring only on Thursday. Every 4th week, drop the evening sessions except one class and halve the morning sets.',
 days:{
  M:{t:'Power + Striking (AM/PM)', type:'strength', dur:180, met:6.3, aim:'AM: explosive lower body and a heavy squat. PM: boxing or Muay Thai class, then the bag. Eat and nap between the two.', x:[
   'Box Jump|5 x 3|AM. First thing, while fresh. Land soft, step down.',
   'Barbell Power Clean|5 x 3|AM. Jump and catch. Power is what turns strength into a strike.',
   'Barbell Back Squat|5 x 5|AM. Heavy, two reps in reserve.',
   'Nordic Hamstring Curl|3 x 5|AM. Slow lowering. The best hamstring insurance there is for kicking and sprinting.',
   'Sled Push|6 x 20m|AM. Hard push, walk back.|Walk back is the rest.',
   'Isometric Neck Hold 4-Way|3 x 20s|AM. Front, back, both sides. A stronger neck takes a punch better.',
   '~PM: Striking class|60 min|Boxing or Muay Thai. One detail per class, written down within the hour.',
   'Heavy Bag Rounds|6 x 3 min|PM. Combinations with defence after every one: never stand still after punching.|1 min between rounds, like a fight.',
   'Shadowboxing Defense Round|2 x 3 min|PM. Slips, rolls, pivots. Hands up the whole round.|1 min between rounds.']},
  T:{t:'Engine + BJJ (AM/PM)', type:'ground', dur:165, met:6.8, aim:'AM: intervals and grip. You cannot climb, choke or hold on with a weak grip. PM: Brazilian Jiu-Jitsu.', x:[
   'Interval Run|8 x 400m|AM. Hard and even, 90 s walk between.|90 s walk between reps.',
   'Rope Climb|5 x 1|AM. Legs first, legless once easy.',
   'Towel Pull-Up|3 x max|AM. Gi-grip strength.',
   'Plate Pinch Carry|3 x 30m|AM. Pinch grip, tall posture.',
   'Hollow Body Hold|3 x 30s|AM. Lower back pressed down.',
   '~PM: BJJ class|60 min|Technique first. Gi one night, no-gi the other if your gym runs both.',
   'BJJ Live Rolling|6 x 5 min|PM. Tap early. Getting hurt is the slow route.|1 min between rounds.',
   "Wrestler's Bridge Hold|3 x 20s|PM. Only if your neck is healthy; on hands and head if not."]},
  W:{t:'Gymnastic Strength + Takedowns (AM/PM)', type:'strength', dur:170, met:6.2, aim:'AM: rings, handstands and weighted calisthenics: the climbing and acrobatic strength. PM: judo and wrestling, falling and throwing.', x:[
   'Handstand Hold|5 x 30s|AM. Against a wall until 60 s is easy, then freestanding.',
   'Ring Muscle-Up|5 x 3|AM. Or high pull-ups plus ring dips until you have one.',
   'Weighted Pull-Up|5 x 5|AM. Heavy.',
   'Weighted Dip|4 x 6|AM. Lean slightly forward, shoulders down.',
   'Barbell Push Press|4 x 5|AM. Leg drive into the bar.',
   'L-Sit|4 x 20s|AM. Parallettes or two chairs.',
   'Break Fall Reps|3 x 10|PM. Back, side and forward rolls. Falling well is the most useful thing you will learn.',
   'Wrestling Takedown Drilling|5 x 3 min|PM. Level change, penetration step, finish.|1 min between rounds.',
   'Judo Randori Rounds|6 x 4 min|PM. Live throwing with a partner. Controlled.|1 min between rounds.',
   'Neck Harness Extension|3 x 15|PM. Light and slow. Plate on the head on a bench works too.']},
  H:{t:'Strongman + Multiple Attackers (AM/PM)', type:'strike', dur:170, met:7, aim:'AM: the heaviest day: deadlift, stones or sandbag, carries. PM: the only hard sparring of the week, including close-range work against more than one opponent.', x:[
   'Barbell Deadlift|5 x 3|AM. Heavy, reset every rep.',
   'Atlas Stone Load|5 x 2|AM. Or sandbag to shoulder if your gym has no stones: picking up an awkward, resisting weight.',
   "Farmer's Walk|5 x 40m|AM. As heavy as you can hold.",
   'Sandbag Bear Hug Carry Fighter|4 x 30m|AM. Like carrying someone out.',
   'Copenhagen Plank|3 x 20s/side|AM. Groin strength for kicks and guard work.',
   '~PM: Close-quarters drill|20 min|Keysi-style: forearms up around the head (the thinking-man guard), elbows and knees, keep moving so attackers line up and only one can reach you. 2-3 partners at 30% speed.',
   'Situational Sparring|5 x 3 min|PM. Start from bad spots: back to the wall, on the ground, two attackers (one live, one with pads).|1 min between rounds.',
   'Technical Sparring|4 x 3 min|PM. 50% power, headgear and 16 oz gloves. This is the hard night: no other hard sparring this week.|1 min between rounds.',
   'Heavy Bag Pressure Rounds|3 x 2 min|PM. Empty the tank.|1 min between rounds.']},
  F:{t:'Agility + No-Gi (AM/PM)', type:'ground', dur:160, met:6.8, aim:'AM: sprinting, jumping, parkour: moving through a city fast. PM: no-gi grappling from bad positions.', x:[
   'Sprint|8 x 40m|AM. Full walk-back rest. Fast and relaxed.|Walk back is the rest.',
   'Broad Jump|5 x 3|AM. Stick every landing.',
   'Parkour|30 min|AM. Vaults over rails and boxes, precision jumps between lines, wall climb-ups, rolls out of drops. Low and safe first.',
   'Pistol Squat|3 x 5/leg|AM. One-leg strength for landings.',
   'Medicine Ball Rotational Throw Fighter|4 x 5/side|AM. Rotate from the hips, max speed.',
   '~PM: No-gi class|60 min|Wrestling-heavy grappling: front headlocks, back takes, leg locks if your gym teaches them.',
   'Grappling Live Rolling|5 x 5 min|PM. Start from mount, back control or side control on the bottom. Survive, then escape.|1 min between rounds.',
   'Isometric Neck Hold 4-Way|2 x 30s|PM.']},
  A:{t:'The Long Haul + Fight Rounds (AM/PM)', type:'engine', dur:160, met:7, aim:'AM: the long aerobic session that lets you recover between rounds and between nights. PM: championship-length fight rounds, then train the mind.', x:[
   'Long Run|60-90 min|AM. Easy, conversational. Every other week swap it for a 10 km ruck with 15-20 kg (log it as Ruck March).',
   '~PM: Fight rounds|5 x 5 min|Each round: 1 min heavy bag, 1 min sprawls, 1 min knees and elbows on the bag, 1 min ground and pound on a bag, 1 min shadow at fight pace. 1 min rest. Five-minute rounds, like a title fight.',
   'Burpee|3 x 15|PM. After the rounds. Steady.',
   '~Detective drill|15 min|Look at a busy photo or street for 60 s, then write down every detail you can. Then one chess puzzle or a chapter of a case study. The mind is the real weapon.']},
  S:{t:'The Cave (recovery)', type:'recover', dur:90, aim:'Recovery is what lets you do it again next week. Nothing hard today.', x:[
   'Swim|30 min|Easy. Long strokes, nasal breathing on the rest laps.',
   '~Mobility — 30 min|2 min per position|Deep squat, couch stretch, pigeon, thoracic rotations, dead hang, neck circles.',
   '~Sauna or contrast|optional|15-20 min sauna, or hot/cold showers x3. Skip it if it costs sleep.',
   '~Film review|20 min|Watch your Thursday sparring. Write down three mistakes and one drill for each.']}}},
];
