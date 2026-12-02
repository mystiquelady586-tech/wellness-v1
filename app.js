var CYCLE_DATA = {
  follicular: { title: "Follicular Phase", desc: "Estrogen rises. Digestion is lighter and your body responds best to posture and strength.", eat: ["Sprouts, roasted chana, paneer/tofu", "Seasonal fruits & curd/buttermilk", "Water + soaked chia/sabja seeds"], avoid: ["Late-night deep-fried hostel snacks", "Excess packaged sugar"], elixir: "Warm water + 1 tsp soaked fennel (saunf) seeds every morning." },
  ovulatory: { title: "Ovulatory Phase", desc: "Peak energy and glow. Ideal for consistency and posture alignment.", eat: ["Cucumber, carrot, salad before mess meals", "Dal, curd, or eggs for lean tone", "Coconut or lemon-mint water"], avoid: ["Excess salt/pickles (achar)", "Skipping meals then overeating"], elixir: "Water with crushed mint, lemon squeeze, and roasted jeera." },
  luteal: { title: "Luteal Phase (Pre-Period)", desc: "Progesterone causes temporary 1–2 kg water retention. Hormonal water, not fat.", eat: ["Bananas, 2 squares dark chocolate, peanuts", "Warm cooked khichdi, dal-roti, sabzi", "Warm ginger-ajwain water after meals"], avoid: ["Salty chips, instant noodles, sugary drinks", "Harsh workouts—switch to stretching"], elixir: "Boil 1 cup water with 1/2 tsp ajwain + ginger. Sip warm after dinner." },
  menstrual: { title: "Menstrual Phase", desc: "Prioritize warmth, iron replenishment, and gentle spine decompression.", eat: ["Jaggery (gur) + chana, spinach, dates, beetroot", "Warm turmeric milk or herbal tea", "Warm dal and rice/roti"], avoid: ["Ice-cold drinks & excess caffeine", "Strict food restriction"], elixir: "Warm water with a pinch of cinnamon and 1/2 tsp jaggery." }
};
var WORKOUTS = [
  { name: "Cobra Stretch (Bhujangasana)", duration: "3 × 30 sec", benefit: "Decompresses lower spine & opens study posture" },
  { name: "Wall Posture Alignment", duration: "2 mins", benefit: "Trains upper back & neck to stand taller" },
  { name: "Dead Bug Core Stabilizer", duration: "3 × 12 reps", benefit: "Tightens deep core for a tucked waist" },
  { name: "Glute Bridges", duration: "3 × 15 reps", benefit: "Strengthens lower body & pelvic alignment" },
  { name: "Cat-Cow & Child's Pose", duration: "2 mins", benefit: "Relieves cramps & improves spinal flexibility" }
];
var state = null;
try { state = JSON.parse(localStorage.getItem('aura_v2')); } catch(e) {}
if (state && state.name) renderApp();

