var FOODS = {
  "Aloo Paratha": { risk: "HIGH BLOAT RISK", hack: "Eat max 1 paratha with 1 full bowl plain curd (dahi). Skip white butter & pickle. Walk 10 mins after.", fix: "Drink warm jeera water 20 mins later." },
  "Rajma / Chole Chawal": { risk: "MEDIUM BLOAT", hack: "Take 60% rajma/chole + salad, and 40% rice. Never eat a mountain of plain rice first.", fix: "Chew 1/2 tsp roasted saunf (fennel) after eating." },
  "Puri Sabzi": { risk: "HIGH OIL & SODIUM", hack: "Limit to 2 puris, pair with dry sabzi + dahi, and avoid sugary halwa right after.", fix: "Drink 2 extra glasses of water over the next 2 hours." },
  "Hostel Roti & Dal": { risk: "LOW BLOAT (IDEAL)", hack: "Drink the dal first, eat sabzi, then 1–2 rotis. Best meal for lean waist & steady energy.", fix: "Add a squeeze of lemon on dal for iron absorption." },
  "Maggi / Instant Noodles": { risk: "EXTREME WATER RETENTION", hack: "Instant noodles hold 1kg of water weight for 48 hrs. Eat half portion + add paneer/boiled egg.", fix: "Sip warm ginger-ajwain water before sleep." },
  "Poha / Upma / Idli": { risk: "LOW BLOAT (CLEAN)", hack: "Great morning fuel. Pair with sprouts, peanuts, or sambar so you stay full till lunch.", fix: "Start with warm water before breakfast." }
};

var CYCLE_DATA = {
  follicular: { title: "Follicular Phase", arch: "The Lean Sculpt Phase", desc: "Estrogen rises, insulin sensitivity peaks, and water retention drops. Your waist naturally looks tighter.", eat: ["Sprouts, roasted chana, paneer/tofu or eggs", "Curd, buttermilk & seasonal fruits", "Water + soaked chia or sabja seeds"], avoid: ["Late-night fried hostel snacks", "Packaged biscuits & sugary tea"], elixir: "1 glass warm water + 1 tsp soaked fennel (saunf) seeds on an empty stomach." },
  ovulatory: { title: "Ovulatory Phase", arch: "The Peak Glow Phase", desc: "Maximum natural energy and metabolic burn. Ideal time to nail posture alignment and clean hydration.", eat: ["Raw cucumber/carrot salad before mess lunch", "Dal + paneer/curd or eggs for muscle tone", "Lemon-mint water or coconut water"], avoid: ["Excess salt & achar (causes puffiness)", "Skipping lunch and binging at dinner"], elixir: "Cold/room-temp water with crushed mint, lemon juice & a pinch of roasted jeera." },
  luteal: { title: "Luteal (Pre-Period)", arch: "The Bloat-Shield Phase", desc: "Progesterone slows digestion and holds 1–2 kg temporary water. Protect your gut instead of starving.", eat: ["Bananas, 2 squares dark chocolate, roasted peanuts", "Warm cooked khichdi, dal-roti, warm sabzi", "Warm ajwain-ginger water after dinner"], avoid: ["Chips, Maggi, cold drinks & excess salt", "Harsh cardio—switch to posture & walking"], elixir: "Boil 1 cup water with 1/2 tsp ajwain + grated ginger. Sip warm after dinner." },
  menstrual: { title: "Menstrual Phase", arch: "The Warm Reset Phase", desc: "Body is shedding & repairing. Focus on iron, warmth, and lower-spine decompression.", eat: ["Gur (jaggery) + roasted chana, spinach, dates", "Warm haldi milk or cinnamon water", "Soft warm dal-rice or khichdi"], avoid: ["Ice-cold water & excess caffeine", "Skipping meals"], elixir: "Warm water with 1/2 tsp jaggery & a pinch of dalchini (cinnamon) to calm cramps." }
};

var WORKOUTS = [
  { name: "Wall Posture Alignment", sec: 60, sub: "Heels, hips & shoulders flat against hostel wall. Lengthens neck & spine." },
  { name: "Dead Bug Deep Core", sec: 45, sub: "Slow alternating leg lowers. Pulls lower belly flat without crunches." },
  { name: "Cobra Spine Stretch", sec: 45, sub: "Reverses desk/study slouch and decompresses lower back." },
  { name: "Glute Bridge Hold", sec: 60, sub: "Lifts glutes and aligns pelvis for a sharper waist-to-hip ratio." },
  { name: "Vacuum Waist Tighten", sec: 30, sub: "Exhale fully and draw navel toward spine. Trains deep transverse abs." }
];

var state = null, timerInt = null, timeLeft = 45, timerRunning = false;
try { state = JSON.parse(localStorage.getItem('aura_v3')); } catch(e) {}
if (state && state.name) renderApp();

function startApp() {
  var n = document.getElementById('user-name').value.trim();
  if (!n) { alert("Enter your name first!"); return; }
  state = {
    name: n,
    age: parseInt(document.getElementById('user-age').value) || 14,
    height: document.getElementById('user-height').value || "160",
    weight: parseFloat(document.getElementById('user-weight').value) || 55,
    waist: document.getElementById('user-waist').value || "26",
    env: document.getElementById('user-env').value,
    diet: document.getElementById('user-diet').value,
    cycle: document.getElementById('user-cycle').value,
    water: 0, completedTasks: [], logs: []
  };
  saveState(); renderApp();
}

function saveState() { try { localStorage.setItem('aura_v3', JSON.stringify(state)); } catch(e) {} }
function editPlan() { document.getElementById('app-screen').classList.add('hidden'); document.getElementById('onboarding-screen').classList.remove('hidden'); }

