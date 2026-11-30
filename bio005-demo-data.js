/* bio005-demo-data.js
   Data for the units from Heart Physiology to the end of the course: the Learning Resources page,
   demo-overview.html, demo-study.html, demo-teachback.html and demo-discussion.html.
   Nov 28 2026: the Teach-Back questions are no longer in this file. They live in the Canvas quizzes.

   DUE DATES: each unit has due: 'YYYY-MM-DD'. Everything in a unit is due at 10:00 pm that day.
   Late work: up to 24 hours late earns half credit. After 24 hours it earns zero.
   CANVAS LINKS: each unit has canvas: { mastery, lecture, lab, discussion }. PRACTICE is the Practice Teach-Back. */
window.B5DEMO = (function () {
  var CANVAS_HOME = 'https://yccd.instructure.com/courses/42616/modules';
  var PRACTICE = 'https://yccd.instructure.com/courses/42616/quizzes/388772';
  var DUE_TIME = '10:00 pm';
  var TB_SECONDS = 480; /* Nov 30 2026, Scrubs: 8 minutes to record, was 3. */
  var UNITS = [
 {
  "id": "heart",
  "due": "2026-12-01",
  "week": 9,
  "name": "Heart Physiology",
  "notes": "biol005-w09-heart-notes.html",
  "px": "Exercise 6, Cardiovascular Physiology: all activities",
  "study": {
   "lecture": [
    [
     "Cardiac muscle",
     [
      "Explain how gap junctions let the heart contract as one unit.",
      "Explain how calcium entering the cell triggers a larger release of calcium inside it.",
      "Explain why cardiac muscle cannot be put into tetanus, and why that matters for a pump."
     ]
    ],
    [
     "Electrical activity",
     [
      "Follow a pacemaker cell from one action potential to the next, naming the ions.",
      "Draw the contractile cell action potential and name what causes the upstroke, the plateau and repolarization.",
      "Trace an impulse from the sinoatrial node to the ventricles, and explain the delay at the atrioventricular node."
     ]
    ],
    [
     "The ECG",
     [
      "Say what the P wave, the QRS complex and the T wave each show.",
      "Match each wave to the mechanical event that follows it.",
      "Say what the PR interval tells you."
     ]
    ],
    [
     "The cardiac cycle",
     [
      "Follow the left ventricle through one beat: which valves are open, and what pressure and volume are doing.",
      "Explain what makes each valve open and close.",
      "Explain what causes the first and second heart sounds."
     ]
    ],
    [
     "Cardiac output",
     [
      "Write the relationship between cardiac output, heart rate and stroke volume.",
      "Explain preload, afterload and contractility, and what each does to stroke volume.",
      "Explain the Frank-Starling relationship in your own words.",
      "Explain how sympathetic and parasympathetic input change heart rate and contractility."
     ]
    ]
   ],
   "lab": [
    [
     "Refractory period",
     [
      "Predict when an extra beat can and cannot be produced, and explain why.",
      "Explain why rapid stimulation does not produce tetanus in the heart."
     ]
    ],
    [
     "Vagus nerve",
     [
      "Predict what vagus stimulation does to heart rate, and name the neurotransmitter.",
      "Explain vagal escape."
     ]
    ],
    [
     "Temperature",
     [
      "Predict the heart rate in cold, room temperature and warm Ringer’s solution, and explain why."
     ]
    ],
    [
     "Chemical modifiers",
     [
      "Predict what epinephrine, pilocarpine, atropine and digitalis each do to heart rate.",
      "Say which ones imitate or block sympathetic or parasympathetic input."
     ]
    ],
    [
     "Ions",
     [
      "Predict what extra calcium, sodium and potassium each do to the heartbeat, and explain why."
     ]
    ]
   ]
  },
  "disc": [
   "What did you do to learn the heart material? Which part of that worked, and which part did not?",
   "Was there something in this unit you thought you knew until you had to say it out loud? What does that tell you about the difference between being familiar with material and understanding it?",
   "What will you keep doing, and what one thing will you tweak for the next unit?"
  ],
  "canvas": {
   "mastery": "https://yccd.instructure.com/courses/42616/quizzes/388771",
   "lecture": "https://yccd.instructure.com/courses/42616/quizzes/388780",
   "lab": "https://yccd.instructure.com/courses/42616/quizzes/388773",
   "discussion": "https://yccd.instructure.com/courses/42616/discussion_topics/729930"
  }
 },
 {
  "id": "vessels",
  "due": "2026-12-01",
  "week": 10,
  "name": "Blood Vessel Physiology",
  "notes": "biol005-w10-vessels-bp-notes.html",
  "px": "Exercise 5, Cardiovascular Dynamics: all activities",
  "study": {
   "lecture": [
    [
     "Blood pressure",
     [
      "Write the relationship between mean arterial pressure, cardiac output and total peripheral resistance, and say what changes each one.",
      "Follow a fall in blood volume all the way to a fall in pressure, one step at a time.",
      "Explain hypotension and hypertension as a change in cardiac output, in resistance, or in both."
     ]
    ],
    [
     "Resistance and flow",
     [
      "Explain why a small change in vessel radius causes a large change in flow.",
      "Say what viscosity and vessel length do to resistance.",
      "Explain how a working muscle gets more blood without the heart pumping harder for the whole body."
     ]
    ],
    [
     "The baroreceptor reflex",
     [
      "Name where the baroreceptors are, what they sense, and where their signal goes.",
      "Say what each branch of the autonomic system does to heart rate, contractility, arterioles and veins.",
      "Explain why a person can feel faint on standing, and what normally prevents it."
     ]
    ],
    [
     "Capillary exchange",
     [
      "Name the two forces that move fluid out of a capillary and the force that pulls it back.",
      "Explain three different causes of edema using those forces.",
      "Say what the lymphatic system does with the fluid that is filtered."
     ]
    ]
   ],
   "lab": [
    [
     "Vessel radius, viscosity and length",
     [
      "For each one, predict what happens to flow when it goes up and when it goes down.",
      "Say which of the three the body changes from minute to minute, and why that one."
     ]
    ],
    [
     "Pressure",
     [
      "Compare the effect of doubling pressure with the effect of widening the vessel."
     ]
    ],
    [
     "The pump",
     [
      "Say what happens to flow when the vessel leaving the pump is narrowed, and how the pump can make up for it.",
      "Use heart rate and stroke volume to explain how the same output can be reached two ways."
     ]
    ]
   ]
  },
  "disc": [
   "Which step in this unit was hardest for you to learn, and what made it make sense?",
   "Think about your Teach-Backs for this unit, or your Practice Teach-Back if you have not done them yet. What could you explain easily, and where did you stumble?",
   "Name one thing you will change for the next unit, and say when in your week you will do it. You will report back on it in the next discussion."
  ],
  "canvas": {
   "mastery": "https://yccd.instructure.com/courses/42616/quizzes/388782",
   "lecture": "https://yccd.instructure.com/courses/42616/quizzes/388770",
   "lab": "https://yccd.instructure.com/courses/42616/quizzes/388784",
   "discussion": "https://yccd.instructure.com/courses/42616/discussion_topics/729931"
  }
 },
 {
  "id": "blood",
  "due": "2026-12-03",
  "week": 11,
  "name": "Blood and Immune Physiology",
  "notes": "biol005-w11-blood-notes.html",
  "px": "Exercise 11, Blood Analysis: all activities. Exercise 12, Serological Testing: all activities",
  "study": {
   "lecture": [
    [
     "Red blood cells and oxygen",
     [
      "Follow the signal from low oxygen at the kidney to more red blood cells, and give the time course.",
      "Explain what anemia does to oxygen delivery and how the heart responds.",
      "Say what iron, vitamin B12 and erythropoietin each contribute, and what the red cells look like when each is missing."
     ]
    ],
    [
     "Hemostasis",
     [
      "Put the three steps in order: vessel spasm, platelet plug, coagulation.",
      "Tell apart bleeding from too few platelets and bleeding from a missing clotting factor.",
      "Say what PT and aPTT each test, and what keeps a clot from spreading."
     ]
    ],
    [
     "Immune system, the basics only",
     [
      "Tell innate defenses from adaptive defenses in one sentence each.",
      "Explain what an antibody binds to. You need this for blood typing and for PhysioEx Exercise 12.",
      "The detailed immune response is covered in microbiology and is not on your Teach-Back."
     ]
    ]
   ],
   "lab": [
    [
     "Hematocrit and hemoglobin",
     [
      "Say what a high and a low hematocrit each mean, and give one cause of each.",
      "Explain what it means when hemoglobin is low for the hematocrit."
     ]
    ],
    [
     "Sedimentation rate",
     [
      "Explain why red cells settle faster during inflammation, and what the test cannot tell you."
     ]
    ],
    [
     "Blood typing",
     [
      "Read an agglutination result and name the blood type.",
      "Say which antibodies are in the plasma and which blood that person can receive."
     ]
    ],
    [
     "Cholesterol",
     [
      "Classify a total cholesterol value and connect high cholesterol to vessel radius and flow."
     ]
    ],
    [
     "Serological testing (Exercise 12)",
     [
      "Explain what a positive antibody test shows, and what it cannot show."
     ]
    ]
   ]
  },
  "disc": [
   "How did your tweak from last time go? Say whether your studying is getting better, staying the same or getting worse, and how you can tell.",
   "What did running PhysioEx show you that the notes alone did not?",
   "Compare your first Teach-Back with the ones for this unit. What is getting easier, and what is still hard?"
  ],
  "canvas": {
   "mastery": "https://yccd.instructure.com/courses/42616/quizzes/388786",
   "lecture": "https://yccd.instructure.com/courses/42616/quizzes/388776",
   "lab": "https://yccd.instructure.com/courses/42616/quizzes/388781",
   "discussion": "https://yccd.instructure.com/courses/42616/discussion_topics/729932"
  }
 },
 {
  "id": "digestion",
  "due": "2026-12-07",
  "week": 12,
  "name": "Digestive Physiology",
  "notes": "biol005-w12-digestion-notes.html",
  "px": "Exercise 8, Chemical and Physical Processes of Digestion: the pepsin and lipase activities. Exercise 4, Endocrine System Physiology: the metabolism and thyroid hormone activity",
  "study": {
   "lecture": [
    [
     "Stomach acid",
     [
      "Name the three signals that turn the parietal cell on, and the one that turns acid secretion down.",
      "Explain the three phases of acid secretion and what starts each one.",
      "Explain how the stomach is protected from its own acid."
     ]
    ],
    [
     "The pancreas",
     [
      "Match secretin and CCK to what triggers each one and what each one releases.",
      "Explain why fat is the first nutrient lost when the pancreas fails.",
      "Explain why bicarbonate matters as much as the enzymes."
     ]
    ],
    [
     "Absorption",
     [
      "Follow a carbohydrate, a protein and a fat from the lumen into the blood or lymph.",
      "Explain why unabsorbed sugar causes gas and loose stool.",
      "Say what is absorbed in the terminal ileum and what happens when it is removed."
     ]
    ]
   ],
   "lab": [
    [
     "Pepsin",
     [
      "Predict which tubes show digestion, and explain the role of pH, of boiling, and of each control tube."
     ]
    ],
    [
     "Lipase and bile",
     [
      "Explain why the pH falls when fat is digested.",
      "Say what bile salts do, and why they are not enzymes."
     ]
    ],
    [
     "Metabolism and thyroid hormone",
     [
      "Rank the normal, thyroidectomized and hypophysectomized animals by metabolic rate before any injection.",
      "Predict what thyroxine, TSH and propylthiouracil each do to each animal, and explain why."
     ]
    ]
   ]
  },
  "disc": [
   "What did you get wrong about digestion at first, and what did you do that fixed it?",
   "You are halfway through these units. Are your Teach-Backs getting better? Give one piece of evidence either way.",
   "What are you learning about how to get ready to teach something, compared with how you used to study for a test?"
  ],
  "canvas": {
   "mastery": "https://yccd.instructure.com/courses/42616/quizzes/388787",
   "lecture": "https://yccd.instructure.com/courses/42616/quizzes/388768",
   "lab": "https://yccd.instructure.com/courses/42616/quizzes/388769",
   "discussion": "https://yccd.instructure.com/courses/42616/discussion_topics/729933"
  }
 },
 {
  "id": "breathing",
  "due": "2026-12-09",
  "week": 13,
  "name": "Respiratory Physiology",
  "notes": "biol005-w13-breathing-notes.html",
  "px": "Exercise 7, Respiratory System Mechanics: all activities. Exercise 10, Acid-Base Balance: the hyperventilation and rebreathing activities",
  "study": {
   "lecture": [
    [
     "Moving air",
     [
      "Explain a breath in and a breath out using alveolar pressure and intrapleural pressure.",
      "Say what airway resistance and lung compliance each do to the work of breathing.",
      "Tell an obstructive problem from a restrictive one, and give an example of each."
     ]
    ],
    [
     "Gas exchange",
     [
      "Explain what sets the direction and the rate of diffusion for oxygen and carbon dioxide.",
      "Explain what happens when ventilation and blood flow do not match in part of the lung.",
      "Explain why a thicker membrane affects oxygen before carbon dioxide."
     ]
    ],
    [
     "Control of breathing",
     [
      "Say what the central chemoreceptors respond to, and what the peripheral ones add.",
      "Explain why carbon dioxide, more than oxygen, sets the urge to breathe.",
      "Predict breathing during hyperventilation, breath holding and a metabolic acidosis."
     ]
    ]
   ],
   "lab": [
    [
     "Respiratory volumes and airway radius",
     [
      "Predict what a narrower airway does to FEV1 and to FEV1 as a percent of vital capacity."
     ]
    ],
    [
     "Comparing spirometry patterns",
     [
      "Tell an obstructive pattern from a restrictive pattern using FEV1, FVC and their ratio."
     ]
    ],
    [
     "Surfactant and intrapleural pressure",
     [
      "Explain what surfactant does, and what happens to a lung when air enters the pleural space."
     ]
    ],
    [
     "Hyperventilation and rebreathing",
     [
      "Predict PCO2 and pH for each, and explain what breathing does next."
     ]
    ]
   ]
  },
  "disc": [
   "How did you study this unit differently from the one before it, and did it work?",
   "Describe one moment in this unit when you recognized something but could not explain it. What did you do to close that gap?",
   "What one thing will you tweak for the next unit, and why that one?"
  ],
  "canvas": {
   "mastery": "https://yccd.instructure.com/courses/42616/quizzes/388779",
   "lecture": "https://yccd.instructure.com/courses/42616/quizzes/388767",
   "lab": "https://yccd.instructure.com/courses/42616/quizzes/388783",
   "discussion": "https://yccd.instructure.com/courses/42616/discussion_topics/729934"
  }
 },
 {
  "id": "kidney",
  "due": "2026-12-11",
  "week": 14,
  "name": "Renal Physiology",
  "notes": "biol005-w14-kidney-notes.html",
  "px": "Exercise 9, Renal System Physiology: all activities",
  "study": {
   "lecture": [
    [
     "Filtration",
     [
      "Name the pressures that set net filtration pressure and say which way each one pushes.",
      "Predict GFR when the afferent arteriole or the efferent arteriole changes radius.",
      "Explain how the kidney keeps GFR steady when blood pressure changes."
     ]
    ],
    [
     "Reabsorption and secretion",
     [
      "Say what is reabsorbed in the proximal tubule, the loop, the distal tubule and the collecting duct.",
      "Explain a transport maximum, using glucose.",
      "Explain how the loop of Henle builds the gradient that makes concentrated urine possible."
     ]
    ],
    [
     "Water and salt",
     [
      "Follow ADH from its trigger to its effect on the collecting duct.",
      "Follow renin, angiotensin II and aldosterone from low blood volume to their effects.",
      "Predict urine volume and concentration after no water, and after a lot of water."
     ]
    ]
   ],
   "lab": [
    [
     "Arteriole radius and pressure",
     [
      "Predict glomerular pressure and filtration rate when each arteriole narrows or widens, and when blood pressure changes."
     ]
    ],
    [
     "The solute gradient and ADH",
     [
      "Predict urine concentration and volume with and without ADH."
     ]
    ],
    [
     "Glucose carriers",
     [
      "Explain why glucose appears in the urine when carriers are too few, or when plasma glucose is too high."
     ]
    ],
    [
     "Aldosterone and ADH",
     [
      "Say what each hormone does to urine volume, urine concentration and potassium, alone and together."
     ]
    ]
   ]
  },
  "disc": [
   "Which part of the nephron was the least clear to you, and what did you do about it before the Mastery Check?",
   "How do you check now whether you understand something before a Teach-Back? Is that different from what you did at the start?",
   "Look back at the change you named in the Blood Vessel discussion. Are you still doing it? Why or why not?"
  ],
  "canvas": {
   "mastery": "https://yccd.instructure.com/courses/42616/quizzes/388785",
   "lecture": "https://yccd.instructure.com/courses/42616/quizzes/388766",
   "lab": "https://yccd.instructure.com/courses/42616/quizzes/388778",
   "discussion": "https://yccd.instructure.com/courses/42616/discussion_topics/729935"
  }
 },
 {
  "id": "acidbase",
  "due": "2026-12-14",
  "week": 15,
  "name": "Acid-Base and Fluid Balance",
  "notes": "week-15-notes.html",
  "px": "Exercise 10, Acid-Base Balance: the renal and respiratory compensation activities",
  "study": {
   "lecture": [
    [
     "Buffers and compensation",
     [
      "Name the three lines of defense for pH and how fast each one works.",
      "Write the bicarbonate buffer reaction and use it to explain why carbon dioxide acts as an acid.",
      "For each of the four acid-base disorders, say what starts it and which organ compensates."
     ]
    ],
    [
     "The kidney and pH",
     [
      "Explain how the kidney gets rid of hydrogen ions and makes new bicarbonate.",
      "Explain why the kidney takes days and the lungs take minutes.",
      "Connect pH to plasma potassium."
     ]
    ],
    [
     "Fluid compartments",
     [
      "Give the share of body water inside cells and outside cells.",
      "Predict where water, isotonic saline and a salty solution each end up, and what each does to cell volume.",
      "Explain how osmolality controls ADH and thirst."
     ]
    ]
   ],
   "lab": [
    [
     "Respiratory acidosis and alkalosis",
     [
      "Predict what the kidney does to hydrogen ions and to bicarbonate, and how long it takes."
     ]
    ],
    [
     "Metabolic acidosis and alkalosis",
     [
      "Predict what breathing does to PCO2, and explain why the pH does not return all the way to normal."
     ]
    ],
    [
     "Reading a blood gas",
     [
      "From pH, PCO2 and bicarbonate, name the primary problem and say which organ is compensating."
     ]
    ]
   ]
  },
  "disc": [
   "Looking back over these units, which study move helped you the most?",
   "How have your Teach-Backs changed from the first one to the last one?",
   "In your own words, what is the difference between being familiar with material and understanding it? What would you tell a student who is starting this course?"
  ],
  "canvas": {
   "mastery": "https://yccd.instructure.com/courses/42616/quizzes/388775",
   "lecture": "https://yccd.instructure.com/courses/42616/quizzes/388774",
   "lab": "https://yccd.instructure.com/courses/42616/quizzes/388777",
   "discussion": "https://yccd.instructure.com/courses/42616/discussion_topics/729936"
  }
 }
];
  function unit(id) { for (var i = 0; i < UNITS.length; i++) if (UNITS[i].id === id) return UNITS[i]; return null; }
  function canvas(id, slot) { var u = unit(id); return (u.canvas && u.canvas[slot]) || CANVAS_HOME; }
  function dueDate(u) { var p = u.due.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function dueText(u) { return dueDate(u).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) + ' at ' + DUE_TIME; }
  function norm(name) { return String(name || '').toLowerCase().replace(/[^a-z]/g, ''); }
  return { dueDate: dueDate, dueText: dueText, DUE_TIME: DUE_TIME, UNITS: UNITS, unit: unit, canvas: canvas, PRACTICE: PRACTICE, CANVAS_HOME: CANVAS_HOME, TB_SECONDS: TB_SECONDS, norm: norm };
})();

