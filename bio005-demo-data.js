/* bio005-demo-data.js  (Nov 28 2026)
   Data for finishing the course: learning-guide-new-units.html, demo-overview.html, demo-teachback.html.
   Each unit has: a PhysioEx assignment, a Mastery Check with two Teach-Backs inside it (one lecture, one lab), and a discussion.
   Lecture Teach-Back: one problem drawn from the whole unit. Lab Teach-Back: one PhysioEx-type result with the student's own numbers.
   Both come from the student's name, so the same name always gets the same question.

   DUE DATES: each unit has due: 'YYYY-MM-DD' below. Everything in a unit is due at 10:00 pm that day. Change a date here and every page follows.
   Late work: up to 24 hours late earns half credit. After 24 hours it earns zero.

   CANVAS LINKS: paste each Canvas assignment or discussion address between the quotes below.
   Until an address is filled in, the Submit button opens the Canvas Modules page. */
window.B5DEMO = (function () {
  var CANVAS_HOME = 'https://yccd.instructure.com/courses/42616/modules';
  var CANVAS = {
    vessels:   { mastery: '', discussion: '' },
    blood:     { mastery: '', discussion: '' },
    digestion: { mastery: '', discussion: '' },
    breathing: { mastery: '', discussion: '' },
    kidney:    { mastery: '', discussion: '' },
    acidbase:  { mastery: '', discussion: '' }
  };

  /* ---------- seeded numbers ---------- */
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function R(seed) {
    var r = rng(seed);
    return {
      i: function (a, b) { return a + Math.floor(r() * (b - a + 1)); },
      f: function (a, b, d) { var p = Math.pow(10, d == null ? 1 : d); return Math.round((a + r() * (b - a)) * p) / p; },
      pick: function (arr) { return arr[Math.floor(r() * arr.length)]; }
    };
  }
  function rd(x, d) { var p = Math.pow(10, d || 0); return Math.round(x * p) / p; }
  function fx(x, d) { return Number(x).toFixed(d); }
  function norm(name) { return String(name || '').toLowerCase().replace(/[^a-z]/g, ''); }

  /* ---------- UNITS ----------
     px: the PhysioEx assignment.  mech: lecture mechanisms, each with Teach-Back problems.
     study: the optional study guide.  labq: PhysioEx-type Teach-Back questions, each gen(r) -> { q, d }. */
  var RNG = { hct: 'Usual hematocrit: women 37 to 47 %, men 42 to 52 %.', gas: 'Usual: pH 7.35 to 7.45, PCO2 35 to 45 mmHg, bicarbonate 22 to 26 mEq/L.' };
  var UNITS = [

  /* ================= BLOOD VESSELS ================= */
  { id: 'vessels', disc: { q: 'A blood pressure reading has two numbers, such as 118 over 76. Explain what the heart and the arteries are doing at each number, and what a large gap between the two numbers tells you.', meta: 'Which step in this unit was hardest for you to learn, and what made it make sense?' }, due: '2026-12-01', week: 10, name: 'Blood Vessel Physiology', notes: 'biol005-w10-vessels-bp-notes.html',
    px: 'Exercise 5, Cardiovascular Dynamics: all activities',
    mech: [
      { id: 'A', name: 'Regulation of blood pressure', normal: 'Cardiac output, peripheral resistance and arterial pressure', abnormal: 'Hypotension or hypertension', ab: ['Hypotension', 'Hypertension'],
        prompts: [
          'A person’s heart rate rises from 70 to 105 beats per minute. Stroke volume and total peripheral resistance stay the same, so cardiac output rises to 1.5 times its starting value. Predict what happens to mean arterial pressure, and explain why. Then show which reflex responds and what it does.',
          'A person loses about 1 liter of blood. Follow the change from venous return to stroke volume to cardiac output to mean arterial pressure. Then show two things the body does in the first minute to bring the pressure back.',
          'A drug relaxes arteriolar smooth muscle all over the body. Cardiac output has not changed yet. Predict mean arterial pressure. Then predict what heart rate does next, and why.'
        ] },
      { id: 'B', name: 'Arteriolar resistance and blood flow', normal: 'Vessel radius, resistance and pressure gradients', abnormal: 'Vasoconstriction, vasodilation or impaired perfusion', ab: ['Vasoconstriction', 'Vasodilation', 'Impaired perfusion'],
        prompts: [
          'The radius of an arteriole falls to half, and its resistance rises 16 times. Explain why a small change in radius has such a large effect. Then say what happens to flow through it if the pressure gradient stays the same.',
          'During exercise, the arterioles in a working muscle widen by 20 percent, and their resistance falls to about half. Predict what happens to flow at the same pressure gradient, and explain why. Name what causes the widening inside the muscle.',
          'Arterioles to the skin and gut constrict. Arterioles to the heart and brain do not. Show where flow goes down, where it is protected, and what happens to total peripheral resistance and to arterial pressure.'
        ] },
      { id: 'C', name: 'Baroreceptor reflex', normal: 'Baroreceptor signaling and autonomic regulation', abnormal: 'Orthostatic hypotension or impaired reflex compensation', ab: ['Orthostatic hypotension', 'Impaired reflex compensation'],
        prompts: [
          'A person who has been lying down stands up quickly. Draw the first 30 seconds: what the baroreceptors sense, how their firing changes, and what each branch of the autonomic system does to heart rate, contractility, arterioles and veins.',
          'Someone presses on both carotid sinuses during a neck massage. The baroreceptors are stretched as if pressure had gone up. Predict what happens to heart rate and blood pressure, and explain why the person could faint.',
          'A person has had high blood pressure for years, and the baroreceptors now treat the higher pressure as normal. A medication brings the pressure down to 120/80. Predict how the reflex responds and what the person might feel.'
        ] },
      { id: 'D', name: 'Capillary exchange', normal: 'Hydrostatic and oncotic forces and fluid movement', abnormal: 'Edema', ab: ['Edema'],
        prompts: [
          'Plasma protein concentration falls, for example with liver disease or protein lost in the urine. Show which force at the capillary changes, which way net filtration shifts, and where the extra fluid goes.',
          'Venous pressure rises in the legs, as in right-sided heart failure or standing still for hours. Show how capillary hydrostatic pressure changes along the capillary and what happens to net filtration.',
          'The lymph vessels draining one arm are removed. The forces at the capillary start out normal. Explain why the arm still swells, and what happens to the protein in the interstitial fluid over time.'
        ] }
    ],
    study: { lecture: [
      ['Blood pressure', ['Write the relationship between mean arterial pressure, cardiac output and total peripheral resistance, and say what changes each one.', 'Follow a fall in blood volume all the way to a fall in pressure, one step at a time.', 'Explain hypotension and hypertension as a change in cardiac output, in resistance, or in both.']],
      ['Resistance and flow', ['Explain why a small change in vessel radius causes a large change in flow.', 'Say what viscosity and vessel length do to resistance.', 'Explain how a working muscle gets more blood without the heart pumping harder for the whole body.']],
      ['The baroreceptor reflex', ['Name where the baroreceptors are, what they sense, and where their signal goes.', 'Say what each branch of the autonomic system does to heart rate, contractility, arterioles and veins.', 'Explain why a person can feel faint on standing, and what normally prevents it.']],
      ['Capillary exchange', ['Name the two forces that move fluid out of a capillary and the force that pulls it back.', 'Explain three different causes of edema using those forces.', 'Say what the lymphatic system does with the fluid that is filtered.']]
    ], lab: [
      ['Vessel radius, viscosity and length', ['For each one, predict what happens to flow when it goes up and when it goes down.', 'Say which of the three the body changes from minute to minute, and why that one.']],
      ['Pressure', ['Compare the effect of doubling pressure with the effect of widening the vessel.']],
      ['The pump', ['Say what happens to flow when the vessel leaving the pump is narrowed, and how the pump can make up for it.', 'Use heart rate and stroke volume to explain how the same output can be reached two ways.']]
    ] },
    labq: [
      { id: 'radius', gen: function (r) { var a = r.pick([2.0, 2.5, 3.0]), b = rd(a + r.pick([1.0, 1.5]), 1), up = r.i(0, 1); if (!up) { var t = a; a = b; b = t; }
          return { d: { a: a, b: b }, q: 'PhysioEx Exercise 5. Pressure, vessel length and viscosity stay the same. The vessel radius changes from ' + fx(a, 1) + ' mm to ' + fx(b, 1) + ' mm. Say whether flow goes up or down, and whether the change is small or large. Explain why, using resistance. Then name the vessels the body uses to do this.' }; } },
      { id: 'viscosity', gen: function (r) { var a = 1.0, b = r.pick([2.0, 3.0, 4.0]), up = r.i(0, 1); if (!up) { a = b; b = r.pick([1.0, 1.5]); }
          return { d: { a: a, b: b }, q: 'PhysioEx Exercise 5. Radius, vessel length and pressure stay the same. Viscosity changes from ' + fx(a, 1) + ' to ' + fx(b, 1) + '. Predict what happens to flow and explain why. Then name one condition in a person that changes blood viscosity in that direction.' }; } },
      { id: 'length', gen: function (r) { var a = 10, b = r.pick([20, 30, 40]), up = r.i(0, 1); if (!up) { a = b; b = 10; }
          return { d: { a: a, b: b }, q: 'PhysioEx Exercise 5. Radius, viscosity and pressure stay the same. Vessel length changes from ' + a + ' mm to ' + b + ' mm. Predict what happens to resistance and to flow, and explain why. Then say what changes total vessel length in a real person.' }; } },
      { id: 'pressure', gen: function (r) { var k = r.pick([2, 3]);
          return { d: { k: k }, q: 'PhysioEx Exercise 5. Flow through a vessel has to become ' + (k === 2 ? 'two' : 'three') + ' times larger. Compare two ways to do it: raising the driving pressure, or widening the vessel. Which one needs only a small change? Which one does the body use from minute to minute, and why?' }; } },
      { id: 'pump', gen: function (r) { var b = r.pick([2.5, 2.0]);
          return { d: { b: b }, q: 'PhysioEx Exercise 5. The vessel leaving the pump is narrowed from 3.0 mm to ' + fx(b, 1) + ' mm, and the flow out of the pump falls. Name two changes that would bring the flow back up, and explain how each one works in a real heart.' }; } },
      { id: 'stroke', gen: function (r) { var a = r.pick([60, 70]), b = a + r.pick([30, 40]), up = r.i(0, 1); if (!up) { var t = a; a = b; b = t; }
          return { d: { a: a, b: b }, q: 'PhysioEx Exercise 5. The pump moves the same volume every minute. Its stroke volume changes from ' + a + ' mL to ' + b + ' mL. Predict what happens to the pump rate and explain why. Then use this to explain the resting heart rate of a trained athlete.' }; } }
    ] },

  /* ================= BLOOD (immune detail is covered in microbiology) ================= */
  { id: 'blood', disc: { q: 'A person takes a low dose of aspirin every day to lower the risk of a heart attack. Explain what aspirin does to platelets, why that lowers the risk of a clot in a coronary artery, and what the trade-off is.', meta: 'What did running PhysioEx show you that the notes alone did not?' }, due: '2026-12-03', week: 11, name: 'Blood and Immune Physiology', notes: 'biol005-w11-blood-notes.html',
    px: 'Exercise 11, Blood Analysis: all activities. Exercise 12, Serological Testing: all activities',
    mech: [
      { id: 'A', name: 'Erythropoiesis and oxygen transport', normal: 'Erythropoietin, red blood cell production and oxygen transport', abnormal: 'Anemia or impaired erythropoiesis', ab: ['Anemia', 'Impaired erythropoiesis'],
        prompts: [
          'A person moves from sea level to 3,500 meters (about 11,500 feet). Follow the response from oxygen sensing in the kidney to the change in hematocrit, and give a rough time course.',
          'A person’s kidneys fail and stop making erythropoietin. Predict what happens to the reticulocyte count, the hematocrit and oxygen delivery. Then show how the heart compensates.',
          'A person is short of iron but has plenty of erythropoietin. Predict what the new red blood cells look like, what happens to hemoglobin, and why erythropoietin stays high.'
        ] },
      { id: 'B', name: 'Hemostasis', normal: 'Platelet plug formation and coagulation', abnormal: 'Thrombocytopenia or a coagulation disorder', ab: ['Thrombocytopenia', 'A coagulation disorder'],
        prompts: [
          'A person’s platelet count falls to 20,000 per microliter. The clotting factors are normal. Predict which step of hemostasis fails first, what the bleeding looks like, and whether PT and aPTT change.',
          'A person lacks clotting factor VIII. Predict whether a platelet plug forms, which pathway is slowed, and what kind of bleeding results.',
          'A person takes a drug that blocks the recycling of vitamin K. Name the clotting factors affected, predict which test changes first, and explain why the effect takes days.'
        ] }
    ],
    study: { lecture: [
      ['Red blood cells and oxygen', ['Follow the signal from low oxygen at the kidney to more red blood cells, and give the time course.', 'Explain what anemia does to oxygen delivery and how the heart responds.', 'Say what iron, vitamin B12 and erythropoietin each contribute, and what the red cells look like when each is missing.']],
      ['Hemostasis', ['Put the three steps in order: vessel spasm, platelet plug, coagulation.', 'Tell apart bleeding from too few platelets and bleeding from a missing clotting factor.', 'Say what PT and aPTT each test, and what keeps a clot from spreading.']],
      ['Immune system, the basics only', ['Tell innate defenses from adaptive defenses in one sentence each.', 'Explain what an antibody binds to. You need this for blood typing and for PhysioEx Exercise 12.', 'The detailed immune response is covered in microbiology and is not on your Teach-Back.']]
    ], lab: [
      ['Hematocrit and hemoglobin', ['Say what a high and a low hematocrit each mean, and give one cause of each.', 'Explain what it means when hemoglobin is low for the hematocrit.']],
      ['Sedimentation rate', ['Explain why red cells settle faster during inflammation, and what the test cannot tell you.']],
      ['Blood typing', ['Read an agglutination result and name the blood type.', 'Say which antibodies are in the plasma and which blood that person can receive.']],
      ['Cholesterol', ['Classify a total cholesterol value and connect high cholesterol to vessel radius and flow.']],
      ['Serological testing (Exercise 12)', ['Explain what a positive antibody test shows, and what it cannot show.']]
    ] },
    labq: [
      { id: 'hct', gen: function (r) { var S = [['man', 55, 60], ['woman', 18, 22], ['woman', 30, 34], ['man', 44, 49]], i = r.i(0, 2), j = (i + 1 + r.i(0, 2)) % 4, A = S[i], B = S[j], x = r.i(A[1], A[2]), y = r.i(B[1], B[2]);
          return { d: { i: i, j: j, x: x, y: y }, q: 'PhysioEx Exercise 11. Two hematocrit tubes are spun. Sample 1, from a ' + A[0] + ', reads ' + x + ' %. Sample 2, from a ' + B[0] + ', reads ' + y + ' %. ' + RNG.hct + ' For each sample, say whether it is high, low or in range, and explain what in the body could produce it. Then say what hematocrit alone cannot tell you.' }; } },
      { id: 'esr', gen: function (r) { var a = r.i(3, 9), b = r.i(34, 62);
          return { d: { a: a, b: b }, q: 'PhysioEx Exercise 11. After 60 minutes, the red cells in sample 1 have settled ' + a + ' mm and the red cells in sample 2 have settled ' + b + ' mm. A usual value is under about 20 mm in 1 hour. Explain what makes the cells in sample 2 settle faster. Then say what a high result tells you and what it cannot tell you.' }; } },
      { id: 'hgb', gen: function (r) { var s = r.i(0, 2), h, c; if (s === 0) { h = r.f(8.4, 9.4, 1); c = r.i(32, 35); } if (s === 1) { h = r.f(8.0, 9.0, 1); c = Math.round(h * 3); } if (s === 2) { h = r.f(18.6, 19.8, 1); c = Math.round(h * 3); }
          return { d: { s: s, h: h, c: c }, q: 'PhysioEx Exercise 11. A sample has hemoglobin ' + fx(h, 1) + ' g/dL and hematocrit ' + c + ' %. Usual hemoglobin is about 12 to 18 g/dL, and hematocrit is usually about three times the hemoglobin. Say whether each value is high, low or in range. Say whether the three-to-one relationship holds. Then explain what that tells you about the red cells.' }; } },
      { id: 'type', gen: function (r) { var T = [[1, 0], [0, 1], [1, 1], [0, 0]], N = ['A', 'B', 'AB', 'O'], i = r.i(0, 3), rh = r.i(0, 1), j = r.i(0, 3), drh = r.i(0, 1); if (i === j && rh === drh) j = (j + 1) % 4;
          var cl = [], no = []; (T[i][0] ? cl : no).push('anti-A'); (T[i][1] ? cl : no).push('anti-B'); (rh ? cl : no).push('anti-Rh');
          return { d: { i: i, rh: rh, j: j, drh: drh }, q: 'PhysioEx Exercise 11. In blood typing, a sample ' + (cl.length ? 'clumps with ' + cl.join(' and ') : 'does not clump with any serum') + (cl.length && no.length ? ' and does not clump with ' + no.join(' or ') : '') + '. Name the blood type. Say which ABO antibodies are in this person’s plasma. Then say what would happen if this person received type ' + N[j] + (drh ? ' positive' : ' negative') + ' red cells, and why.' }; } },
      { id: 'chol', gen: function (r) { var s = r.i(0, 2), x = [r.i(150, 185), r.i(205, 235), r.i(252, 300)][s];
          return { d: { s: s, x: x }, q: 'PhysioEx Exercise 11. A patient’s total cholesterol is ' + x + ' mg/dL. Under 200 is desirable, 200 to 239 is borderline, and 240 or more is high. Classify this result. Then explain how high cholesterol narrows arteries, and what a narrower artery does to resistance and to blood flow.' }; } },
      { id: 'sero', gen: function (r) { var pos = r.i(0, 1);
          return { d: { pos: pos }, q: 'PhysioEx Exercise 12. In an indirect ELISA, a well is coated with antigen from a pathogen, and a patient’s serum is added. The patient’s well ' + (pos ? 'changes color' : 'stays clear') + '. Explain what did or did not bind in that well. Then say what this result tells you about the patient, and one thing it cannot tell you.' }; } }
    ] },

  /* ================= DIGESTION ================= */
  { id: 'digestion', disc: { q: 'A meal high in fat keeps you full longer than a meal that is mostly carbohydrate. Explain why, using what the duodenum senses, the hormones it releases, and what they do to the stomach.', meta: 'What did you get wrong about digestion at first, and what did you do that fixed it?' }, due: '2026-12-07', week: 12, name: 'Digestive Physiology', notes: 'biol005-w12-digestion-notes.html',
    px: 'Exercise 8, Chemical and Physical Processes of Digestion: the pepsin and lipase activities. Exercise 4, Endocrine System Physiology: the metabolism and thyroid hormone activity',
    mech: [
      { id: 'A', name: 'Gastric secretion and regulation', normal: 'Acid secretion and its regulation', abnormal: 'Reduced or excessive acid secretion', ab: ['Reduced acid secretion', 'Excessive acid secretion'],
        prompts: [
          'A person takes a proton pump inhibitor every day. Predict what happens to the pH of the stomach, and then to gastrin levels. Explain the feedback.',
          'A tumor releases gastrin with no control. Predict what happens to the parietal cells, to acid output, and to the lining of the duodenum.',
          'The vagus nerve to the stomach is cut. Predict which phase of acid secretion is lost, what happens to acid output with a meal, and what can still stimulate the parietal cell.'
        ] },
      { id: 'B', name: 'Pancreatic secretion and digestion', normal: 'Digestive enzymes and bicarbonate secretion', abnormal: 'Pancreatic insufficiency', ab: ['Pancreatic insufficiency'],
        prompts: [
          'Acidic chyme with fat and protein enters the duodenum. Follow the signals that bring bicarbonate and enzymes, and name the hormone for each.',
          'A pancreas makes only 10 percent of its normal enzymes. Predict which nutrient is affected first and most, and what the stool looks like.',
          'A pancreatic duct cannot secrete bicarbonate. The enzymes are made normally. Predict the pH in the duodenum, and what that does to enzyme activity and to fat digestion.'
        ] },
      { id: 'C', name: 'Intestinal absorption', normal: 'Nutrient absorption and transport', abnormal: 'Malabsorption', ab: ['Malabsorption'],
        prompts: [
          'A person has no lactase at the brush border. Follow a glass of milk from the small intestine to the colon, and explain the gas, the cramps and the loose stool.',
          'The last part of the ileum is removed. Predict what happens to the recycling of bile salts and to vitamin B12, and connect one of these to a blood finding.',
          'The villi of the small intestine flatten, as in celiac disease. Predict what happens to surface area, to the brush border enzymes, and to the absorption of iron and fat.'
        ] }
    ],
    study: { lecture: [
      ['Stomach acid', ['Name the three signals that turn the parietal cell on, and the one that turns acid secretion down.', 'Explain the three phases of acid secretion and what starts each one.', 'Explain how the stomach is protected from its own acid.']],
      ['The pancreas', ['Match secretin and CCK to what triggers each one and what each one releases.', 'Explain why fat is the first nutrient lost when the pancreas fails.', 'Explain why bicarbonate matters as much as the enzymes.']],
      ['Absorption', ['Follow a carbohydrate, a protein and a fat from the lumen into the blood or lymph.', 'Explain why unabsorbed sugar causes gas and loose stool.', 'Say what is absorbed in the terminal ileum and what happens when it is removed.']]
    ], lab: [
      ['Pepsin', ['Predict which tubes show digestion, and explain the role of pH, of boiling, and of each control tube.']],
      ['Lipase and bile', ['Explain why the pH falls when fat is digested.', 'Say what bile salts do, and why they are not enzymes.']],
      ['Metabolism and thyroid hormone', ['Rank the normal, thyroidectomized and hypophysectomized animals by metabolic rate before any injection.', 'Predict what thyroxine, TSH and propylthiouracil each do to each animal, and explain why.']]
    ] },
    labq: [
      { id: 'pepsin', gen: function (r) { var ph = r.pick([7, 9]);
          return { d: { ph: ph }, q: 'PhysioEx Exercise 8. Four tubes hold the same protein at 37 °C (98.6 °F). Tube 1: pepsin at pH 2. Tube 2: pepsin at pH ' + ph + '. Tube 3: boiled pepsin at pH 2. Tube 4: no pepsin, at pH 2. Say which tube shows the most digestion. Explain what stopped digestion in each of the others. Then say where in the body tube 1 happens and which cells set that pH.' }; } },
      { id: 'lipase', gen: function (r) { var k = r.i(0, 1);
          return { d: { k: k }, q: 'PhysioEx Exercise 8. Tubes hold the same fat at 37 °C (98.6 °F). Tube 1: lipase and bile salts at pH 7. Tube 2: lipase and no bile salts at pH 7. Tube 3: bile salts and no lipase at pH 7. After an hour the pH has fallen most in tube 1. Explain why the pH falls. ' + (k ? 'Explain why tube 2 changed less than tube 1.' : 'Explain why tube 3 did not change.') + ' Then say what bile salts do and why they are not enzymes.' }; } },
      { id: 'thyroid', gen: function (r) { var a = r.i(0, 2), h = r.i(0, 2), A = ['normal', 'thyroidectomized (its thyroid gland is removed)', 'hypophysectomized (its pituitary gland is removed)'], H = ['thyroxine', 'TSH (thyroid-stimulating hormone)', 'propylthiouracil, a drug that blocks the thyroid from making its hormone'];
          return { d: { a: a, h: h }, q: 'PhysioEx Exercise 4. A rat that is ' + A[a] + ' is given ' + H[h] + '. Predict whether its metabolic rate goes up, goes down or stays about the same compared with before the injection. Explain your answer using the pituitary gland and the thyroid gland.' }; } },
      { id: 'bmr', gen: function (r) { var k = r.i(0, 1);
          return { d: { k: k }, q: 'PhysioEx Exercise 4. Before any injection, the metabolic rate is measured in three rats: a normal rat, a rat with its thyroid gland removed, and a rat with its pituitary gland removed. Say which rat has the highest metabolic rate. Explain why the ' + (k ? 'rat with no pituitary gland' : 'rat with no thyroid gland') + ' has a low rate. Then say what low thyroid hormone does to a person.' }; } }
    ] },

  /* ================= BREATHING ================= */
  { id: 'breathing', disc: { q: 'A person in a house with a faulty heater has a headache and feels weak, but a pulse oximeter on the finger reads normal. Explain what carbon monoxide does to oxygen transport, and why the reading is misleading.', meta: 'How did you study this unit differently from the one before it, and did it work?' }, due: '2026-12-09', week: 13, name: 'Respiratory Physiology', notes: 'biol005-w13-breathing-notes.html',
    px: 'Exercise 7, Respiratory System Mechanics: all activities. Exercise 10, Acid-Base Balance: the hyperventilation and rebreathing activities',
    mech: [
      { id: 'A', name: 'Ventilation mechanics', normal: 'Pressure gradients, compliance and ventilation', abnormal: 'Obstructive or restrictive impairment', ab: ['Obstructive impairment', 'Restrictive impairment'],
        prompts: [
          'The airways narrow during an asthma attack. Predict what happens to airway resistance, which phase of breathing becomes harder, and what happens to FEV1.',
          'Lung tissue becomes stiff, as in pulmonary fibrosis. Predict the pressure change needed for a normal breath, the breathing pattern the person adopts, and what happens to lung volumes.',
          'Air enters the pleural space on one side. Show what happens to intrapleural pressure, to that lung and to the chest wall, and explain why.'
        ] },
      { id: 'B', name: 'Pulmonary gas exchange', normal: 'Diffusion and partial-pressure gradients', abnormal: 'Impaired diffusion or ventilation-perfusion mismatch', ab: ['Impaired diffusion', 'Ventilation-perfusion mismatch'],
        prompts: [
          'Fluid thickens the wall between the alveoli and the capillaries. Predict which gas is affected first, oxygen or carbon dioxide, and explain why exercise makes it worse.',
          'A clot blocks blood flow to one region of lung that is still ventilated. Describe the ventilation-perfusion ratio in that region, what happens to the gas in those alveoli, and how the rest of the lung is affected.',
          'A person climbs to an altitude where barometric pressure is half of sea level, so inspired PO2 falls from about 150 mmHg to about 70 mmHg. Predict the effect on diffusion and the body’s first response.'
        ] },
      { id: 'C', name: 'Regulation of breathing', normal: 'Central and peripheral chemoreceptor responses', abnormal: 'Hypoventilation or hyperventilation', ab: ['Hypoventilation', 'Hyperventilation'],
        prompts: [
          'A person holds their breath for 60 seconds. Follow what happens to arterial PCO2, to the pH of the cerebrospinal fluid, and to the signal from the central chemoreceptors.',
          'A person breathes fast and deep on purpose for one minute, then feels tingling and lightheaded. Explain what happened to PCO2 and pH, and why the urge to breathe drops afterward.',
          'A person’s blood becomes acidic from a metabolic cause, such as diabetic ketoacidosis. Predict what the peripheral chemoreceptors do to ventilation, what happens to PCO2, and whether pH returns all the way to normal.'
        ] }
    ],
    study: { lecture: [
      ['Moving air', ['Explain a breath in and a breath out using alveolar pressure and intrapleural pressure.', 'Say what airway resistance and lung compliance each do to the work of breathing.', 'Tell an obstructive problem from a restrictive one, and give an example of each.']],
      ['Gas exchange', ['Explain what sets the direction and the rate of diffusion for oxygen and carbon dioxide.', 'Explain what happens when ventilation and blood flow do not match in part of the lung.', 'Explain why a thicker membrane affects oxygen before carbon dioxide.']],
      ['Control of breathing', ['Say what the central chemoreceptors respond to, and what the peripheral ones add.', 'Explain why carbon dioxide, more than oxygen, sets the urge to breathe.', 'Predict breathing during hyperventilation, breath holding and a metabolic acidosis.']]
    ], lab: [
      ['Respiratory volumes and airway radius', ['Predict what a narrower airway does to FEV1 and to FEV1 as a percent of vital capacity.']],
      ['Comparing spirometry patterns', ['Tell an obstructive pattern from a restrictive pattern using FEV1, FVC and their ratio.']],
      ['Surfactant and intrapleural pressure', ['Explain what surfactant does, and what happens to a lung when air enters the pleural space.']],
      ['Hyperventilation and rebreathing', ['Predict PCO2 and pH for each, and explain what breathing does next.']]
    ] },
    labq: [
      { id: 'airway', gen: function (r) { var b = r.pick([4.0, 3.5, 3.0]);
          return { d: { b: b }, q: 'PhysioEx Exercise 7. Airway radius is reduced from 5.0 mm to ' + fx(b, 1) + ' mm. Predict what happens to FEV1, and to FEV1 as a percent of vital capacity. Name the type of lung problem this imitates. Then explain why breathing out is harder than breathing in for these patients.' }; } },
      { id: 'spiro', gen: function (r) { var s = r.i(0, 1), pf = r.f(3.8, 5.0, 1), fvc = s ? rd(pf * r.f(0.52, 0.64, 2), 2) : rd(pf * r.f(0.84, 0.95, 2), 2), ratio = s ? r.f(0.83, 0.9, 2) : r.f(0.46, 0.6, 2), fev = rd(fvc * ratio, 2);
          return { d: { s: s, fvc: fvc, pf: pf, fev: fev }, q: 'PhysioEx Exercise 7. A patient’s FVC is ' + fx(fvc, 2) + ' L (predicted ' + fx(pf, 1) + ' L) and FEV1 is ' + fx(fev, 2) + ' L. Worked out for you: FEV1 is ' + Math.round(fev / fvc * 100) + ' % of FVC, and FVC is ' + Math.round(fvc / pf * 100) + ' % of predicted. Usual: FEV1 is 70 % of FVC or more, and FVC is 80 % of predicted or more. Say which values are low. Say whether the pattern is obstructive or restrictive, and explain the mechanism.' }; } },
      { id: 'surf', gen: function (r) { var k = r.i(0, 1);
          return { d: { k: k }, q: 'PhysioEx Exercise 7. Surfactant is added to the lungs, and the same breathing effort now moves more air. Explain why, using surface tension. ' + (k ? 'Then explain why a premature baby can struggle to breathe.' : 'Then explain what would happen to the smallest alveoli with no surfactant.') }; } },
      { id: 'pleura', gen: function (r) { var side = r.pick(['left', 'right']);
          return { d: { side: side }, q: 'PhysioEx Exercise 7. A valve on the ' + side + ' side of the chest is opened, and the intrapleural pressure on that side goes from −4 to 0 (equal to the atmosphere). Predict what happens to the ' + side + ' lung and to the total air moved. Explain why. Then explain why the other lung keeps working.' }; } },
      { id: 'vent', gen: function (r) { var hyper = r.i(0, 1), co2 = hyper ? r.i(26, 32) : r.i(50, 58), ph = rd(6.1 + Math.log(24 / (0.03 * co2)) / Math.LN10, 2);
          return { d: { hyper: hyper, co2: co2, ph: ph }, q: 'PhysioEx Exercise 10. During ' + (hyper ? 'hyperventilation' : 'rebreathing (breathing the same air in and out)') + ', PCO2 goes from 40 to ' + co2 + ' mmHg and pH goes from 7.40 to ' + fx(ph, 2) + '. ' + RNG.gas + ' Name the acid-base condition. Explain why the pH moved. Then explain what happens to breathing in the next few seconds, and why.' }; } }
    ] },

  /* ================= KIDNEY ================= */
  { id: 'kidney', disc: { q: 'Drinking alcohol makes a person urinate more, and the next morning they are thirsty. Explain both, using ADH, the collecting duct and plasma osmolality.', meta: 'Which part of the nephron is still the least clear to you, and what will you do about it before the Mastery Check?' }, due: '2026-12-11', week: 14, name: 'Renal Physiology', notes: 'biol005-w14-kidney-notes.html',
    px: 'Exercise 9, Renal System Physiology: all activities',
    mech: [
      { id: 'A', name: 'Glomerular filtration', normal: 'Filtration forces and GFR regulation', abnormal: 'Reduced renal perfusion or impaired filtration', ab: ['Reduced renal perfusion', 'Impaired filtration'],
        prompts: [
          'The afferent arteriole constricts. Predict what happens to glomerular capillary pressure, to GFR and to renal blood flow.',
          'The efferent arteriole constricts moderately, as it does with angiotensin II. Predict glomerular capillary pressure, GFR and renal blood flow. Explain why this protects filtration when blood pressure is low.',
          'A kidney stone blocks the ureter. Predict what happens to the pressure in Bowman’s capsule, to net filtration pressure and to GFR.'
        ] },
      { id: 'B', name: 'Tubular reabsorption and secretion', normal: 'Transport mechanisms along the nephron', abnormal: 'Impaired transport or altered solute handling', ab: ['Impaired transport', 'Altered solute handling'],
        prompts: [
          'Plasma glucose rises to 300 mg/dL. Use the idea of a transport maximum to explain why glucose appears in the urine, and predict what happens to urine volume.',
          'A drug blocks the Na-K-2Cl transporter in the thick ascending limb. Predict what happens to the concentration gradient in the medulla, to urine volume and to potassium excretion.',
          'A drug blocks the sodium-glucose transporter in the proximal tubule. Predict what happens to urine glucose, urine volume and plasma glucose.'
        ] },
      { id: 'C', name: 'Water and electrolyte regulation', normal: 'ADH, aldosterone and renal regulation', abnormal: 'Dehydration or impaired hormonal regulation', ab: ['Dehydration', 'Impaired hormonal regulation'],
        prompts: [
          'A person drinks nothing for 24 hours. Follow plasma osmolality, the osmoreceptors, ADH and the collecting duct, and predict the volume and concentration of the urine.',
          'A person drinks 1.5 liters of water in 20 minutes. Predict plasma osmolality, ADH, and the volume and concentration of urine over the next hour.',
          'Blood volume falls after heavy sweating. Follow renin, angiotensin II and aldosterone, and show what aldosterone does to sodium and potassium in the distal nephron.'
        ] }
    ],
    study: { lecture: [
      ['Filtration', ['Name the pressures that set net filtration pressure and say which way each one pushes.', 'Predict GFR when the afferent arteriole or the efferent arteriole changes radius.', 'Explain how the kidney keeps GFR steady when blood pressure changes.']],
      ['Reabsorption and secretion', ['Say what is reabsorbed in the proximal tubule, the loop, the distal tubule and the collecting duct.', 'Explain a transport maximum, using glucose.', 'Explain how the loop of Henle builds the gradient that makes concentrated urine possible.']],
      ['Water and salt', ['Follow ADH from its trigger to its effect on the collecting duct.', 'Follow renin, angiotensin II and aldosterone from low blood volume to their effects.', 'Predict urine volume and concentration after no water, and after a lot of water.']]
    ], lab: [
      ['Arteriole radius and pressure', ['Predict glomerular pressure and filtration rate when each arteriole narrows or widens, and when blood pressure changes.']],
      ['The solute gradient and ADH', ['Predict urine concentration and volume with and without ADH.']],
      ['Glucose carriers', ['Explain why glucose appears in the urine when carriers are too few, or when plasma glucose is too high.']],
      ['Aldosterone and ADH', ['Say what each hormone does to urine volume, urine concentration and potassium, alone and together.']]
    ] },
    labq: [
      { id: 'arteriole', gen: function (r) { var k = r.i(0, 3), V = [['afferent', 0.50, 0.40], ['afferent', 0.45, 0.55], ['efferent', 0.45, 0.35], ['efferent', 0.40, 0.50]][k];
          return { d: { k: k }, q: 'PhysioEx Exercise 9. The radius of the ' + V[0] + ' arteriole changes from ' + fx(V[1], 2) + ' mm to ' + fx(V[2], 2) + ' mm. Nothing else changes. Predict what happens to glomerular pressure and to the filtration rate. Explain why. Then say when the body does this.' }; } },
      { id: 'bp', gen: function (r) { var a = r.pick([70, 80]), b = a + r.pick([20, 30]);
          return { d: { a: a, b: b }, q: 'PhysioEx Exercise 9. The blood pressure entering the nephron rises from ' + a + ' to ' + b + ' mmHg, and the arterioles do not change. Predict what happens to the filtration rate and to urine volume. Then explain what a real kidney does to keep the filtration rate nearly steady, and name the two mechanisms.' }; } },
      { id: 'adh', gen: function (r) { var g = r.pick([300, 600, 1200]);
          return { d: { g: g }, q: 'PhysioEx Exercise 9. ADH is present. The solute concentration in the fluid around the collecting duct is ' + g.toLocaleString('en-US') + ' mOsm. Predict the urine concentration, and say whether the urine volume is large or small. Then predict the urine with the same gradient and no ADH. Explain both.' }; } },
      { id: 'glucose', gen: function (r) { var c = r.pick([100, 200]);
          return { d: { c: c }, q: 'PhysioEx Exercise 9. The number of glucose carriers in the proximal tubule is reduced from 400 to ' + c + '. Plasma glucose does not change. Predict what happens to glucose in the urine and to urine volume. Then say which disease gives the same result with a normal number of carriers, and explain why.' }; } },
      { id: 'hormones', gen: function (r) { var k = r.i(0, 2), H = ['Aldosterone is present and ADH is absent', 'ADH is present and aldosterone is absent', 'Aldosterone and ADH are both present'][k];
          return { d: { k: k }, q: 'PhysioEx Exercise 9. ' + H + '. Compared with no hormones, predict the urine volume, the urine concentration and the potassium in the urine. Explain what each hormone does, and where in the nephron it acts.' }; } }
    ] },

  /* ================= ACID-BASE AND FLUID BALANCE ================= */
  { id: 'acidbase', disc: { q: 'A runner finishes a 400 meter sprint and keeps breathing hard for several minutes after stopping. Explain where the extra acid came from, and how buffers, the lungs and the kidneys each help bring the pH back.', meta: 'Looking back over these units, which study move helped you the most, and what would you tell a student who is starting this course?' }, due: '2026-12-14', week: 15, name: 'Acid-Base and Fluid Balance', notes: 'week-15-notes.html',
    px: 'Exercise 10, Acid-Base Balance: the renal and respiratory compensation activities',
    mech: [
      { id: 'A', name: 'Buffers and compensation', normal: 'Buffers, the lungs and the kidneys', abnormal: 'Acidosis or alkalosis', ab: ['Acidosis', 'Alkalosis'],
        prompts: [
          'A strong acid is added to the blood. Say which line of defense acts within seconds, and show what the bicarbonate buffer does with the extra hydrogen ions. Then explain why that buffer depends on the lungs.',
          'A person vomits for a full day. Predict blood pH and bicarbonate. Predict how breathing responds, and explain why that response can only go so far.',
          'A person has severe diarrhea for several days. Predict bicarbonate and blood pH, and predict how breathing responds. Explain each step.'
        ] },
      { id: 'B', name: 'The kidney and pH', normal: 'Hydrogen ion secretion and bicarbonate reabsorption', abnormal: 'Slow compensation for a breathing problem', ab: ['Respiratory acidosis', 'Respiratory alkalosis'],
        prompts: [
          'A person with long-standing lung disease has retained carbon dioxide for weeks. Compare their bicarbonate on day 1 and on day 5, and explain which organ changed it and how.',
          'Blood pH falls because of a mineral acid. Predict what happens to plasma potassium and explain the exchange between hydrogen ions and potassium ions at the cell.',
          'A person makes no aldosterone. Predict plasma sodium, plasma potassium, blood volume and blood pH, and explain each one.'
        ] },
      { id: 'C', name: 'Fluid compartments', normal: 'Intracellular and extracellular fluid, and osmolality', abnormal: 'Dehydration or water excess', ab: ['Dehydration', 'Water excess'],
        prompts: [
          'A person drinks 2 liters of plain water quickly. Show how the water spreads between the fluid inside cells and the fluid outside cells, and what happens to cell volume. Then say what ADH does.',
          'A person receives 1 liter of isotonic saline through a vein. Say which fluid compartment it stays in, and why. Then say what happens to cell volume.',
          'A person sweats heavily for hours and drinks nothing. Sweat has less salt than plasma. Predict the osmolality of the extracellular fluid, the direction water moves, cell volume, ADH and thirst.'
        ] }
    ],
    study: { lecture: [
      ['Buffers and compensation', ['Name the three lines of defense for pH and how fast each one works.', 'Write the bicarbonate buffer reaction and use it to explain why carbon dioxide acts as an acid.', 'For each of the four acid-base disorders, say what starts it and which organ compensates.']],
      ['The kidney and pH', ['Explain how the kidney gets rid of hydrogen ions and makes new bicarbonate.', 'Explain why the kidney takes days and the lungs take minutes.', 'Connect pH to plasma potassium.']],
      ['Fluid compartments', ['Give the share of body water inside cells and outside cells.', 'Predict where water, isotonic saline and a salty solution each end up, and what each does to cell volume.', 'Explain how osmolality controls ADH and thirst.']]
    ], lab: [
      ['Respiratory acidosis and alkalosis', ['Predict what the kidney does to hydrogen ions and to bicarbonate, and how long it takes.']],
      ['Metabolic acidosis and alkalosis', ['Predict what breathing does to PCO2, and explain why the pH does not return all the way to normal.']],
      ['Reading a blood gas', ['From pH, PCO2 and bicarbonate, name the primary problem and say which organ is compensating.']]
    ] },
    labq: [
      { id: 'gas', gen: function (r) { var s = r.i(0, 4), co2, hco3;
          if (s === 0) { co2 = r.i(58, 70); hco3 = r.i(25, 27); }
          if (s === 1) { co2 = r.i(56, 64); hco3 = Math.round(24 + 0.35 * (co2 - 40) + r.i(0, 1)); }
          if (s === 2) { hco3 = r.i(10, 15); co2 = Math.round(1.5 * hco3 + 8 + r.i(-1, 1)); }
          if (s === 3) { hco3 = r.i(34, 40); co2 = Math.round(40 + 0.7 * (hco3 - 24) + r.i(-1, 1)); }
          if (s === 4) { co2 = r.i(24, 30); hco3 = r.i(21, 23); }
          var ph = rd(6.1 + Math.log(hco3 / (0.03 * co2)) / Math.LN10, 2);
          return { d: { s: s, co2: co2, hco3: hco3, ph: ph }, q: 'PhysioEx Exercise 10. A patient’s arterial blood shows pH ' + fx(ph, 2) + ', PCO2 ' + co2 + ' mmHg and bicarbonate ' + hco3 + ' mEq/L. ' + RNG.gas + ' Say which values are high, low or in range. Name the primary problem. Then say which organ is compensating, what it is doing, and whether it has finished.' }; } },
      { id: 'renal', gen: function (r) { var acid = r.i(0, 1), co2 = acid ? r.pick([55, 60]) : r.pick([25, 30]);
          return { d: { acid: acid, co2: co2 }, q: 'PhysioEx Exercise 10. PCO2 is changed from 40 to ' + co2 + ' mmHg and held there. Name the acid-base condition this causes. Predict what the kidney does to hydrogen ions in the urine and to bicarbonate in the blood. Then say how long this takes compared with a change in breathing.' }; } },
      { id: 'resp', gen: function (r) { var acid = r.i(0, 1);
          return { d: { acid: acid }, q: 'PhysioEx Exercise 10. ' + (acid ? 'Metabolic rate is raised, and more acid enters the blood (a metabolic acidosis).' : 'Metabolic rate is lowered, and the blood becomes more alkaline (a metabolic alkalosis).') + ' Predict what happens to breaths per minute, to tidal volume and to PCO2. Explain how that changes pH. Then explain why pH does not return all the way to 7.40.' }; } }
    ] }
  ];

  function unit(id) { for (var i = 0; i < UNITS.length; i++) if (UNITS[i].id === id) return UNITS[i]; return null; }
  /* every lecture problem in a unit, in one list */
  function pool(u) { var out = []; u.mech.forEach(function (m) { m.prompts.forEach(function (p, i) { out.push({ mech: m, i: i, q: p }); }); }); return out; }

  /* ---------- Teach-Backs run in chalkcast as an assignment defense ----------
     The question is packed into the link and stays hidden until the student presses Begin Defense.
     Same name and same attempt always make the same link, so the one-attempt lock holds.
     attempt 2 is the retake: a different question, made only from the instructor key. */
  var STUDIO = 'https://drsrennie-stack.github.io/student-teaching-studio/teaching-studio.html';
  var TB_SECONDS = 180;
  function teachback(unitId, part, name, attempt) {
    var u = unit(unitId), n = Math.max(1, attempt || 1), key = norm(name) + '|' + unitId + '|' + part, h = hash(key + '|tb'), out;
    if (part === 'lecture') {
      var P = pool(u), x = P[(h + (n - 1) * (1 + (h >>> 8) % (P.length - 1))) % P.length];
      out = { q: x.q, mech: x.mech, i: x.i, title: u.name + ': Lecture Teach-Back' };
    } else {
      var L = u.labq, t = L[(h + (n - 1) * (1 + (h >>> 8) % (L.length - 1))) % L.length], g = t.gen(R(hash(key + '|lab|' + n)));
      out = { q: g.q, d: g.d, tid: t.id, title: u.name + ': Lab Teach-Back' };
    }
    out.id = 'b5' + unitId.slice(0, 3) + part.slice(0, 3) + n + h.toString(36);
    out.code = (h % 9000 + 1000) + '-' + (hash(String(h) + n) % 900 + 100);
    return out;
  }
  function b64url(bytes) { var t = ''; for (var i = 0; i < bytes.length; i++) t += String.fromCharCode(bytes[i]); return btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  /* returns a Promise for the link, or null when the browser cannot build it */
  function teachbackLink(tb, mult) {
    if (!window.CompressionStream || !window.TextEncoder) return Promise.resolve(null);
    var d = { d: 1, p: tb.q, l: Math.round(TB_SECONDS * (mult || 1)), t: tb.title, i: tb.id, w: 1, c: 'BIO 005' };
    try {
      var cs = new Blob([new TextEncoder().encode(JSON.stringify(d))]).stream().pipeThrough(new CompressionStream('deflate-raw'));
      return new Response(cs).arrayBuffer().then(function (buf) { return STUDIO + '?z=' + b64url(new Uint8Array(buf)); }, function () { return null; });
    } catch (e) { return Promise.resolve(null); }
  }
  function canvas(unitId, part) { return (CANVAS[unitId] && CANVAS[unitId][part]) || CANVAS_HOME; }

  function dueDate(u) { var p = u.due.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function dueText(u) { return dueDate(u).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) + ' at ' + DUE_TIME; }
  var DUE_TIME = '10:00 pm';
  return { dueDate: dueDate, dueText: dueText, DUE_TIME: DUE_TIME, UNITS: UNITS, unit: unit, pool: pool, teachback: teachback, teachbackLink: teachbackLink, TB_SECONDS: TB_SECONDS, canvas: canvas, norm: norm };
})();