function getMeals() {
  var p = state.diet === 'veg' ? "Paneer / Soya / Dal + Curd" : (state.diet === 'egg' ? "2 Boiled Eggs / Bhurji + Dal" : "Chicken / Eggs + Dal");
  if (state.env === 'hostel') {
    return [
      { meal: "07:30 AM • Morning Elixir", desc: "1 glass warm saunf/jeera water before rushing to class." },
      { meal: "08:30 AM • Mess Breakfast", desc: "Pick Poha/Upma/Idli/Dalia + milk or sprouts. Skip oily puri/bhatura on weekdays." },
      { meal: "01:30 PM • Mess Lunch", desc: "1 bowl Dal + " + p + " FIRST, then 1–2 rotis or 1 small scoop rice." },
      { meal: "05:30 PM • Hostel Evening", desc: "Roasted chana, makhana, or 1 fruit (banana/apple) before violin/sports." },
      { meal: "08:00 PM • Light Mess Dinner", desc: "Dal + sabzi + 1 roti. Keep dinner lighter than lunch for morning flatness." }
    ];
  }
  return [
    { meal: "07:30 AM • Morning Elixir", desc: "Warm lemon-jeera water + 5 soaked almonds." },
    { meal: "08:30 AM • Home Breakfast", desc: "Besan/Moong chilla or Oats/Poha with " + p + "." },
    { meal: "01:30 PM • Balanced Lunch", desc: "Cucumber salad first + 1–2 multigrain rotis + sabzi + curd." },
    { meal: "05:30 PM • Clean Snack", desc: "Roasted makhana or buttermilk (chaas) instead of biscuits." },
    { meal: "08:00 PM • Early Dinner", desc: "Paneer/tofu/dal bowl or khichdi 2.5 hrs before sleep." }
  ];
}

function getDailyTasks() {
  var isTeen = state.age < 18;
  return [
    { id: 't1', title: "Morning Debloat Elixir", sub: "Warm jeera/saunf water before breakfast" },
    { id: 't2', title: "Protein-First Plate Order", sub: "Eat dal/curd/paneer/eggs BEFORE rice or roti" },
    { id: 't3', title: "15-Min Dorm Sculpt & Posture", sub: "Run the live countdown timer in the Sculpt tab" },
    { id: 't4', title: isTeen ? "Height & Bone Nutrition" : "2.5-Hr Pre-Sleep Fast", sub: isTeen ? "Get calcium + protein daily to support natural teen height growth" : "Stop eating 2.5 hrs before bed for overnight debloating" },
    { id: 't5', title: "Zero Packaged Sugar Swap", sub: "No biscuits, cold drinks, or instant noodles today" }
  ];
}

function renderApp() {
  document.getElementById('onboarding-screen').classList.add('hidden');
  document.getElementById('app-screen').classList.remove('hidden');
  var isTeen = state.age < 18;
  var c = CYCLE_DATA[state.cycle];
  var waterLiters = (state.weight * 0.035).toFixed(1);
  var waterGlasses = Math.max(7, Math.round((state.weight * 35) / 250));

  document.getElementById('display-name').textContent = state.name;
  document.getElementById('mode-badge').textContent = isTeen ? "✦ TEEN GROWTH & SCULPT MODE" : "✦ ADULT RECOMPOSITION MODE";
  document.getElementById('vc-phase-tag').textContent = state.cycle.toUpperCase();
  document.getElementById('vc-archetype').textContent = c.arch;
  document.getElementById('vc-water-goal').textContent = waterLiters + " L";
  document.getElementById('vc-height-val').textContent = state.height + " cm";
  document.getElementById('water-target').textContent = waterGlasses;
  document.getElementById('water-count').textContent = state.water;
  document.getElementById('safety-note').textContent = isTeen ? "Growth-Safe Blueprint • Zero Crash Dieting" : "Metabolic Recomposition Blueprint";

  var tasks = getDailyTasks(), html = '';
  for (var i = 0; i < tasks.length; i++) {
    var t = tasks[i], done = state.completedTasks.indexOf(t.id) !== -1;
    html += '<div class="task-item ' + (done ? 'done' : '') + '" onclick="toggleTask(\'' + t.id + '\')"><div class="check-circle">' + (done ? '✓' : '') + '</div><div><div class="task-title">' + t.title + '</div><div class="task-sub">' + t.sub + '</div></div></div>';
  }
  document.getElementById('daily-tasks').innerHTML = html;
  var pct = Math.round((state.completedTasks.length / tasks.length) * 100);
  document.getElementById('completion-text').textContent = pct + '%';
  document.getElementById('progress-bar').style.width = pct + '%';

  // Render Food Decoder Chips
  var foodNames = Object.keys(FOODS);
  document.getElementById('food-chips').innerHTML = foodNames.map(function(f){
    return '<button type="button" class="food-chip" onclick="decodeFood(\'' + f + '\', this)">' + f + '</button>';
  }).join('');

  // Render 4-Meal Plan
  document.getElementById('meal-plan-list').innerHTML = getMeals().map(function(m){
    return '<div class="glass-panel"><div class="gold-tag">' + m.meal + '</div><p class="sub" style="color:#F5F2EB;">' + m.desc + '</p></div>';
  }).join('');

  // Render Cycle
  document.getElementById('cycle-title').textContent = c.title;
  document.getElementById('cycle-desc').textContent = c.desc;
  document.getElementById('cycle-eat').innerHTML = c.eat.map(function(x){ return '<li>✦ ' + x + '</li>'; }).join('');
  document.getElementById('cycle-avoid').innerHTML = c.avoid.map(function(x){ return '<li>✕ ' + x + '</li>'; }).join('');
  document.getElementById('debloat-recipe').textContent = c.elixir;

  // Render Workouts with Timer Trigger