/* Nov 28 2026, Scrubs: the study guide now lists every Mastery Check topic, so nothing on the check is missing from the guide. */
(function () {
  var MORE = {"heart": [["The pump, in numbers", ["Compare cardiac, skeletal and smooth muscle: which start their own beat, and which need a nerve.", "Read a pressure-volume loop: name each side, find stroke volume, and predict how the loop changes when the ventricle fills more.", "Explain end-diastolic volume, end-systolic volume and ejection fraction, and what a stronger contraction does to each.", "Explain a normal fast heart rate and a trained person's slow resting rate.", "Say where the pulse falls in relation to the first and second heart sounds."]]], "vessels": [["The vessels", ["Match each vessel type to its job: elastic arteries, arterioles, capillaries and veins.", "Say where most of the blood sits at rest, and which vessels set resistance.", "Explain why blood moves slowest in the capillaries."]], ["Venous return", ["Explain how the leg muscles, breathing and the veins move blood back to the heart.", "Predict venous return and stroke volume when a person stands still, walks, or lies down."]], ["Measuring blood pressure", ["Say what the two numbers in a blood pressure mean.", "Explain what makes the sounds heard under the cuff."]], ["Local and hormonal control", ["Explain how a tissue matches its own blood flow to its needs, including after flow has been blocked.", "Explain how an arteriole responds to being stretched.", "Say what angiotensin II, aldosterone, ADH, atrial natriuretic peptide and epinephrine each do to blood pressure."]], ["Exercise and blood loss", ["Predict heart rate, stroke volume, resistance and where the blood goes during exercise, and explain each.", "Follow the response to blood loss: the reflex in the first seconds, and the fluid shift at the capillaries."]]], "blood": [["Plasma and the red cell", ["Name the layers of a spun blood sample and what is in each.", "Tell plasma from serum.", "Explain what plasma proteins do for fluid balance, and how substances that do not dissolve in water are carried.", "Explain how the red cell's shape and missing nucleus fit its job, how it makes ATP, and how much oxygen one hemoglobin carries.", "Say how most carbon dioxide travels in the blood."]], ["The end of a red cell", ["Explain why a red cell wears out, and follow its iron, its globin and its heme after it is broken down.", "Follow bilirubin from the old red cell to the bile."]], ["White blood cells", ["Name the white cell that arrives first at an infection, the one that cleans up, and the one behind the adaptive response.", "Explain how white cells reach a tissue."]], ["Keeping a clot in its place", ["Explain what dissolves a clot once the vessel heals.", "Explain how flowing blood and natural inhibitors keep clotting local."]]], "digestion": [["The four processes and motility", ["Name the four digestive processes, and put digestion and absorption in order.", "Explain why food in the gut lumen is not yet inside the body.", "Tell peristalsis from segmentation, and say what each is for.", "Explain the sweeping waves between meals, and which part of swallowing is voluntary.", "Explain what slows stomach emptying, and when a slow wave becomes a contraction."]], ["Nerves and hormones of the gut", ["Explain what the enteric nervous system can do on its own.", "Predict motility, secretion and gut blood flow under parasympathetic and under sympathetic activity.", "Say what gastrin, secretin and CCK each do.", "Explain how glucose in the intestine affects insulin."]], ["Liver and large intestine", ["Explain how bile salts are reused during a meal.", "Say what the liver does with absorbed glucose, and what its two blood supplies bring.", "Say what the large intestine absorbs and what its bacteria make.", "Explain why a meal can trigger the urge to empty the bowel."]]], "breathing": [["Lung volumes and ventilation", ["Name each lung volume and capacity, and say which one a spirometer cannot measure.", "Explain dead space, and what it does to the air that reaches the alveoli.", "Say what the conducting airways do to the air, and why the alveoli are built for exchange."]], ["Partial pressures", ["Explain what happens to the partial pressure of oxygen at altitude.", "Explain why alveolar PO2 is lower than the PO2 of the air breathed in.", "Predict which way oxygen and carbon dioxide move at the lungs and at the tissues."]], ["Carrying oxygen", ["Say how oxygen is carried, dissolved and on hemoglobin, and which one PO2 measures.", "Read the oxyhemoglobin curve: explain the flat top, the steep part, and why venous blood still holds oxygen.", "Predict a shift of the curve to the right or left, and explain the fetal hemoglobin curve.", "Explain why the oxygen a liter of blood carries depends on hemoglobin as well as on saturation."]], ["Carrying carbon dioxide", ["Follow carbon dioxide from the tissue into the red cell and out again at the lungs, including the chloride shift.", "Explain what happens to the hydrogen ions made along the way.", "Explain how oxygen loading at the lungs helps carbon dioxide leave the blood."]], ["Exercise and altitude", ["Say what happens to arterial PO2 and PCO2 during moderate exercise.", "Explain what drives breathing at high altitude, and what the extra breathing does to PCO2."]]], "kidney": [["More that the kidney does", ["Name two hormones the kidney makes or activates, and what each does.", "Explain how the kidney handles potassium, and what aldosterone does to it.", "Say what atrial natriuretic peptide does, and compare it with aldosterone."]], ["Clearance", ["Explain what clearance means, and what it tells you about filtration.", "From a clearance that is higher or lower than GFR, say whether the substance is reabsorbed or secreted.", "Explain why the clearance of glucose is normally zero."]], ["Secretion", ["Say where in the nephron secretion happens, and which ions are secreted."]], ["Urine and the bladder", ["Explain the micturition reflex: what the detrusor and each sphincter do, and which part is voluntary.", "Say what a normal urinalysis shows for glucose and protein, and what a concentrated urine tells you."]]], "acidbase": [["Blood gas: what happens next", ["For a blood gas, say what one change in breathing or in the kidney would do to PaCO2, bicarbonate and pH.", "Predict the direction each value moves, and say whether pH comes all the way back."]]]};
  window.B5DEMO.UNITS.forEach(function (u) { (MORE[u.id] || []).forEach(function (s) { u.study.lecture.push(s); }); });
})();