function startApp() {
  var nameInput = document.getElementById('user-name').value.trim();
  if (!nameInput) { alert("Enter your first name!"); return; }
  state = { name: nameInput, age: parseInt(document.getElementById('user-age').value) || 14, height: document.getElementById('user-height').value || "160", env: document.getElementById('user-env').value, diet: document.getElementById('user-diet').value, cycle: document.getElementById('user-cycle').value, water: 0, completedTasks: [], logs: [] };
  saveState(); renderApp();
}
function saveState() { try { localStorage.setItem('aura_v2', JSON.stringify(state)); } catch(e) {} }
function editPlan() { document.getElementById('app-screen').classList.add('hidden'); document.getElementById('onboarding-screen').classList.remove('hidden'); }
function getDailyTasks() {
  var isTeen = state.age < 18;
  var mealTip = state.env === 'hostel' ? (state.diet === 'veg' ? "Mess Rule: Eat 1 bowl dal + curd/paneer before extra rice/roti." : "Mess Rule: Eat eggs/chicken + dal before refined carbs.") : "Home Rule: Half plate sabzi/salad + protein first.";
  return [
    { id: 't1', title: "Morning Debloat Drink", sub: "1 glass warm jeera/saunf water before breakfast" },
    { id: 't2', title: "Smart Indian Plate Order", sub: mealTip },
    { id: 't3', title: "15-Min Posture & Core Sculpt", sub: "Complete today's dorm routine in Sculpt tab" },
    { id: 't4', title: isTeen ? "Growth & Bone Fuel" : "Evening Light Dinner", sub: isTeen ? "Include calcium & protein (milk/curd/sprouts) for height growth" : "Finish dinner 2.5 hrs before sleep" },
    { id: 't5', title: "Zero-Sugar Evening Swap", sub: "Swap biscuits/namkeen for roasted makhana, chana, or fruit" }
  ];
}
function renderApp() {
  document.getElementById('onboarding-screen').classList.add('hidden');
  document.getElementById('app-screen').classList.remove('hidden');
  var isTeen = state.age < 18;
  document.getElementById('display-name').textContent = state.name;
  document.getElementById('mode-badge').textContent = isTeen ? "✦ Teen Growth & Recomp Mode" : "✦ Adult Recomposition Mode";
  document.getElementById('safety-note').textContent = isTeen ? "Growth-Safe Architecture: Optimizes height, posture & cycle balance safely." : "Recomposition Architecture: Sustainable pacing & metabolic consistency.";
  document.getElementById('water-count').textContent = state.water;
  var tasks = getDailyTasks(), html = '';
  for (var i = 0; i < tasks.length; i++) {
    var t = tasks[i], done = state.completedTasks.indexOf(t.id) !== -1;
    html += '<div class="task-item ' + (done ? 'done' : '') + '" onclick="toggleTask(\'' + t.id + '\')"><div class="check-circle">' + (done ? '✓' : '') + '</div><div><div class="task-title">' + t.title + '</div><div class="task-sub">' + t.sub + '</div></div></div>';
  }
  document.getElementById('daily-tasks').innerHTML = html;
  var pct = Math.round((state.completedTasks.length / tasks.length) * 100);
  document.getElementById('completion-text').textContent = pct + '% Complete';
  document.getElementById('progress-bar').style.width = pct + '%';
  var c = CYCLE_DATA[state.cycle];
  document.getElementById('cycle-title').textContent = c.title;
  document.getElementById('cycle-desc').textContent = c.desc;
  document.getElementById('cycle-eat').innerHTML = c.eat.map(function(x){ return '<li>• ' + x + '</li>'; }).join('');
  document.getElementById('cycle-avoid').innerHTML = c.avoid.map(function(x){ return '<li>• ' + x + '</li>'; }).join('');
  document.getElementById('debloat-recipe').textContent = c.elixir;
  document.getElementById('workout-list').innerHTML = WORKOUTS.map(function(w){ return '<div class="card"><div style="display:flex;justify-content:space-between;"><strong style="font-size:14px;">' + w.name + '</strong><span class="badge" style="margin:0;">' + w.duration + '</span></div><p class="task-sub">' + w.benefit + '</p></div>'; }).join('');
  document.getElementById('log-height').value = state.height;
  renderLogs();
}
function toggleTask(id) { var idx = state.completedTasks.indexOf(id); if (idx !== -1) state.completedTasks.splice(idx, 1); else state.completedTasks.push(id); saveState(); renderApp(); }
function updateWater(delta) { state.water = Math.max(0, Math.min(12, state.water + delta)); saveState(); document.getElementById('water-count').textContent = state.water; }
function saveMeasurement() { var h = document.getElementById('log-height').value, w = document.getElementById('log-waist').value; if (!h && !w) return; var d = new Date(); state.logs.unshift({ date: d.getDate() + '/' + (d.getMonth() + 1), height: h, waist: w || '—' }); saveState(); renderLogs(); }
function renderLogs() { var el = document.getElementById('measurement-history'); if (!state.logs || state.logs.length === 0) { el.innerHTML = '<p class="subtitle" style="text-align:center;">No check-ins yet.</p>'; return; } el.innerHTML = state.logs.map(function(l){ return '<div class="log-row"><strong>' + l.date + '</strong><span>Height: <b>' + l.height + ' cm</b></span><span>Waist: <b>' + l.waist + ' in</b></span></div>'; }).join(''); }
function switchTab(tab) { var tabs = ['today', 'cycle', 'sculpt', 'progress']; for (var i = 0; i < tabs.length; i++) { document.getElementById('tab-' + tabs[i]).classList.add('hidden'); document.getElementById('nav-' + tabs[i]).classList.remove('active'); } document.getElementById('tab-' + tab).classList.remove('hidden'); document.getElementById('nav-' + tab).classList.add('active'); }
